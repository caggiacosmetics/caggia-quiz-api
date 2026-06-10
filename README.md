# Caggia Quiz API

Backend para el quiz de tipo de piel de [Caggia Cosmetics](https://caggiacosmetics.com). Recibe las respuestas del quiz y las guarda automáticamente en Google Sheets.

## Stack
- Node.js + Express
- Google Sheets API (via Service Account)
- Deploy en Render

## Setup local

```bash
npm install
cp .env.example .env
# Completar .env con tus credenciales
npm run dev
```

## Variables de entorno

| Variable | Descripción |
|----------|-------------|
| `GOOGLE_CLIENT_EMAIL` | Email de la Service Account de Google |
| `GOOGLE_PRIVATE_KEY` | Clave privada de la Service Account |
| `SPREADSHEET_ID` | ID del Google Sheet (está en la URL) |
| `PORT` | Puerto (Render lo asigna automáticamente) |

## Configurar Google Sheets

1. Ir a [Google Cloud Console](https://console.cloud.google.com)
2. Crear proyecto → habilitar **Google Sheets API**
3. Crear **Service Account** → generar clave JSON
4. Copiar `client_email` y `private_key` al `.env`
5. Crear un Google Sheet llamado **"Caggia Quiz Respuestas"**
6. Crear una hoja llamada **"Respuestas"** dentro
7. Compartir el Sheet con el email de la Service Account (editor)
8. Copiar el ID del Sheet (parte de la URL entre `/d/` y `/edit`) al `.env`

## Endpoints

### `GET /`
Health check — devuelve `{ status: 'ok' }`

### `POST /quiz`
Guarda una respuesta del quiz.

**Body:**
```json
{
  "tipo": "seca",
  "r1": "Tira, a veces pica un poco",
  "r2": "Queda muy reseca, casi áspera",
  "r3": "Opaca, a veces escamosa o apagada",
  "r4": "Casi nunca — mi problema es más la resequedad",
  "r5": "Menopausia o perimenopausia",
  "r6": "Hidratación profunda, que no tire más"
}
```

**Respuesta:**
```json
{ "ok": true }
```

## Deploy en Render

1. Conectar este repo en [render.com](https://render.com)
2. Tipo: **Web Service** · Runtime: **Node**
3. Start command: `npm start`
4. Agregar las variables de entorno en el dashboard de Render
