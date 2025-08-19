import { NextRequest, NextResponse } from 'next/server'
import nodemailer from 'nodemailer'

export async function POST(request: NextRequest) {
  try {
    const { name, email, company, message } = await request.json()

    // Validar campos requeridos
    if (!name || !email || !message) {
      return NextResponse.json(
        { error: 'Faltan campos requeridos' },
        { status: 400 }
      )
    }

    // Configurar el transportador de correo
    // Nota: Necesitarás configurar las variables de entorno para tu proveedor de correo
    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST || 'smtp.gmail.com',
      port: parseInt(process.env.SMTP_PORT || '587'),
      secure: false,
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    })

    // Configurar el correo
    const mailOptions = {
      from: process.env.SMTP_FROM || 'contacto@arec.com',
      to: process.env.CONTACT_EMAIL || 'contacto@arec.com',
      subject: `Nuevo mensaje de contacto de ${name}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <div style="background-color: #dc2626; color: white; padding: 20px; text-align: center;">
            <h1>AREC - Nuevo Mensaje de Contacto</h1>
          </div>
          
          <div style="padding: 20px; background-color: #f9f9f9;">
            <h2 style="color: #dc2626;">Información del Contacto</h2>
            
            <div style="background-color: white; padding: 15px; margin: 10px 0; border-left: 4px solid #dc2626;">
              <strong>Nombre:</strong> ${name}
            </div>
            
            <div style="background-color: white; padding: 15px; margin: 10px 0; border-left: 4px solid #dc2626;">
              <strong>Email:</strong> ${email}
            </div>
            
            ${company ? `
            <div style="background-color: white; padding: 15px; margin: 10px 0; border-left: 4px solid #dc2626;">
              <strong>Empresa:</strong> ${company}
            </div>
            ` : ''}
            
            <div style="background-color: white; padding: 15px; margin: 10px 0; border-left: 4px solid #dc2626;">
              <strong>Mensaje:</strong><br>
              ${message.replace(/\n/g, '<br>')}
            </div>
          </div>
          
          <div style="background-color: #dc2626; color: white; padding: 10px; text-align: center; font-size: 12px;">
            Este mensaje fue enviado desde el formulario de contacto de AREC
          </div>
        </div>
      `,
    }

    // Enviar el correo
    await transporter.sendMail(mailOptions)

    return NextResponse.json(
      { message: 'Correo enviado exitosamente' },
      { status: 200 }
    )
  } catch (error) {
    console.error('Error enviando correo:', error)
    return NextResponse.json(
      { error: 'Error interno del servidor' },
      { status: 500 }
    )
  }
}