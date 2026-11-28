/**
 * Layout Component — Wraps all pages with Header + Footer
 */
import Header from "./Header";
import Footer from "./Footer";
import WhatsAppFloat from "./WhatsAppFloat";

interface LayoutProps {
  children: React.ReactNode;
}

export default function Layout({ children }: LayoutProps) {
  return (
    <div className="public-site min-h-screen flex flex-col bg-white">
      <a className="skip-link" href="#contenido-principal">Saltar al contenido</a>
      <Header />
      <main id="contenido-principal" className="public-main flex-1">{children}</main>
      <Footer />
      <WhatsAppFloat />
    </div>
  );
}
