import emailjs from '@emailjs/browser';

export default function sendEmail(formElement: HTMLFormElement) {
  return emailjs.sendForm(
    process.env.NEXT_PUBLIC_EMAIL_SERVICE_ID,
    process.env.NEXT_PUBLIC_EMAIL_TEMPLATE_ID,
    formElement,
  );
}
