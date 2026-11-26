import './starter-ui.css';
import './globals.css';
import { initialThemeScript } from '../lib/initial-theme.js';

export const metadata = {
  title: 'Rishabh Mishra — Software Developer',
  description: 'Java backends, Android apps, and applied AI projects by Rishabh Mishra. Explore selected work, field notes, and his résumé.',
  icons: { icon: '/favicon.svg' },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head><script dangerouslySetInnerHTML={{ __html: initialThemeScript }} /></head>
      <body>{children}</body>
    </html>
  );
}
