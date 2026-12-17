# ♟️ jqueryDB-Chess

Aplicación web de ajedrez que combina **jQuery** en el frontend con **PHP y una base de datos MySQL/MariaDB** en el backend. El proyecto está pensado como una base sencilla y extensible para crear, guardar, consultar y reanudar partidas de ajedrez desde el navegador.

[![PHP](https://img.shields.io/badge/PHP-7.4%2B-777BB4?logo=php&logoColor=white)](https://www.php.net/)
[![jQuery](https://img.shields.io/badge/jQuery-3.x-0769AD?logo=jquery&logoColor=white)](https://jquery.com/)
[![MySQL](https://img.shields.io/badge/MySQL-MariaDB-4479A1?logo=mysql&logoColor=white)](https://www.mysql.com/)
[![License](https://img.shields.io/badge/license-consultar%20repositorio-lightgrey)](#licencia)

---

## 📖 Descripción

**jqueryDB-Chess** es un proyecto web que utiliza jQuery para gestionar la interacción con el tablero y PHP/MySQL para persistir la información de las partidas. Su objetivo es servir como ejemplo práctico de integración entre una interfaz dinámica en JavaScript y una base de datos relacional.

El proyecto resulta útil para:

- Aprender a conectar jQuery con un backend PHP.
- Practicar operaciones CRUD sobre partidas de ajedrez.
- Experimentar con tableros interactivos y validación de movimientos.
- Construir un visor o gestor de partidas propio.
- Reutilizar la base para añadir funciones como historial, usuarios o análisis.

> **Estado del proyecto:** repositorio educativo y experimental. Revisa el código y adapta la configuración antes de utilizarlo en producción.

---

## ✨ Características

- Tablero de ajedrez interactivo en el navegador.
- Interfaz basada en jQuery, sin necesidad de un proceso de compilación.
- Persistencia de partidas y movimientos en una base de datos MySQL/MariaDB.
- Operaciones para crear, consultar, actualizar y eliminar partidas.
- Conexión al backend mediante peticiones AJAX.
- Configuración de la base de datos centralizada en `conexion.php`.
- Estructura ligera, fácil de desplegar en un servidor web con PHP.
- Código adaptable a mejoras como relojes, historial, usuarios o análisis de posiciones.

---

## 🧱 Tecnologías utilizadas

| Capa | Tecnología | Uso |
|---|---|---|
| Frontend | HTML5 | Estructura de la interfaz |
| Frontend | CSS3 | Estilos y presentación del tablero |
| Frontend | JavaScript / jQuery | Interacción, eventos y peticiones AJAX |
| Backend | PHP | Lógica del servidor y acceso a datos |
| Base de datos | MySQL / MariaDB | Almacenamiento de partidas y movimientos |
| Servidor web | Apache / Nginx | Publicación de la aplicación |

---

## 📋 Requisitos

Antes de ejecutar el proyecto necesitas:

- Un servidor web con **PHP 7.4 o superior** (recomendado PHP 8.x).
- Extensiones PHP habituales: `mysqli` o `pdo_mysql`.
- **MySQL 5.7+** o **MariaDB 10.3+**.
- Un navegador moderno con JavaScript activado.
- Git, si vas a clonar el repositorio.

Puedes comprobar tu versión de PHP con:

```bash
php -v
```

Y verificar que la extensión de MySQL está disponible con:

```bash
php -m | grep -i mysql
```

---

## 🚀 Instalación

### 1. Clonar el repositorio

```bash
git clone https://github.com/jsersan/jqueryDB-Chess.git
cd jqueryDB-Chess
```

También puedes descargar el proyecto como archivo ZIP desde GitHub y descomprimirlo en tu servidor.

### 2. Copiar el proyecto al servidor web

Coloca los archivos en el directorio público de tu servidor:

```text
Apache: /var/www/html/jqueryDB-Chess
XAMPP:  C:\xampp\htdocs\jqueryDB-Chess
MAMP:   /Applications/MAMP/htdocs/jqueryDB-Chess
```

### 3. Crear la base de datos

Accede a phpMyAdmin o utiliza la línea de comandos:

```sql
CREATE DATABASE jquerydb_chess
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;
```

Si el repositorio incluye un archivo `.sql`, impórtalo desde phpMyAdmin o con:

```bash
mysql -u root -p jquerydb_chess < database.sql
```

Si no incluye un script de creación, crea las tablas necesarias según el modelo de datos que utilice tu copia del proyecto.

### 4. Configurar la conexión

Edita el archivo `conexion.php` y ajusta los datos de acceso:

```php
<?php
$servidor   = "localhost";
$usuario    = "root";
$contrasena = "";
$baseDatos  = "jquerydb_chess";

$conexion = new mysqli($servidor, $usuario, $contrasena, $baseDatos);

if ($conexion->connect_error) {
    die("Error de conexión: " . $conexion->connect_error);
}

$conexion->set_charset("utf8mb4");
```

Si tu instalación utiliza PDO, el archivo puede tener un formato similar a este:

```php
<?php
$dsn = "mysql:host=localhost;dbname=jquerydb_chess;charset=utf8mb4";
$usuario = "root";
$contrasena = "";

try {
    $pdo = new PDO($dsn, $usuario, $contrasena, [
        PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
        PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
    ]);
} catch (PDOException $e) {
    die("Error de conexión: " . $e->getMessage());
}
```

> ⚠️ No publiques credenciales reales en GitHub. Para producción, utiliza variables de entorno y un usuario de base de datos con permisos mínimos.

### 5. Arrancar la aplicación

Si usas el servidor integrado de PHP:

```bash
php -S localhost:8000
```

Después abre:

```text
http://localhost:8000
```

Si usas Apache o Nginx, visita la URL correspondiente a la carpeta del proyecto.

---

## 🎮 Uso

1. Abre la aplicación en el navegador.
2. Interactúa con el tablero para realizar movimientos.
3. Guarda la partida para almacenarla en la base de datos.
4. Consulta las partidas guardadas desde la interfaz.
5. Carga una partida para continuar desde la posición almacenada.
6. Elimina las partidas que ya no necesites.

El flujo exacto depende de la interfaz incluida en el repositorio. Si tu copia incorpora autenticación, deberás iniciar sesión antes de guardar o consultar partidas.

### Guardar una partida

El frontend recoge el estado actual del tablero y lo envía al backend mediante AJAX. El backend valida los datos y los inserta en la base de datos.

### Cargar una partida

La aplicación solicita al servidor los datos de una partida concreta y reconstruye el tablero a partir de la información almacenada, como el estado inicial, la lista de movimientos o una posición en formato FEN.

### Eliminar una partida

Se envía el identificador de la partida al backend, que comprueba que existe y la elimina de la base de datos.

---

## 🗃️ Modelo de datos recomendado

Si necesitas ampliar el proyecto, un modelo sencillo puede estar formado por estas tablas:

### `partidas`

| Campo | Tipo | Descripción |
|---|---|---|
| `id` | INT, PK, AUTO_INCREMENT | Identificador de la partida |
| `nombre` | VARCHAR(255) | Nombre o descripción |
| `jugador_blancas` | VARCHAR(100) | Nombre del jugador con blancas |
| `jugador_negras` | VARCHAR(100) | Nombre del jugador con negras |
| `fen_inicial` | VARCHAR(100) | Posición inicial en FEN |
| `fen_actual` | VARCHAR(100) | Última posición guardada |
| `resultado` | VARCHAR(20) | Resultado de la partida |
| `estado` | VARCHAR(20) | En curso, terminada, abandonada |
| `creada_en` | DATETIME | Fecha de creación |
| `actualizada_en` | DATETIME | Última modificación |

### `movimientos`

| Campo | Tipo | Descripción |
|---|---|---|
| `id` | INT, PK, AUTO_INCREMENT | Identificador del movimiento |
| `partida_id` | INT, FK | Partida a la que pertenece |
| `numero` | INT | Número de jugada |
| `origen` | VARCHAR(5) | Casilla de origen, por ejemplo `e2` |
| `destino` | VARCHAR(5) | Casilla de destino, por ejemplo `e4` |
| `pieza` | VARCHAR(10) | Pieza movida |
| `promocion` | VARCHAR(10) | Pieza de promoción, si aplica |
| `notacion` | VARCHAR(20) | Movimiento en notación algebraica |
| `fen_resultante` | VARCHAR(100) | Posición después del movimiento |
| `creado_en` | DATETIME | Fecha del movimiento |

Ejemplo de creación:

```sql
CREATE TABLE partidas (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(255) NOT NULL,
    jugador_blancas VARCHAR(100) DEFAULT NULL,
    jugador_negras VARCHAR(100) DEFAULT NULL,
    fen_inicial VARCHAR(100) NOT NULL,
    fen_actual VARCHAR(100) NOT NULL,
    resultado VARCHAR(20) DEFAULT NULL,
    estado VARCHAR(20) DEFAULT 'en_curso',
    creada_en DATETIME DEFAULT CURRENT_TIMESTAMP,
    actualizada_en DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE movimientos (
    id INT AUTO_INCREMENT PRIMARY KEY,
    partida_id INT NOT NULL,
    numero INT NOT NULL,
    origen VARCHAR(5) NOT NULL,
    destino VARCHAR(5) NOT NULL,
    pieza VARCHAR(10) DEFAULT NULL,
    promocion VARCHAR(10) DEFAULT NULL,
    notacion VARCHAR(20) DEFAULT NULL,
    fen_resultante VARCHAR(100) DEFAULT NULL,
    creado_en DATETIME DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_movimientos_partida
        FOREIGN KEY (partida_id) REFERENCES partidas(id)
        ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
```

---

## 🧠 Cómo funciona

La aplicación sigue un flujo cliente-servidor habitual:

1. El navegador carga la interfaz HTML, los estilos y los scripts jQuery.
2. El usuario interactúa con el tablero.
3. JavaScript recoge el movimiento o el estado de la partida.
4. jQuery envía una petición AJAX al backend PHP.
5. PHP valida la petición y ejecuta la consulta correspondiente.
6. MySQL almacena o devuelve la información.
7. El frontend actualiza la interfaz con la respuesta.

Este diseño separa la presentación, la lógica de servidor y la persistencia, lo que facilita sustituir componentes o añadir nuevas funciones.

---

## 📁 Organización del proyecto

La estructura puede variar según la versión del repositorio, pero habitualmente incluye:

```text
jqueryDB-Chess/
├── conexion.php        # Configuración y conexión a la base de datos
├── index.php           # Punto de entrada de la aplicación
├── css/                # Hojas de estilo
├── js/                 # Scripts de jQuery y lógica del tablero
├── img/                # Imágenes de las piezas o del tablero
├── sql/                # Scripts de base de datos, si existen
└── README.md           # Documentación del proyecto
```

Antes de modificar rutas, revisa las referencias a archivos CSS, JavaScript e imágenes en el HTML principal.

---

## 🔌 Integración con AJAX

Las operaciones del frontend suelen enviarse mediante `$.ajax`, `$.post` o `$.get`. Un ejemplo genérico de guardado sería:

```javascript
$.ajax({
  url: "guardar_partida.php",
  method: "POST",
  dataType: "json",
  data: {
    nombre: "Partida de prueba",
    fen: tablero.fen(),
    movimientos: JSON.stringify(historial)
  },
  success: function (respuesta) {
    if (respuesta.ok) {
      console.log("Partida guardada con ID:", respuesta.id);
    }
  },
  error: function (xhr) {
    console.error("Error al guardar:", xhr.responseText);
  }
});
```

El nombre real del endpoint debe coincidir con el archivo PHP incluido en tu copia del proyecto.

---

## 🔐 Seguridad

Este proyecto es educativo, así que revísalo antes de exponerlo en Internet. Recomendaciones mínimas:

- Cambia las credenciales por defecto de `conexion.php`.
- No subas contraseñas ni claves al repositorio.
- Usa consultas preparadas para evitar inyección SQL.
- Valida y sanea todos los datos recibidos por AJAX.
- Comprueba el tipo y el tamaño de los datos antes de guardarlos.
- Añade protección CSRF si incorporas sesiones de usuario.
- Restringe el acceso directo a archivos internos y de configuración.
- Sirve la aplicación mediante HTTPS.
- Mantén actualizados PHP, MySQL y jQuery.
- Configura permisos de archivo mínimos en el servidor.

Ejemplo de consulta preparada con `mysqli`:

```php
$stmt = $conexion->prepare(
    "INSERT INTO partidas (nombre, fen_actual) VALUES (?, ?)"
);
$stmt->bind_param("ss", $nombre, $fen);
$stmt->execute();
$stmt->close();
```

---

## 🧪 Pruebas manuales

No se incluye una suite de pruebas automatizadas. Para comprobar el funcionamiento puedes verificar:

- La página principal carga sin errores.
- El tablero muestra las piezas correctamente.
- Los movimientos se reflejan en la interfaz.
- Guardar una partida crea un registro en la base de datos.
- Cargar una partida reconstruye el estado esperado.
- Eliminar una partida borra el registro correspondiente.
- La aplicación responde correctamente con datos inválidos o incompletos.

---

## 🛠️ Solución de problemas

### Error de conexión a la base de datos

Comprueba el host, el usuario, la contraseña y el nombre de la base de datos en `conexion.php`. Verifica también que el servicio de MySQL esté iniciado.

### La página aparece en blanco

Activa la visualización de errores en un entorno local:

```php
<?php
ini_set('display_errors', 1);
error_reporting(E_ALL);
```

Revisa también los registros del servidor web y de PHP.

### jQuery no se carga

Confirma que la ruta del script es correcta. Si utilizas una CDN, comprueba tu conexión a Internet o descarga jQuery localmente.

### Los movimientos no se guardan

Inspecciona la petición AJAX desde las herramientas de desarrollo del navegador. Revisa la respuesta del servidor y los errores de la base de datos.

### Problemas con acentos o caracteres especiales

Asegúrate de que la base de datos y las tablas usan `utf8mb4` y de que la conexión establece ese mismo charset.

### Error 404 al llamar a un archivo PHP

Verifica que la ruta del endpoint coincide con la ubicación real del archivo y que el servidor tiene habilitado PHP.

---

## 🗺️ Mejoras posibles

- Validación completa de movimientos legales.
- Detección de jaque, jaque mate, ahogado y tablas.
- Enroque, captura al paso y promoción.
- Reloj de partida.
- Historial navegable de movimientos.
- Importación y exportación de partidas en PGN.
- Soporte para FEN.
- Sistema de usuarios y partidas privadas.
- Modo de análisis con integración de Stockfish.
- Interfaz responsive para dispositivos móviles.
- Tests automatizados para frontend y backend.
- API REST documentada.

---

## 🤝 Contribuir

Las contribuciones son bienvenidas:

1. Haz un fork del repositorio.
2. Crea una rama para tu cambio:

```bash
git checkout -b feature/nueva-funcionalidad
```

3. Realiza tus modificaciones y prueba la aplicación.
4. Haz commit de los cambios:

```bash
git commit -m "Añade nueva funcionalidad"
```

5. Sube la rama:

```bash
git push origin feature/nueva-funcionalidad
```

6. Abre un pull request describiendo el cambio y cómo probarlo.

Para cambios grandes, abre primero un issue para comentar el enfoque.

---

## 📄 Licencia

Este repositorio no incluye actualmente un archivo de licencia explícito. Si deseas reutilizar el código, contacta con el autor para aclarar los términos de uso y distribución.

---

## 👤 Autor

**jsersan**

- GitHub: [@jsersan](https://github.com/jsersan)
- Repositorio: [jqueryDB-Chess](https://github.com/jsersan/jqueryDB-Chess)

---

## ⭐ Apoya el proyecto

Si este proyecto te resulta útil, puedes darle una estrella en GitHub, compartirlo o proponer mejoras mediante un issue o pull request.

---

Hecho con ♟️, jQuery, PHP y MySQL.
