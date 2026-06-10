const express = require('express');
const { google } = require('googleapis');
const cors = require('cors');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());

// Google Sheets auth
const auth = new google.auth.GoogleAuth({
  credentials: {
    client_email: process.env.GOOGLE_CLIENT_EMAIL,
    private_key: process.env.GOOGLE_PRIVATE_KEY.replace(/\\n/g, '\n'),
  },
  scopes: ['https://www.googleapis.com/auth/spreadsheets'],
});

const sheets = google.sheets({ version: 'v4', auth });

// Health check
app.get('/', (req, res) => {
  res.json({ status: 'ok', app: 'Caggia Quiz API' });
});

// Guardar respuesta del quiz
app.post('/quiz', async (req, res) => {
  try {
    const { tipo, r1, r2, r3, r4, r5, r6 } = req.body;

    if (!tipo) {
      return res.status(400).json({ error: 'Faltan datos' });
    }

    const spreadsheetId = process.env.SPREADSHEET_ID;
    const range = 'Respuestas!A:H';

    // Verificar si hay encabezados
    const existing = await sheets.spreadsheets.values.get({
      spreadsheetId,
      range: 'Respuestas!A1:H1',
    });

    if (!existing.data.values || existing.data.values.length === 0) {
      // Agregar encabezados
      await sheets.spreadsheets.values.append({
        spreadsheetId,
        range,
        valueInputOption: 'USER_ENTERED',
        requestBody: {
          values: [['Fecha', 'Tipo de Piel', 'P1', 'P2', 'P3', 'P4', 'P5', 'P6']],
        },
      });
    }

    // Agregar fila con respuestas
    const fecha = new Date().toLocaleString('es-AR', {
      timeZone: 'America/Argentina/Buenos_Aires',
    });

    await sheets.spreadsheets.values.append({
      spreadsheetId,
      range,
      valueInputOption: 'USER_ENTERED',
      requestBody: {
        values: [[fecha, tipo, r1, r2, r3, r4, r5, r6]],
      },
    });

    res.json({ ok: true });
  } catch (err) {
    console.error('Error guardando en Sheets:', err.message);
    res.status(500).json({ error: 'No se pudo guardar' });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Caggia Quiz API corriendo en puerto ${PORT}`);
});
