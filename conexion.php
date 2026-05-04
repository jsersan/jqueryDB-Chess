<?php

define('DB_HOST', 'qaka328.txemaserrano.com');
define('DB_USER', 'qaka328');
define('DB_PASS', 'Jss12aoz');
define('DB_NAME', 'qaka328');
# conectare la base de datos
$con = mysqli_connect(DB_HOST, DB_USER, DB_PASS, DB_NAME);
if (!$con) {
    die("imposible conectarse: " . mysqli_error($con));
}
if (@mysqli_connect_errno()) {
    die("Conexión falló: " . mysqli_connect_errno() . " : " . mysqli_connect_error());
}
