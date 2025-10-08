import nodemailer from 'nodemailer'

// Create transporter
const transporter = nodemailer.createTransporter({
  host: process.env.SMTP_HOST,
  port: parseInt(process.env.SMTP_PORT || '587'),
  secure: process.env.SMTP_PORT === '465', // true for 465, false for other ports
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
  tls: {
    rejectUnauthorized: false,
  },
})

// Verify connection
transporter.verify((error, success) => {
  if (error) {
    console.log('SMTP connection error:', error)
  } else {
    console.log('SMTP server is ready to send emails')
  }
})

export default transporter

// Email templates
export const getPasswordResetEmailTemplate = (name, resetLink) => {
  return {
    html: `
      <div style="max-width: 600px; margin: 0 auto; font-family: 'Arial', sans-serif; background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); padding: 40px 20px;">
        <div style="background: white; border-radius: 15px; padding: 40px; box-shadow: 0 10px 30px rgba(0,0,0,0.1);">
          <div style="text-align: center; margin-bottom: 30px;">
            <h1 style="color: #1e3a8a; font-size: 28px; margin: 0;">🖼️ Felix Life Gallery</h1>
          </div>
          
          <h2 style="color: #333; font-size: 24px; margin-bottom: 20px;">Password Reset Request</h2>
          
          <p style="color: #666; font-size: 16px; line-height: 1.6; margin-bottom: 20px;">
            Hello ${name},
          </p>
          
          <p style="color: #666; font-size: 16px; line-height: 1.6; margin-bottom: 30px;">
            We received a request to reset your password for your Felix Life Gallery account. 
            Click the button below to create a new password:
          </p>
          
          <div style="text-align: center; margin: 40px 0;">
            <a href="${resetLink}" style="background: linear-gradient(135deg, #3b82f6, #1d4ed8); color: white; text-decoration: none; padding: 15px 30px; border-radius: 8px; font-weight: bold; display: inline-block; box-shadow: 0 4px 15px rgba(59, 130, 246, 0.3);">
              Reset My Password
            </a>
          </div>
          
          <p style="color: #666; font-size: 14px; line-height: 1.6; margin-bottom: 20px;">
            This link will expire in 1 hour for security reasons.
          </p>
          
          <p style="color: #666; font-size: 14px; line-height: 1.6;">
            If you didn't request this password reset, please ignore this email. Your account remains secure.
          </p>
          
          <div style="border-top: 1px solid #eee; margin-top: 40px; padding-top: 20px; text-align: center;">
            <p style="color: #999; font-size: 12px; margin: 0;">
              © 2024 Felix Life Gallery. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    `,
    text: `
      Felix Life Gallery - Password Reset Request
      
      Hello ${name},
      
      We received a request to reset your password for your Felix Life Gallery account.
      Please click the following link to reset your password:
      
      ${resetLink}
      
      This link will expire in 1 hour for security reasons.
      
      If you didn't request this password reset, please ignore this email.
      
      © 2024 Felix Life Gallery
    `,
  }
}