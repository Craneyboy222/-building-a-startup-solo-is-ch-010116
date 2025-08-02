import nodemailer from 'nodemailer';
import { EmailError } from '../errors/EmailError';
import { Logger } from '../utils/Logger';

export class EmailService {
  private transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT),
    secure: process.env.SMTP_SECURE === 'true',
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
  });

  async sendEmail(to: string, subject: string, text: string) {
    try {
      await this.transporter.sendMail({ from: process.env.EMAIL_FROM, to, subject, text });
    } catch (error) {
      Logger.error('Email sending error:', error);
      throw new EmailError('Failed to send email');
    }
  }
}