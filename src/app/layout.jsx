import './globals.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import WhatsAppButton from '@/components/WhatsAppButton';

export const metadata = {
  title: 'SARL AT COMPANY — BTP, Génie Civil, Fourniture & Transport',
  description:
    'SARL AT COMPANY est votre partenaire de confiance en BTP, génie civil, fourniture de matériel et transport. Plus de 18 ans d\'expertise au service de vos projets.',
  keywords: 'BTP, génie civil, construction, transport, fourniture matériel, travaux publics, Algérie',
};

export default function RootLayout({ children }) {
  return (
    <html lang="fr">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Lexend:wght@300;400;500;600;700;800;900&family=Source+Sans+3:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-body antialiased">
        <Header />
        <main>{children}</main>
        <Footer />
        <WhatsAppButton />
      </body>
    </html>
  );
}
