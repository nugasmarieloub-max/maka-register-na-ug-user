<?php
$servername = "localhost";
$username = "root";
$password = "";
$dbname = "bh_db";

try {
    // First, connect to MySQL to create database if needed
    $temp_conn = new mysqli($servername, $username, $password);
    if ($temp_conn->connect_error) {
        throw new Exception("Connection failed: " . $temp_conn->connect_error);
    }

    // Create database if it doesn't exist
    if (!$temp_conn->query("CREATE DATABASE IF NOT EXISTS $dbname")) {
        throw new Exception("Error creating database: " . $temp_conn->error);
    }
    $temp_conn->close();

    // Now connect to the specific database
    $conn = new mysqli($servername, $username, $password, $dbname);
    if ($conn->connect_error) {
        throw new Exception("Connection to database failed: " . $conn->connect_error);
    }

    // Create users table if it doesn't exist
    $create_table_sql = "CREATE TABLE IF NOT EXISTS users (
        id INT AUTO_INCREMENT PRIMARY KEY,
        firstname VARCHAR(50),
        lastname VARCHAR(50),
        phone VARCHAR(20),
        birthdate DATE,
        suffix VARCHAR(10),
        gender VARCHAR(10),
        email VARCHAR(100) UNIQUE,
        password VARCHAR(255),
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )";

    // Create the users table
    if (!$conn->query($create_table_sql)) {
        throw new Exception("Error creating table: " . $conn->error);
    }

    // Enable strict error reporting
    mysqli_report(MYSQLI_REPORT_ERROR | MYSQLI_REPORT_STRICT);

} catch (Exception $e) {
    die("Setup failed: " . $e->getMessage());
}
mysqli_report(MYSQLI_REPORT_ERROR | MYSQLI_REPORT_STRICT);
?>
