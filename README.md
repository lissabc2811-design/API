# Taller Práctico: De Archivos JSON a MySQL con Node.js

API REST para la gestión de productos desarrollada con Express, transitando por tres estrategias de persistencia: archivos JSON, SQLite y MySQL bajo una arquitectura descentralizada (Rutas, Controladores y Modelos).

## Estructura del Proyecto

```text
mi-api-productos/
├── src/
│   ├── config/          # Conexiones a BD (JSON, SQLite, MySQL)
│   ├── controllers/     # Lógica de negocio (req, res)
│   ├── models/          # Acceso a datos (Lectura/Escritura)
│   ├── routes/          # Definición de endpoints
│   └── app.js           # Configuración de Express
├── data/                # Almacenamiento físico (JSON, .db)
├── database.sql         # Script de creación de tabla MySQL
├── .env.example         # Variables de entorno de ejemplo
├── package.json
└── server.js
```

## Momentos de Persistencia

1. **Momento 1 (JSON):** Persistencia en `data/productos.json` usando `fs/promises`.
2. **Momento 2 (SQLite):** Persistencia en `data/productos.db` usando `better-sqlite3`.
3. **Momento 3 (MySQL):** Conexión cliente-servidor a MySQL usando `mysql2/promise` con pool de conexiones.

Para alternar entre momentos, basta con descomentar el modelo requerido en `src/controllers/productoController.js` y la inicialización correspondiente en `server.js`.

## Instalación y Ejecución

```bash
npm install
npm run dev
```

Copiar `.env.example` a `.env` y configurar las credenciales de MySQL.

## Reflexión Final

### 1. ¿Por qué es necesario usar un Pool de conexiones en MySQL?
Crear y destruir una conexión TCP a la base de datos por cada solicitud HTTP entrante genera un costo alto de latencia, consumo de memoria y sobrecarga en el servidor de base de datos. Un **Pool de conexiones** mantiene un conjunto reutilizable de conexiones abiertas. Cuando entra una petición, toma una conexión libre del pool, ejecuta la consulta y la devuelve de inmediato al pool, permitiendo atender múltiples peticiones concurrentes de forma eficiente sin saturar el servidor ni agotar los sockets disponibles.

### 2. ¿Por qué las consultas parametrizadas (?) son obligatorias?
Las consultas parametrizadas separan la estructura de la instrucción SQL de los datos enviados por el usuario. Al usar marcadores de posición (`?`), el motor de base de datos precompila la consulta y trata los parámetros estrictamente como valores de datos y nunca como código ejecutable. Esto neutraliza por completo los ataques de **inyección SQL (SQL Injection)**, impidiendo que entradas maliciosas modifiquen la lógica de la consulta original.
