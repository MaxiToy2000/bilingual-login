<?php
require_once 'config.php';

// Language translations
$translations = [
    'en' => [
        'success' => 'Login successful!',
        'error_invalid' => 'Invalid username or password.',
        'error_empty' => 'Username and password are required.',
        'error_db' => 'Database error occurred. Please try again later.',
        'error_server' => 'Server error occurred.'
    ],
    'es' => [
        'success' => '¡Inicio de sesión exitoso!',
        'error_invalid' => 'Usuario o contraseña inválidos.',
        'error_empty' => 'El nombre de usuario y la contraseña son obligatorios.',
        'error_db' => 'Error de base de datos. Por favor, intente más tarde.',
        'error_server' => 'Error del servidor.'
    ]
];

// Get language from request (default to English)
$lang = isset($_POST['language']) && in_array($_POST['language'], ['en', 'es']) 
    ? $_POST['language'] 
    : 'en';

// Only allow POST requests
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode([
        'success' => false,
        'message' => $translations[$lang]['error_server']
    ]);
    exit;
}

// Get JSON input
$input = json_decode(file_get_contents('php://input'), true);
$username = isset($input['username']) ? trim($input['username']) : '';
$password = isset($input['password']) ? $input['password'] : '';
$lang = isset($input['language']) && in_array($input['language'], ['en', 'es']) 
    ? $input['language'] 
    : $lang;

// Validate input
if (empty($username) || empty($password)) {
    http_response_code(400);
    echo json_encode([
        'success' => false,
        'message' => $translations[$lang]['error_empty']
    ]);
    exit;
}

try {
    $conn = getDBConnection();
    
    // Prepare statement to prevent SQL injection
    $stmt = $conn->prepare("SELECT id, username, password FROM users WHERE username = ?");
    
    if (!$stmt) {
        throw new Exception("Prepare failed: " . $conn->error);
    }
    
    $stmt->bind_param("s", $username);
    $stmt->execute();
    $result = $stmt->get_result();
    
    if ($result->num_rows === 0) {
        // User not found
        http_response_code(401);
        echo json_encode([
            'success' => false,
            'message' => $translations[$lang]['error_invalid']
        ]);
        $stmt->close();
        $conn->close();
        exit;
    }
    
    $user = $result->fetch_assoc();
    
    // Verify password
    if (password_verify($password, $user['password'])) {
        // Login successful
        http_response_code(200);
        echo json_encode([
            'success' => true,
            'message' => $translations[$lang]['success'],
            'user' => [
                'id' => $user['id'],
                'username' => $user['username']
            ]
        ]);
    } else {
        // Invalid password
        http_response_code(401);
        echo json_encode([
            'success' => false,
            'message' => $translations[$lang]['error_invalid']
        ]);
    }
    
    $stmt->close();
    $conn->close();
    
} catch (Exception $e) {
    http_response_code(500);
    echo json_encode([
        'success' => false,
        'message' => $translations[$lang]['error_db']
    ]);
}
?>

