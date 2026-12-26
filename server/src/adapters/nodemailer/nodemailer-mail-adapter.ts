import { MailAdapter, SendMailData } from './../mail-adapter';
import nodemailer from 'nodemailer'

const createTransport = () => nodemailer.createTransport({
  host: "smtp.mailtrap.io",
  port: 2525,
  auth: {
    user: process.env.MAIL_USER,
    pass: process.env.MAIL_PASS
  }
});

export class NodemailerMailAdapter implements MailAdapter {

  async sendMail({ subject, body }: SendMailData) {
    await createTransport().sendMail({
      from: 'Equipe Feedget <emaildoapp@feedget.com>',
      to: 'Maxwell Alves <emaildocliente@gmail.com>',
      subject,
      html: body
    })

  };
}