/** @type {import('next').NextConfig} */
import path from 'path';

module.exports = {
  reactStrictMode: true,
  i18n: {
    locales: ['en', 'fr'],
    defaultLocale: 'en',
  },
  turbopack: {
    root: path.join(__dirname),
  },
};
