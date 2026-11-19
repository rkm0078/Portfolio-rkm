import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Rishabh Mishra — A little curiosity. One continuous thread.",
  description: "Software developer in Baikunthpur, Chhattisgarh, India. Java, Spring Boot, Android, and the thoughtful details in between. Explore projects, a résumé, field notes, and Loop, a little yarn companion.",
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head><script dangerouslySetInnerHTML={{ __html: `(function(){try{var m=localStorage.getItem('margin-theme')||'auto';var h=new Date().getHours();document.documentElement.dataset.theme=(m==='light'||m==='dark')?m:(h>=7&&h<19?'light':'dark');if(matchMedia('(prefers-reduced-motion:reduce)').matches)document.documentElement.dataset.motion='paused'}catch(e){}})()` }} /></head>
      <body>{children}</body>
    </html>
  );
}
