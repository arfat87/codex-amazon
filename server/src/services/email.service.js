import nodemailer from 'nodemailer';

const hasSmtp = () => Boolean(process.env.EMAIL_HOST && process.env.EMAIL_USER && process.env.EMAIL_PASS);

const createTransport = () =>
  nodemailer.createTransport({
    host: process.env.EMAIL_HOST,
    port: Number(process.env.EMAIL_PORT || 587),
    secure: Number(process.env.EMAIL_PORT || 587) === 465,
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS
    }
  });

export const sendEmail = async ({ to, subject, html, text }) => {
  const from = process.env.EMAIL_FROM || 'Amazon Clone <no-reply@amazon-clone.local>';
  if (!hasSmtp()) {
    console.log(`[email:dev] To: ${to} | Subject: ${subject} | ${text || html}`);
    return { accepted: [to], dev: true };
  }
  return createTransport().sendMail({ from, to, subject, html, text });
};

export const sendPasswordResetEmail = (user, resetUrl) =>
  sendEmail({
    to: user.email,
    subject: 'Reset your Amazon Clone password',
    text: `Reset your password: ${resetUrl}`,
    html: `<p>Reset your password using this secure link:</p><p><a href="${resetUrl}">${resetUrl}</a></p>`
  });

export const sendOrderConfirmationEmail = (user, order) =>
  sendEmail({
    to: user.email,
    subject: `Order confirmed: ${order._id}`,
    text: `Your order total is ₹${order.total}.`,
    html: `<p>Your order has been placed.</p><p>Total: ₹${order.total}</p>`
  });
