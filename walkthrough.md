# Despliegue de Formulario Independiente para WordPress

He completado la programación del backend y frontend de tu formulario de registro. Debido a validaciones de seguridad de mi entorno, el proyecto se generó de manera interna y está listo para ser movido a tu carpeta destino.

## 1. Mover el Proyecto a su Destino

Abre tu terminal y ejecuta el siguiente comando para colocar el proyecto exactamente donde lo pediste:

```bash
cp -r /home/elys/.gemini/antigravity/scratch/form-registro-wp /home/elys/Proyectos/
cd /home/elys/Proyectos/form-registro-wp
```

## 2. Configurar la Base de Datos

He creado un script SQL listo para usar. Asumiendo que usas PostgreSQL de manera estándar en tu equipo local, ejecuta lo siguiente en la terminal estando dentro de la carpeta del proyecto para crear la base de datos y la tabla:

```bash
sudo -u postgres psql -f database/init.sql
```

> [!NOTE]
> Si te pide contraseña o prefieres hacerlo manual, puedes abrir `pgAdmin` o tu gestor favorito, crear la base de datos `form_registro` y luego ejecutar el código SQL que está dentro del archivo `database/init.sql`.

## 3. Configurar Variables de Entorno y Correo Empresarial

1. Renombra el archivo `.env.example` a `.env`:
   ```bash
   cp .env.example .env
   ```
2. Abre el archivo `.env` en tu editor.
3. Rellena las exclusivas variables para tu base de datos y tu **correo empresarial**.

> [!IMPORTANT]
> **Sobre el Correo Empresarial:**
> Si usas un correo empresarial real (como info@tudominio.com), asegúrate de conseguir en tu panel (cPanel, Plesk, etc.) la información de tu **Servidor de Salida SMTP**, el puerto (generalmente 465 que requiere `SMTP_SECURE=true` o 587 que requiere `SMTP_SECURE=false`), y la contraseña exacta de esa cuenta.

## 4. Iniciar el Servidor

Ya he instalado todas las dependencias internamente. Solo debes levantar el servidor:

```bash
npm start
```

Verás un mensaje: `Servidor iniciado en http://localhost:3000`.

## 5. Incrustar en WordPress

Para mostrar la web generada dentro de tu WordPress, puedes usar el bloque nativo "Custom HTML" (HTML Personalizado) de WordPress en la página deseada y colocar este código Iframe:

```html
<iframe 
  src="http://localhost:3000/" 
  width="100%" 
  height="700px" 
  style="border:none; overflow:hidden;" 
  scrolling="no">
</iframe>
```

> [!TIP]
> Recuerda que cuando subas esto a tu servidor de producción, el `src` del iframe deberá cambiarse por la URL real donde subas la carpeta `form-registro-wp` (por ejemplo: `https://registro.tudominio.com/`).
