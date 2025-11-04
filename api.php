<?php
// Enable error reporting for debugging
error_reporting(E_ALL);
ini_set('display_errors', 1);

// Set error log file
ini_set('log_errors', 1);
ini_set('error_log', 'php_errors.log');

header('Content-Type: text/plain');

// Include database connection
require_once 'db_connect.php';

// Log the request
error_log("=== New Request ===");
error_log("Method: " . $_SERVER['REQUEST_METHOD']);
error_log("Action: " . ($_GET['action'] ?? 'none'));
error_log("POST data: " . print_r($_POST, true));

if (!isset($_GET['action'])) {
    echo "no_action";
    exit;
}

$action = $_GET['action'];

// SIGNUP
if ($action === 'signup') {
    error_log("Processing signup request");
    
    // Get POST data
    $firstname = $_POST['firstname'] ?? '';
    $lastname = $_POST['lastname'] ?? '';
    $phone = $_POST['phone'] ?? '';
    $birthdate = $_POST['birthdate'] ?? '';
    $suffix = $_POST['suffix'] ?? '';
    $gender = $_POST['gender'] ?? '';
    $email = $_POST['email'] ?? '';
    $password = $_POST['password'] ?? '';
    
    error_log("Validating data...");

    if (empty($email) || empty($password)) {
        echo "failed";
        exit;
    }

    // check if email already exists
    try {
        $check = $conn->prepare("SELECT email FROM users WHERE email = ?");
        if (!$check) {
            error_log("Prepare failed: " . $conn->error);
            echo "failed";
            exit;
        }
        
        $check->bind_param("s", $email);
        $check->execute();
        $result = $check->get_result();

        if ($result && $result->num_rows > 0) {
            error_log("Email already exists: " . $email);
            echo "exists";
            exit;
        }
    } catch (Exception $e) {
        error_log("Error checking email: " . $e->getMessage());
        echo "failed";
        exit;
    }

    // hash password
    $hashedPassword = password_hash($password, PASSWORD_DEFAULT);

    // insert new user
    $stmt = $conn->prepare("INSERT INTO users (firstname, lastname, phone, birthdate, suffix, gender, email, password)
                            VALUES (?, ?, ?, ?, ?, ?, ?, ?)");
    $stmt->bind_param("ssssssss", $firstname, $lastname, $phone, $birthdate, $suffix, $gender, $email, $hashedPassword);

    if ($stmt->execute()) {
        error_log("User registration successful");
        echo "success";
    } else {
        error_log("Registration failed: " . $stmt->error);
        echo "failed";
    }

    $stmt->close();
    $check->close();
    $conn->close();
    exit;
}

// ✅ LOGIN
elseif ($action === 'login') {
    $email = $_POST['email'] ?? '';
    $password = $_POST['password'] ?? '';

    $stmt = $conn->prepare("SELECT * FROM users WHERE email = ?");
    $stmt->bind_param("s", $email);
    $stmt->execute();
    $result = $stmt->get_result();

    if ($result->num_rows === 1) {
        $user = $result->fetch_assoc();
        if (password_verify($password, $user['password'])) {
            echo "success";
        } else {
            echo "invalid";
        }
    } else {
        echo "invalid";
    }

    $stmt->close();
    $conn->close();
    exit;
} else {
    echo "invalid_action";
    exit;
}
