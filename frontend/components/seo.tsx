import Head from "next/head";
import { generateNextSeo } from "next-seo/pages";
import { useTranslations } from 'hooks/use-translations';

interface ISEO {
  seoTranslationKey: string;
  noindex?: boolean;
  nofollow?: boolean;
}

function SEO({ seoTranslationKey, noindex = false, nofollow = false }: ISEO) {
  const { getTranslations } = useTranslations();

  return (
    <Head>
        {generateNextSeo({
          title: `Andrew Baldwin | ${getTranslations(`seo.title.${seoTranslationKey}`)}`,
          description: getTranslations(`seo.description.${seoTranslationKey}`),
          noindex: noindex,
          nofollow: nofollow,
  
        })}
      </Head>
  );
}

export default SEO;
