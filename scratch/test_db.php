<?php
$conn = new mysqli('127.0.0.1', 'root', '', '', 3306);
if ($conn->connect_error) {
    echo 'GAGAL konek: ' . $conn->connect_error . PHP_EOL;
    exit(1);
}
echo 'BERHASIL konek MySQL!' . PHP_EOL;
$dbs = $conn->query('SHOW DATABASES');
while ($row = $dbs->fetch_row()) {
    echo ' - ' . $row[0] . PHP_EOL;
}
$conn->close();
