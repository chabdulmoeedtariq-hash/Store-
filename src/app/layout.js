import './globals.css';

import Header from '../components/Header';

export const metadata = {
  title: 'Urban General Store',
  description: '',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        {/* Render HeaderTop first so it's above the header */}
    
        <Header />
        
        <main>{children}</main>
        
      </body>
    </html>
  );
}
 