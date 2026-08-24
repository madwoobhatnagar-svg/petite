import type { Metadata } from 'next';
import Link from 'next/link';
import './globals.css';

export const metadata: Metadata = {
  title: 'Petite - Private Shopping Boutique',
  description: 'Your favorite e-commerce platform',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <nav className="bg-gray-800 text-white p-4">
          <div className="container mx-auto flex justify-between items-center">
            <Link href="/" className="text-2xl font-bold">
              Petite
            </Link>
            <div className="flex gap-4">
              <Link href="/" className="hover:text-gray-300">
                Home
              </Link>
              <Link href="/cart" className="hover:text-gray-300">
                Cart
              </Link>
              <Link href="/reviews" className="hover:text-gray-300">
                Reviews
              </Link>
            </div>
          </div>
        </nav>
        <main className="container mx-auto p-4">
          {children}
        </main>
      </body>
    </html>
  );
}
