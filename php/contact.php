<?php
// Contact form handler
// Make sure to configure your email settings below

$recipient = "nizhamakramfaqih14@gmail.com";

if ($_SERVER["REQUEST_METHOD"] === "POST") {

  $name    = htmlspecialchars(strip_tags(trim($_POST["name"] ?? '')));
  $email   = filter_var(trim($_POST["email"] ?? ''), FILTER_SANITIZE_EMAIL);
  $subject = htmlspecialchars(strip_tags(trim($_POST["subject"] ?? '')));
  $message = htmlspecialchars(strip_tags(trim($_POST["message"] ?? '')));       

  // Validate inputs
  if (empty($name) || empty($email) || empty($subject) || empty($message)) {
    http_response_code(400);
    echo json_encode(["status" => "error", "message" => "All fields are required."]);
    exit;
  }

  if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    http_response_code(400);
    echo json_encode(["status" => "error", "message" => "Invalid email address."]);
    exit;
  }

  // Build email
  $mail_subject = "Portfolio Contact: $subject";
  $mail_body    = "Name: $name\n";
  $mail_body   .= "Email: $email\n\n";
  $mail_body   .= "Message:\n$message\n";

  $headers = "From: $name <$email>\r\n";
  $headers .= "Reply-To: $email\r\n";
  $headers .= "X-Mailer: PHP/" . phpversion();

  if (mail($recipient, $mail_subject, $mail_body, $headers)) {
    // Redirect back with success
    header("Location: ../index.html?sent=1");
    exit;
  } else {
    http_response_code(500);
    header("Location: ../index.html?sent=0");
    exit;
  }

} else {
  header("Location: ../index.html");
  exit;
}
?>

