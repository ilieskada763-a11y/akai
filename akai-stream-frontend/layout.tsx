import React from 'react';
import WebGLCanvas from '../components/WebGLCanvas';
import '../styles/globals.css'; // تأكد من وجود استيراد التايلوند هنا

export const metadata = {
  title: 'AKAI STREAM - Premium Cyberpunk Streaming',
  description: 'Next-Gen Anime Streaming Engine',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="bg-[#050505] text-white overflow-x-hidden">
      <body className="antialiased selection:bg-[#BC13FE]/30">
        <WebGLCanvas />
        <main className="relative z-10 w-full min-h-screen">
          {children}
        </main>
      </body>
    </html>
  );
}