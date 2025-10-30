import { Metadata } from 'next';
import { Nunito } from 'next/font/google';
import { ThemeModeScript } from 'flowbite-react';
import 'react-perfect-scrollbar/dist/css/styles.css';

import ProviderComponent from '@/components/layouts/provider-component';
import { APP_NAME } from '@/store/ultimoConst';
import '../styles/tailwind.css';

export const metadata: Metadata = {
  title: {
    template: `%s | ${APP_NAME} - PRO Trade`,
    default: `${APP_NAME} - PRO Trade`,
  },
};

const nunito = Nunito({
  weight: ['400', '500', '600', '700', '800'],
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-nunito',
});

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html>
      <head>
        <ThemeModeScript />
      </head>
      <body className={nunito.variable}>
        <ProviderComponent>{children}</ProviderComponent>
      </body>
    </html>
  );
}
