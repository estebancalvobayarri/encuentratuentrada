<?php
/* Formulario «Pide una propuesta» de clubes.html.
   Se aloja en Hostinger (formularios.zasfan.es/propuesta.php) y escribe a acuerdos@zasfan.es.
   Antes de enviar guarda una copia fuera de la carpeta pública, para no perder ninguna propuesta. */
declare(strict_types=1);

const DESTINO = 'acuerdos@zasfan.es';
const ORIGENES = ['https://zasfan.es', 'https://www.zasfan.es'];
const MAX_POR_HORA = 5;
const DIAS_COPIA = 90;

header('Content-Type: application/json; charset=utf-8');
header('Vary: Origin');
header('Cache-Control: no-store');

function responder(int $codigo, bool $ok, string $mensaje = ''): never {
    http_response_code($codigo);
    echo json_encode(['success' => $ok, 'message' => $mensaje], JSON_UNESCAPED_UNICODE);
    exit;
}

$origen = $_SERVER['HTTP_ORIGIN'] ?? '';
if (!in_array($origen, ORIGENES, true)) responder(403, false, 'Origen no permitido');
header("Access-Control-Allow-Origin: $origen");
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    header('Access-Control-Allow-Methods: POST');
    header('Access-Control-Allow-Headers: Content-Type');
    http_response_code(204);
    exit;
}
if ($_SERVER['REQUEST_METHOD'] !== 'POST') responder(405, false, 'Método no permitido');

$datos = json_decode((string) file_get_contents('php://input', false, null, 0, 20000), true);
if (!is_array($datos)) responder(400, false, 'Datos no válidos');
if (!empty($datos['_honey'])) responder(200, true);

/* Una línea: sin saltos ni caracteres de control, para que nadie pueda inyectar cabeceras */
function linea(array $d, string $campo, int $max): string {
    $v = is_string($d[$campo] ?? null) ? $d[$campo] : '';
    return mb_substr(trim((string) preg_replace('/[\p{C}\s]+/u', ' ', $v)), 0, $max);
}
$club = linea($datos, 'Club', 120);
$deporte = linea($datos, 'Deporte', 40);
$persona = linea($datos, 'Nombre y cargo', 120);
$email = linea($datos, 'email', 160);
$partidos = is_string($datos['Partidos que cuesta llenar'] ?? null)
    ? mb_substr(trim($datos['Partidos que cuesta llenar']), 0, 3000) : '';
if ($club === '' || !filter_var($email, FILTER_VALIDATE_EMAIL)) responder(422, false, 'Falta el club o el email');

$carpeta = getenv('ZASFAN_DATOS') ?: dirname(__DIR__) . '/propuestas-privado';
if (!is_dir($carpeta) && !mkdir($carpeta, 0700, true)) responder(500, false, 'No se puede guardar');

/* Límite por visitante; la IP se guarda solo como huella y se borra pasada una hora */
$huella = hash('sha256', ($_SERVER['REMOTE_ADDR'] ?? '') . date('Y-m-d'));
$f = fopen("$carpeta/limite.json", 'c+');
if (!$f) responder(500, false, 'No se puede guardar');
flock($f, LOCK_EX);
$envios = array_filter(json_decode((string) stream_get_contents($f), true) ?: [], fn($e) => $e[1] > time() - 3600);
$lleno = count(array_filter($envios, fn($e) => $e[0] === $huella)) >= MAX_POR_HORA;
if (!$lleno) $envios[] = [$huella, time()];
ftruncate($f, 0);
rewind($f);
fwrite($f, (string) json_encode(array_values($envios)));
fclose($f);
if ($lleno) responder(429, false, 'Demasiados envíos');

foreach (glob("$carpeta/propuesta-*.json") ?: [] as $vieja) {
    if (filemtime($vieja) < time() - DIAS_COPIA * 86400) unlink($vieja);
}
$copia = compact('club', 'deporte', 'persona', 'email', 'partidos') + ['fecha' => date('c')];
$nombre = "$carpeta/propuesta-" . date('Ymd-His') . '-' . bin2hex(random_bytes(3)) . '.json';
if (file_put_contents($nombre, json_encode($copia, JSON_UNESCAPED_UNICODE | JSON_PRETTY_PRINT)) === false) {
    responder(500, false, 'No se puede guardar');
}

$cuerpo = "Club: $club\nDeporte: $deporte\nNombre y cargo: $persona\nEmail: $email\n\n"
    . "Partidos que cuesta llenar:\n$partidos\n\n--\nEnviado desde zasfan.es/clubes.html\n";
$enviado = mail(DESTINO, mb_encode_mimeheader("Propuesta para $club", 'UTF-8', 'B'),
    base64_encode($cuerpo), [
        'From' => 'ZasFan web <' . DESTINO . '>',
        'Reply-To' => $email,
        'MIME-Version' => '1.0',
        'Content-Type' => 'text/plain; charset=UTF-8',
        'Content-Transfer-Encoding' => 'base64',
    ], '-f' . DESTINO);
$enviado ? responder(200, true) : responder(502, false, 'No se pudo enviar el email');
