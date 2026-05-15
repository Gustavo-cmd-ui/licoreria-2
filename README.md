# 🥃 LA YAPITA - E-commerce Engine v2.0
> **Ecosistema Full-Stack de Alta Disponibilidad para Gestión de Licorería**

Este sistema representa una solución de ingeniería de software diseñada bajo el paradigma de **Clean Architecture** y **Monorepo**. Está optimizado para la gestión comercial en tiempo real, garantizando integridad transaccional y seguridad de grado industrial.

---

## 🏗️ Arquitectura del Sistema

```mermaid
graph TD
    subgraph Client_Layer
        A[Frontend Next.js] -->|HTTPS/JSON| B[Backend Node.js]
        A <-->|WebSockets| B
    end
    subgraph Core_Services
        B -->|Prisma ORM| C[(PostgreSQL 15)]
        B -->|Logging| D[Winston/Morgan]
    end
    subgraph Shared_Packages
        E[database] -.->|Schema/Client| B
    end
```

## 🛡️ Seguridad y Reglas de Negocio (Engineering Pro)

El sistema implementa protecciones críticas para evitar fraude y asegurar la operación:

1.  **Integridad de Precios (Server-Side Validation):** El backend ignora precios del cliente. El total se calcula consultando directamente la base de datos dentro de la transacción atómica.
2.  **Validación Atómica de Stock:** Implementada con `$transaction` de Prisma. Si el stock cambia durante el checkout, la operación se revierte automáticamente (ACID compliance).
3.  **Máquina de Estados de Órdenes:**
    *   `PENDING` ➔ `CONFIRMED` ➔ `PREPARING` ➔ `SHIPPED` ➔ `DELIVERED`.
    *   **Restricciones de Rol:** Los repartidores (`DRIVER`) solo pueden accionar transiciones de logística (`SHIPPED`/`DELIVERED`).
4.  **Verificación de Edad:** Protección de doble capa (Frontend Modal + Backend Attribute).

## 🛠️ Stack Tecnológico

*   **Frontend:** Next.js 14 (App Router), Tailwind CSS, Framer Motion, Zustand, React Query.
*   **Backend:** Node.js, Express, Socket.io (Real-time updates), JWT, Winston (Logs).
*   **Base de Datos:** PostgreSQL 15, Prisma ORM.
*   **Infraestructura:** Docker & Docker Compose, Linux Service.

## 🚀 Flujo de Desarrollo (Modo Local)

Para un desarrollo ágil y visualización de cambios en tiempo real:

1.  **Base de Datos:** Mantener solo el contenedor `licoreria-db` activo (`docker start licoreria-db`).
2.  **Entorno:** Configurar archivo `.env` apuntando a `localhost:5433`.
3.  **Ejecución:**
    ```bash
    npm install
    npx prisma generate --schema=packages/database/prisma/schema.prisma
    npm run dev
    ```

## 📖 Manual de Operación

### Administrador (`/admin`)
*   Gestión de inventario atómica.
*   Dashboard de métricas en tiempo real.

### Repartidor (`/delivery`)
*   Gestión de estados de envío con feedback instantáneo al cliente vía WebSockets.

---
*Desarrollado bajo principios SOLID y Clean Code para la culminación de la carrera de Ingeniería.*
