/* global API_KEY */
import React from 'react';
import Head from 'next/head';
import {AppProvider} from '@shopify/polaris';

import '@shopify/polaris/styles.css';
import translations from '@shopify/polaris/locales/fr.json';

function App({Component, pageProps}) {
  return (
    <>
      <Head>
        <title>Example d'application</title>
        <meta charSet="utf-8" />
      </Head>
      <AppProvider i18n={translations}>
        <Component {...pageProps} />
      </AppProvider>
    </>
  );
}

export default App;
