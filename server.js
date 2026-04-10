require('dotenv').config();
const express = require('express');
const cors = require('cors');
const { Pool } = require('pg');
const nodemailer = require('nodemailer');
const path = require('path');

const app = express();
const port = process.env.PORT || 3000;

// Configuración de Middlewares
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

// Configuración de Base de Datos PostgreSQL
const pool = new Pool({
  user: process.env.DB_USER,
  host: process.env.DB_HOST,
  database: process.env.DB_NAME,
  password: process.env.DB_PASSWORD,
  port: process.env.DB_PORT,
});

pool.connect()
  .then(() => console.log('Conectado a la base de datos PostgreSQL'))
  .catch(err => console.error('Error conectando a Postgres', err.stack));

// Configuración de Nodemailer (SMTP)
const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: process.env.SMTP_PORT,
  secure: process.env.SMTP_SECURE === 'true', // true para 465, false para otros puertos
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASSWORD,
  },
  tls: {
    rejectUnauthorized: false
  }
});

// Ruta API para recibir el formulario
app.post('/api/registro', async (req, res) => {
  const {
    razon_social, rif, ciudad, telefono,
    persona_contacto, cargo, email,
    email_adicional, mensaje
  } = req.body;

  try {
    // 1. Guardar en Base de Datos
    const query = `
      INSERT INTO registros_contacto 
      (razon_social, rif, ciudad, telefono, persona_contacto, cargo, email, email_adicional, mensaje)
      VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)
      RETURNING id, fecha_creacion;
    `;
    const values = [razon_social, rif, ciudad, telefono, persona_contacto, cargo, email, email_adicional, mensaje];
    
    const dbResult = await pool.query(query, values);

    // 2. Enviar Correo
    const mailOptions = {
      from: `"${razon_social}" <${process.env.SMTP_USER}>`, // Usamos nuestro SMTP pero con nombre de la empresa
      replyTo: email, // Para poder responder directo al usuario
      to: process.env.EMAIL_DESTINO,
      subject: `Nuevo Registro Web: ${razon_social} (RIF: ${rif})`,
      html: `
        <h2>Nuevo Registro de Usuario</h2>
        <p><strong>Razón Social:</strong> ${razon_social}</p>
        <p><strong>RIF:</strong> ${rif}</p>
        <p><strong>Ciudad:</strong> ${ciudad}</p>
        <p><strong>Teléfono:</strong> ${telefono}</p>
        <p><strong>Persona de Contacto:</strong> ${persona_contacto}</p>
        <p><strong>Cargo:</strong> ${cargo}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Email Adicional:</strong> ${email_adicional || 'N/A'}</p>
        <br>
        <p><strong>Mensaje:</strong></p>
        <p>${mensaje}</p>
      `
    };

    transporter.sendMail(mailOptions, (error, info) => {
      if (error) {
        console.error('Error enviando correo:', error);
        // Retornamos exito parcial porque en DB si se guardó
        return res.status(200).json({ success: true, message: 'Datos guardados, pero hubo un error enviando el correo electrónico.', data: dbResult.rows[0]});
      }
      return res.status(200).json({ success: true, message: 'Registro exitoso y correo enviado.' });
    });

  } catch (error) {
    console.error('Error en el servidor:', error);
    res.status(500).json({ success: false, message: 'Ocurrió un error guardando los datos en la base de datos.' });
  }
});

// Iniciar servidor
app.listen(port, () => {
  console.log(`Servidor iniciado en http://localhost:${port}`);
});
