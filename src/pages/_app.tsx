import store, { persistor } from "@/store";
import "@/styles/globals.css";
import type { AppProps } from "next/app";
import Head from "next/head";
import { Provider } from "react-redux";
import { PersistGate } from "redux-persist/integration/react";

export default function App({ Component, pageProps }: AppProps) {
  return (
    <Provider store={store}>
      <Head>
        <title>Swift Bus</title>
        <meta name="description" content="Book your ride from home" />
      </Head>
      <Component {...pageProps} />
      <PersistGate loading={null} persistor={persistor}></PersistGate>
    </Provider>
  );
}
