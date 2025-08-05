import 'bootstrap/dist/css/bootstrap.min.css';
import GlobalLayoutWrapper from '../components/GlobalLayoutWrapper';

export const metadata = {
  title: 'Kulfiwala',
  description: 'Best kulfi e-commerce store',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <GlobalLayoutWrapper>{children}</GlobalLayoutWrapper>
      </body>
    </html>
  );
}
