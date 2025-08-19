# 📧 Configuración de Correo para AREC

## 🚀 Opción 1: Gmail (Más fácil para empezar)

### Pasos:
1. **Habilitar verificación en 2 pasos:**
   - Ve a tu cuenta de Google → Seguridad
   - Activa la "Verificación en 2 pasos"

2. **Generar contraseña de aplicación:**
   - En Seguridad → Contraseñas de aplicaciones
   - Selecciona "Correo" y "Otro (nombre personalizado)"
   - Escribe "AREC Website"
   - Copia la contraseña generada (16 caracteres)

3. **Configurar .env.local:**
   ```env
   SMTP_HOST=smtp.gmail.com
   SMTP_PORT=587
   SMTP_USER=tu-email@gmail.com
   SMTP_PASS=la-contraseña-de-16-caracteres
   SMTP_FROM=contacto@arec.com
   CONTACT_EMAIL=tu-email@gmail.com
   ```

---

## 🏢 Opción 2: SendGrid (Recomendado para producción)

### Pasos:
1. **Crear cuenta en SendGrid:**
   - Ve a https://sendgrid.com
   - Regístrate (tienen plan gratuito: 100 correos/día)

2. **Generar API Key:**
   - Settings → API Keys → Create API Key
   - Selecciona "Full Access" o "Restricted Access" con permisos de Mail Send
   - Copia la API Key

3. **Configurar .env.local:**
   ```env
   SMTP_HOST=smtp.sendgrid.net
   SMTP_PORT=587
   SMTP_USER=apikey
   SMTP_PASS=tu-sendgrid-api-key
   SMTP_FROM=contacto@arec.com
   CONTACT_EMAIL=contacto@arec.com
   ```

---

## 📧 Opción 3: Outlook/Hotmail

### Pasos:
1. **Configurar .env.local:**
   ```env
   SMTP_HOST=smtp-mail.outlook.com
   SMTP_PORT=587
   SMTP_USER=tu-email@outlook.com
   SMTP_PASS=tu-contraseña
   SMTP_FROM=contacto@arec.com
   CONTACT_EMAIL=tu-email@outlook.com
   ```

---

## 🧪 Probar la configuración

1. **Reinicia el servidor de desarrollo:**
   ```bash
   npm run dev
   ```

2. **Ve al formulario de contacto:**
   - http://localhost:3000/#contacto

3. **Envía un mensaje de prueba:**
   - Llena todos los campos
   - Haz clic en "Enviar Mensaje"
   - Deberías ver "¡Mensaje enviado exitosamente!"

4. **Revisa tu correo:**
   - Deberías recibir el mensaje con el formato de AREC

---

## 🔧 Solución de problemas

### Error: "Invalid login"
- **Gmail:** Verifica que tengas la verificación en 2 pasos activada y uses la contraseña de aplicación
- **Outlook:** Verifica usuario y contraseña
- **SendGrid:** Verifica que la API Key tenga permisos de Mail Send

### Error: "Connection timeout"
- Verifica el SMTP_HOST y SMTP_PORT
- Algunos ISPs bloquean el puerto 587, prueba con 465 y `secure: true`

### No llegan los correos
- Revisa la carpeta de spam
- Verifica que CONTACT_EMAIL esté bien configurado
- Para SendGrid, verifica que el dominio esté autenticado

---

## 🚀 Para producción

1. **Usa SendGrid o un servicio profesional**
2. **Configura un dominio propio** (ej: contacto@arec.com)
3. **Añade las variables de entorno en tu plataforma de hosting:**
   - Vercel: Settings → Environment Variables
   - Netlify: Site settings → Environment variables
   - Railway: Variables tab

---

## 📝 Notas importantes

- **Nunca subas .env.local a Git** (ya está en .gitignore)
- **Para producción, usa variables de entorno del hosting**
- **Gmail tiene límite de 500 correos/día**
- **SendGrid gratuito: 100 correos/día**