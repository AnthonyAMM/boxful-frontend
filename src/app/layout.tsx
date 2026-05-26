import type {
  Metadata
} from 'next';

import './globals.css';

import {
  ConfigProvider
} from 'antd';

export const metadata: Metadata = {

  title: 'BOXFUL',

  description: 'Sistema de órdenes'

};

export default function RootLayout({

  children,

}: Readonly<{

  children: React.ReactNode;

}>) {

  return (

    <html lang='es'>

      <body>

        <ConfigProvider>

          {children}

        </ConfigProvider>

      </body>

    </html>

  );

}