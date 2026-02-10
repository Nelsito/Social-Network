# SocialTime - Red Social de Gestión de Tiempo

Una plataforma social diseñada para compartir y gestionar actividades diarias, fomentando la productividad y la conexión entre usuarios.

## 🚀 Características Principales

*   **Autenticación de Usuarios:** Registro seguro, inicio de sesión y cierre de sesión.
*   **Gestión de Publicaciones:** Comparte tus logros diarios con título y descripción.
*   **Interacción Social:** Visualiza las actividades de otros usuarios en un feed dinámico.
*   **Gestión de Amistades:** (En desarrollo) Conecta con amigos.
*   **Roles de Usuario:** Diferenciación entre usuarios estándar y administradores.

## 🛠 Tecnologías Utilizadas

*   **Backend:** Node.js, Express.js
*   **Base de Datos:** MongoDB
*   **Plantillas:** EJS (Embedded JavaScript)
*   **Estilos:** CSS3, Tabler Icons

## 📋 Requisitos Previos

Asegúrate de tener instalado lo siguiente:

*   [Node.js](https://nodejs.org/) (v14 o superior)
*   [MongoDB](https://www.mongodb.com/) (Local o Atlas)

## 🔧 Instalación y Configuración

1.  **Clonar el repositorio:**

    ```bash
    git clone https://github.com/Nelsito/Social-Network.git
    cd Social-Network
    ```

2.  **Instalar dependencias:**

    ```bash
    npm install
    ```

3.  **Configurar Variables de Entorno (Opcional):**
    Crea un archivo `.env` en la raíz del proyecto si deseas personalizar la configuración (la aplicación funciona con valores por defecto para desarrollo local).

    ```env
    PORT=3001
    MONGODB_URI=mongodb://localhost:27017/TiempoGestor
    JWT_SECRET=tu_secreto_seguro
    ```

4.  **Iniciar el servidor:**

    ```bash
    # Modo desarrollo (con recarga automática)
    npm start
    ```

    O si prefieres usar node directamente:
    ```bash
    node ./bin/www
    ```

5.  **Ver la aplicación:**
    Abre tu navegador y visita `http://localhost:3001`

## 🤝 Contribuir

¡Las contribuciones son bienvenidas! Por favor, abre un issue o envía un pull request para mejoras y correcciones.

## 📄 Licencia

Este proyecto está bajo la Licencia MIT.
