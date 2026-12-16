# Azure DevSecOps Delivery Platform

Laboratorio que despliega una aplicación Task Manager mínima en Azure para demostrar infraestructura como código, CI/CD, identidad federada y seguridad del repositorio.

| Componente | Código | Destino en Azure |
|---|---|---|
| Frontend React + Vite | `apps/frontend` | Static Web Apps |
| API NestJS | `apps/backend` | App Service (Linux) |
| Función HTTP | `apps/functions` | Azure Functions v4 |

## Estado

| Fase | Trabajo | Estado |
|---|---|---|
| 1 | Aplicaciones NestJS, React y Functions | Funciona en local |
| 2 | Terraform y plan | Pendiente |
| 3 | Provisionar recursos Azure | Pendiente |
| 4 | Entra ID, federación y Key Vault | Pendiente |
| 5 | Azure DevOps y pipeline CI | Pendiente |
| 6 | CD y smoke tests | Pendiente |
| 7 | Seguridad de GitHub | Pendiente |
| 8 | Documentación de demo y rollback | Pendiente |

## Requisitos

- Node.js 22 (22.12 o superior) y npm.
- [Azure Functions Core Tools v4](https://learn.microsoft.com/azure/azure-functions/functions-run-local) para ejecutar la función en local.

## Ejecución local

Cada aplicación tiene su propio `package-lock.json`. Abre una terminal por servicio, desde la raíz del repositorio.

**API**, en `http://localhost:8080`:

```bash
cd apps/backend
npm ci
npm run build
npm run start:prod
```

**Frontend**, en `http://localhost:5173`:

```bash
cd apps/frontend
npm ci
cp .env.example .env
npm run dev
```

**Función**, en `http://localhost:7071`:

```bash
cd apps/functions
npm ci
cp local.settings.json.example local.settings.json
npm start
```

Si el puerto 7071 está ocupado, usa `npm start -- --port 17071`.

## Endpoints

| Servicio | Método y ruta | Respuesta |
|---|---|---|
| API | `GET /api/health` | 200 con el estado |
| API | `GET /api/tasks` | 200 con la lista de tareas |
| API | `POST /api/tasks` con `{"title": "..."}` | 201 con la tarea creada |
| Función | `GET /api/health` | 200 con el estado |

## Configuración

| Variable | Dónde | Uso |
|---|---|---|
| `PORT` | API | Puerto de escucha; 8080 por defecto |
| `FRONTEND_URL` | API | Origen permitido por CORS; `*` si no se define |
| `VITE_API_URL` | Frontend | URL base de la API; se fija al compilar, no al ejecutar |

## Validación

En cada directorio de `apps/`:

```bash
npm run lint
npm test
npm run build
```

## Limitaciones conocidas

- Las tareas se guardan en memoria: se pierden al reiniciar la API. No es un diseño de persistencia para producción.
- `POST /api/tasks` con un título vacío responde 201 con `{"error": "title is required"}`, y con un título que no sea texto responde 500.
- La API y la función son públicas y no tienen autenticación.
- Node.js 22 deja de tener soporte el 30 de abril de 2027.
