// /app/layout.js
import ClientProvider from './component/ClientProvider/page';
import Footer from "./component/Footer/Footer";
import Navbar from "./component/Navbar/page";
import "./globals.scss";

export const metadata = {
  title: "Education Platform",
  description: "Education Platform",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body >
      <ClientProvider>
          <Navbar />
          {children}
          <Footer />
          </ClientProvider>
      </body>
    </html>
  );
}
