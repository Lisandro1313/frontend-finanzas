# 📊 Dashboard Finanzas

Panel para registrar ventas y gastos, y ver el balance de un período.

![Resumen con datos de ejemplo](docs/captura.png)

## Qué hace

- **Resumen:** total de ventas, gastos y balance, con un gráfico de la evolución.
- **Ventas y gastos:** alta, edición y baja de registros.
- **Filtro** por día, semana, mes o año.
- **Registro e inicio de sesión** de usuarios.

## Las tres partes

| Repositorio | Qué hace | Puerto |
|---|---|---|
| **frontend-finanzas** (este) | La pantalla | 3000 |
| [backend-finanzas-sequelize](https://github.com/Lisandro1313/backend-finanzas-sequelize) | Ventas, gastos y datos del gráfico | 3001 |
| [backend-auth-drizzle](https://github.com/Lisandro1313/backend-auth-drizzle) | Registro e inicio de sesión | 3002 |

Las dos API comparten una base PostgreSQL.

## Tecnologías

React 18, Vite, Sass y Recharts. Las API usan Node.js, Express y PostgreSQL.

## Cómo correrlo

Primero levantá las dos API (cada una lo explica en su README). Después:

```bash
npm install
npm run dev
```

Abrí http://localhost:3000. Si las API están en otra dirección, definí `VITE_API_FINANZAS_URL` y `VITE_API_AUTH_URL`.

> Es una demostración: no está pensada para guardar datos reales.
