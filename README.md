# Libro de caja — web client

A cash book for small businesses: write down sales and expenses, and see how the month closes. This is the **web client** of a three-part full stack app.

![Monthly summary with sample data](docs/resumen.png)

## How the three parts fit together

```mermaid
flowchart LR
  web["frontend-finanzas<br/>React · port 3000"]
  auth["backend-auth-drizzle<br/>TypeScript, Drizzle · port 3002"]
  fin["backend-finanzas-sequelize<br/>Express, Sequelize · port 3001"]
  db[("PostgreSQL")]
  web -- "1 · email and password" --> auth
  auth -- "2 · signed token" --> web
  web -- "3 · token on every request" --> fin
  auth --> db
  fin --> db
```

| Repository | Responsibility |
|---|---|
| **frontend-finanzas** (this one) | Everything the person sees. Also holds the `docker-compose.yml` for the whole app |
| [backend-auth-drizzle](https://github.com/Lisandro1313/backend-auth-drizzle) | Accounts, passwords and signed session tokens |
| [backend-finanzas-sequelize](https://github.com/Lisandro1313/backend-finanzas-sequelize) | Sales, expenses and monthly totals |

Both services share `JWT_SECRET`: one signs the token, the other verifies it without calling the first.

## Run everything

You need Docker and Node.js 20.19 or newer. Clone the three repositories side by side:

```bash
git clone https://github.com/Lisandro1313/backend-auth-drizzle.git
git clone https://github.com/Lisandro1313/backend-finanzas-sequelize.git
git clone https://github.com/Lisandro1313/frontend-finanzas.git
cd frontend-finanzas
```

Create the secret, then start the database and both services:

```bash
echo "JWT_SECRET=$(openssl rand -hex 32)" > .env
docker compose up --build --wait
```

Start the web client and open http://localhost:3000:

```bash
npm install
npm run dev
```

`docker compose down` stops it and keeps the data; add `-v` to delete the data too. All variables are described in [.env.example](.env.example).

## What it does

- Sign up, sign in, and a clear message when the session expires
- Record, edit and delete sales and expenses, typing amounts as `1500`, `1.500` or `1.500,50`
- Monthly summary: totals, balance and a day-by-day chart
- Spending and income by category; tap one to see its movements
- Loading, empty and error states, with retry

![Summary, categories and form on a phone](docs/celular.png)

## Design decisions

- **The client never adds up money.** Amounts travel as text (`"1500.50"`) and totals come from the API, so there are no floating point errors on screen.
- **Dates are plain days** (`2026-12-31`), never timestamps, so a movement does not jump to another day because of the time zone.
- **One file talks to the APIs** (`src/api.js`). Components only see data or an error message.
- **The token is kept in `localStorage`.** It is simple and works across domains, but a script injected in the page could read it. A strict Content Security Policy (`vercel.json`) lowers that risk; an `HttpOnly` cookie would be the next step.

## Code map

| Path | Contents |
|---|---|
| `src/App.jsx` | Session: signed in or not |
| `src/components/Panel.jsx` | Selected month, data loading and sections |
| `src/components/FormularioMovimiento.jsx` | Create, edit and delete |
| `src/api.js` | HTTP requests |
| `src/formato.js` | Amounts and dates, covered by `tests/` |

```bash
npm test        # amounts and dates
npm run build
```

Built with React 18, Vite, Sass and Recharts.
