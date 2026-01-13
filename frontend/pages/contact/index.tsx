import emailjs from '@emailjs/browser';

import ContactForm from 'components/contact-form/contact-form.component';
import Layout from 'components/layout/layout.component';
import SEO from 'components/seo';

emailjs.init({
  publicKey: process.env.NEXT_PUBLIC_EMAIL_PUBLIC_KEY,
  blockHeadless: true,
  limitRate: {
    id: 'app',
    throttle: 1000,
  },
});

export default function ContactPage() {
  return (
    <Layout>
      <SEO seoTranslationKey='contact' />
      <ContactForm />
    </Layout>
  );
}
