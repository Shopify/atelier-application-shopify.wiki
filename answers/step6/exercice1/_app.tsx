/* global API_KEY */
import React from 'react';
import Head from 'next/head';
import Cookies from 'js-cookie';
import {AppProvider} from '@shopify/polaris';
import {Provider} from '@shopify/app-bridge-react';

import '@shopify/polaris/styles.css';
import translations from '@shopify/polaris/locales/fr.json';

function App({Component, pageProps}) {
  const config = {
    apiKey: API_KEY,
    forceRedirect: true,
    shopOrigin: Cookies.get('shopOrigin'),
  };
  return (
    <>
      <Head>
        <title>Example d'application</title>
        <meta charSet="utf-8" />
      </Head>
      <Provider config={config}>
        <AppProvider i18n={translations}>
          <Component {...pageProps} />
        </AppProvider>
      </Provider>
    </>
  );
}

export default App;