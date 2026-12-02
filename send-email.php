<?php
declare(strict_types=1);

use PHPMailer\PHPMailer\Exception;
use PHPMailer\PHPMailer\PHPMailer;

header('Content-Type: application/json; charset=utf-8');

function respond(int $status, array $body): void
{
    http_response_code($status);
    echo json_encode($body);
    exit;
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    header('Allow: POST');
    respond(405, ['success' => false, 'error' => 'Method not allowed']);
}

$autoload = __DIR__ . '/vendor/autoload.php';
if (!is_file($autoload)) {
    error_log('Contact email unavailable: Composer dependencies are not installed.');
    respond(503, ['success' => false, 'error' => 'Email service is not configured']);
}
require $autoload;

$input = json_decode((string) file_get_contents('php://input'), true);
if (!is_array($input)) {
    respond(400, ['success' => false, 'error' => 'Invalid request']);
}

foreach (['name', 'phone', 'email', 'message'] as $field) {
    if (!isset($input[$field]) || !is_string($input[$field])) {
        respond(422, ['success' => false, 'error' => 'Please check the form fields']);
    }
}

$name = trim($input['name']);
$phone = trim($input['phone']);
$email = trim($input['email']);
$message = trim($input['message']);

if (
    (isset($input['website']) && (!is_string($input['website']) || trim($input['website']) !== '')) ||
    $name === '' || strlen($name) > 120 ||
    $phone === '' || strlen($phone) > 40 ||
    strlen($email) > 254 || filter_var($email, FILTER_VALIDATE_EMAIL) === false ||
    $message === '' || strlen($message) > 5000
) {
    respond(422, ['success' => false, 'error' => 'Please check the form fields']);
}

$host = getenv('SMTP_HOST') ?: '';
$port = filter_var(getenv('SMTP_PORT'), FILTER_VALIDATE_INT);
$username = getenv('SMTP_USERNAME') ?: '';
$password = getenv('SMTP_PASSWORD') ?: '';
$encryption = strtolower(getenv('SMTP_ENCRYPTION') ?: '');
$from = getenv('MAIL_FROM') ?: '';
$to = getenv('MAIL_TO') ?: '';

if (
    $host === '' || $port === false || $port < 1 || $port > 65535 ||
    $username === '' || $password === '' ||
    !in_array($encryption, ['tls', 'ssl'], true) ||
    filter_var($from, FILTER_VALIDATE_EMAIL) === false ||
    filter_var($to, FILTER_VALIDATE_EMAIL) === false
) {
    error_log('Contact email unavailable: SMTP environment variables are missing or invalid.');
    respond(503, ['success' => false, 'error' => 'Email service is not configured']);
}

$mail = new PHPMailer(true);

try {
    $mail->isSMTP();
    $mail->Host = $host;
    $mail->SMTPAuth = true;
    $mail->Username = $username;
    $mail->Password = $password;
    $mail->Port = $port;
    $mail->SMTPSecure = $encryption === 'ssl'
        ? PHPMailer::ENCRYPTION_SMTPS
        : PHPMailer::ENCRYPTION_STARTTLS;
    $mail->CharSet = PHPMailer::CHARSET_UTF8;
    $mail->Timeout = 15;
    $mail->setFrom($from, 'Al-Shaoor Water Supply Website');
    $mail->addAddress($to);
    $mail->addReplyTo($email, $name);
    $mail->Subject = 'Website contact form message';
    $mail->Body = "Name: {$name}\nPhone: {$phone}\nEmail: {$email}\n\nMessage:\n{$message}";
    $mail->send();
} catch (Exception $exception) {
    error_log('Contact email delivery failed: ' . $mail->ErrorInfo);
    respond(502, ['success' => false, 'error' => 'Message delivery failed']);
}

respond(200, ['success' => true]);
