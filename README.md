# AREC - Soluciones Tecnológicas

Sitio web corporativo para AREC, empresa de tecnología especializada en desarrollos a la medida y aplicaciones propias.

## 🚀 Características

- **Next.js 14** con App Router
- **TypeScript** para mayor seguridad de tipos
- **Tailwind CSS** con paleta de colores personalizada en tonos rojos
- **Diseño responsivo** optimizado para todos los dispositivos
- **API de contacto** con envío de correos electrónicos
- **Componentes modulares** y reutilizables

## 🎨 Diseño

El sitio utiliza una paleta de colores basada en tonos rojos que representa la identidad de marca de AREC:

- **arec-red-50** a **arec-red-900**: Gama completa de rojos
- **Diseño moderno** con gradientes y sombras
- **Tipografía Inter** para una lectura óptima

## 📋 Secciones

1. **Hero** - Presentación principal con llamadas a la acción
2. **Información** - Sobre AREC, misión y valores
3. **Productos** - Servicios ofrecidos (desarrollos a medida, apps web/móvil, consultoría)
4. **Contacto** - Formulario funcional con envío de correos

## 🛠️ Instalación

1. **Instalar dependencias:**
   ```bash
   npm install
   ```

2. **Configurar variables de entorno:**
   ```bash
   cp .env.local.example .env.local
   ```
   
   Edita `.env.local` con tu configuración de correo:
   - Para Gmail: Habilita verificación en 2 pasos y genera una contraseña de aplicación
   - Para otros proveedores: Configura según su documentación

3. **Ejecutar en desarrollo:**
   ```bash
   npm run dev
   ```

4. **Abrir en el navegador:**
   ```
   http://localhost:3000
   ```

## 📧 Configuración de Correo

### Gmail
1. Habilita la verificación en 2 pasos en tu cuenta de Google
2. Ve a "Contraseñas de aplicaciones" en tu cuenta de Google
3. Genera una nueva contraseña de aplicación
4. Usa esa contraseña en `SMTP_PASS`

### Otros Proveedores
- **SendGrid**: Usa tu API key como contraseña
- **Mailgun**: Configura según su documentación
- **Outlook/Hotmail**: Usa smtp-mail.outlook.com

## 🏗️ Estructura del Proyecto

```
arec/
├── app/
│   ├── api/contact/          # API para envío de correos
│   ├── globals.css           # Estilos globales
│   ├── layout.tsx            # Layout principal
│   └── page.tsx              # Página principal
├── components/
│   ├── Header.tsx            # Navegación
│   ├── Hero.tsx              # Sección hero
│   ├── About.tsx             # Información de la empresa
│   ├── Services.tsx          # Productos y servicios
│   ├── Contact.tsx           # Formulario de contacto
│   └── Footer.tsx            # Pie de página
├── .env.local.example        # Variables de entorno ejemplo
└── README.md                 # Este archivo
```

## 🚀 Despliegue

### Vercel (Recomendado)
1. Conecta tu repositorio a Vercel
2. Configura las variables de entorno en el dashboard
3. Despliega automáticamente

### Otros Proveedores
- **Netlify**: Compatible con Next.js
- **Railway**: Soporte completo para Next.js
- **DigitalOcean App Platform**: Despliegue directo desde Git

## 🔧 Personalización

### Colores
Edita `tailwind.config.js` para cambiar la paleta de colores:

```javascript
colors: {
  'arec-red': {
    // Personaliza los tonos aquí
  }
}
```

### Contenido
- Edita los componentes en `/components` para cambiar textos e información
- Modifica `app/layout.tsx` para cambiar metadatos SEO
- Actualiza la información de contacto en `Contact.tsx`

## 📱 Responsive Design

El sitio está optimizado para:
- **Desktop** (1024px+)
- **Tablet** (768px - 1023px)
- **Mobile** (320px - 767px)

## 🔒 Seguridad

- Validación de formularios en cliente y servidor
- Sanitización de datos de entrada
- Variables de entorno para credenciales sensibles
- Headers de seguridad configurados

## 📈 SEO

- Metadatos optimizados
- Estructura semántica HTML5
- URLs amigables
- Imágenes con alt text
- Schema markup ready

## 🤝 Contribuir

1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

## 📄 Licencia

Este proyecto está bajo la Licencia MIT - ver el archivo [LICENSE](LICENSE) para detalles.

## 📞 Soporte

Para soporte técnico o consultas sobre el proyecto:
- Email: contacto@arec.com
- Website: [arec.com](https://arec.com)

---

Desarrollado con ❤️ por el equipo de AREC