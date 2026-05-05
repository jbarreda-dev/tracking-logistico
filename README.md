# Prueba Técnica — Angular + NodeJS + MySQL

Desarrollada con **Angular 18 (frontend)**, **Node.js con NestJS (backend)** y **MySQL**, que permite consultar una **Guía** y el **Historial de Ruta** de la misma, cumpliendo con el endpoint requerido.

---

## 🧰 Requisitos
- Node.js (20 o superior. LTS recomendado)
- NestJS CLI
- Angular CLI 18+
- MySQL
- Git

---

### Instalación de herramientas globales
```bash
npm install -g @angular/cli
npm install -g @nestjs/cli
```

## 📁 Estructura del proyecto
tracking/
├─ backend/
└─ frontend/

---

## Tecnologías

- Backend: Node.js con NestJS + TypeORM + MySQL
- ORM: TypeORM
- Frontend: Angular
- Autenticación: Bearer Token

---

## 🚀 Backend (NestJS)

### 1. Ir a la carpeta
```bash
cd backend
```

### 2. Instalar dependencias
```bash
npm install
npm install @nestjs/typeorm typeorm mysql2 @nestjs/config
npm run start:dev
```

### 3.  Configurar variables de entorno
Crear un archivo .env en la carpeta backend:
```env
DB_HOST=localhost
DB_PORT=3307
DB_USER=tracking_user
DB_PASSWORD=tracking123
DB_NAME=logistic_tracking
API_TOKEN=almo_tracking_token_2026
```
Nota: El puerto 3307 se utiliza en este entorno local.
Si se cuenta con una instalación estándar de MySQL, puede utilizarse el puerto 3306.

### 4. Ejecutar el backend 
```bash
npm run start:dev
```
📍 Backend disponible en:
http://localhost:3000




🌐 Frontend (Angular)

### 1. Ir a la carpeta
```bash
cd frontend
```

### 2. Instalar dependencias
```bash
npm install
```

### 3. Ejecutar la aplicación
```bash
npm start
```

📍 Frontend disponible en:
http://localhost:4200

##🔗 Endpoint Principal

GET /api/tracking/{guia}

Header:

Authorization: Bearer almo_tracking_token_2026

Ejemplo:
GET http://localhost:3000/api/tracking/ALMO-1001

Respuesta 

{
  "trackingNumber": "ALMO-1001",
  "currentStatus": "En Tránsito",
  "currentWarehouse": {
    "id": 2,
    "name": "Hub Quetzaltenango",
    "address": "Quetzaltenango"
  },
  "history": [
    {
      "status": "Recibido",
      "description": "Paquete recibido en bodega origen",
      "warehouse": "Bodega Central Mixco",
      "eventDate": "2026-05-01T08:30:00.000Z"
    }
  ]
}

##❌  Manejo de errores

El backend implementa manejo de errores a nivel de controlador, servicio y guard, utilizando las excepciones estándar de NestJS.

### Tipos de errores manejados

- **400 (Bad Request)**
  - Guía vacía o no enviada
  - Formato de guía inválido (solo letras, números y guiones)

- **401 (Unauthorized)**
  - Falta el header Authorization
  - Formato incorrecto del token
  - Token inválido

- **404 (Not Found)**
  - La guía consultada no existe en la base de datos



### Ejemplo de respuesta de error
```json
{
  "statusCode": 404,
  "message": "No se encontró información para la guía ALMO-9999",
  "error": "Not Found"
}
```

🏢 Arquitectura

-Separación por módulos (NestJS)
-Capa de servicio para lógica de negocio
-Entidades con TypeORM
-Frontend con componentes standalone

🧪 Validaciones
### Backend

- Validación de Bearer Token obligatorio.
- Validación de formato del token.
- Validación de token inválido.
- Validación de guía requerida.
- Validación de caracteres permitidos en la guía.
- Conversión de la guía a mayúsculas para permitir búsquedas como `almo-1001`.
- Manejo de error 404 cuando la guía no existe.

### Frontend

- Campo de guía obligatorio.
- Validación de formato con letras, números y guiones.
- Bloqueo del botón mientras se realiza la consulta.
- Mensajes visuales para errores de validación.
- Mensaje amigable cuando la guía no existe o ocurre un error.
Formato permitido de guía: letras, números y guiones.  
Ejemplo válido: ALMO-1001


-CORS habilitado para consumo desde Angular


## 🗄️ Script de base de datos

Se incluye el script de creación y carga inicial en:

```txt
database/schema.sql
```

## 📘 Documentación

La documentación detallada de la API y el diagrama de base de datos se encuentran en la carpeta `/docs`.


📝 Notas finales

## Uso de IA

Se utilizó IA como apoyo durante el desarrollo para resolver dudas específicas, proponer enfoques y validar la integración con MySQL. 

La implementación final, integración de componentes y pruebas fueron realizadas de forma manual.