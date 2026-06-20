import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Link from "next/link";
import { ShoppingBag } from "lucide-react";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "TecnoTools - Herramientas, Gadgets y Recursos de Tecnología",
  description: "Encuentra y compara las mejores herramientas IA, gadgets de productividad y software para creadores y freelancers. Recomendaciones honestas y transparentes.",
  metadataBase: new URL("http://localhost:3000"), // Reemplazar con URL de producción en despliegue
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased scroll-smooth`}
    >
      <body className="min-h-full flex flex-col bg-slate-50 text-slate-900 font-sans">
        {/* HEADER */}
        <header className="bg-white/80 backdrop-blur-md border-b border-slate-200 sticky top-0 z-40">
          <div className="max-w-7xl mx-auto px-4 h-16 sm:h-20 flex items-center justify-between gap-4">
            <Link href="/" className="flex items-center gap-2 group">
              <div className="w-10 h-10 bg-emerald-600 rounded-xl flex items-center justify-center text-white transition-transform group-hover:scale-105">
                <ShoppingBag className="w-5 h-5" />
              </div>
              <span className="text-xl font-extrabold tracking-tight text-slate-900">
                Tecno<span className="text-emerald-600">Tools</span>
              </span>
            </Link>

            <nav className="hidden sm:flex items-center gap-6 text-sm font-medium text-slate-600">
              <Link href="/#directory" className="hover:text-emerald-600 transition-colors">Directorio</Link>
              <Link href="/categorias/herramientas-ia" className="hover:text-emerald-600 transition-colors">Herramientas IA</Link>
              <Link href="/categorias/gadgets-productividad" className="hover:text-emerald-600 transition-colors">Productividad</Link>
              <Link href="/categorias/software-creadores" className="hover:text-emerald-600 transition-colors">Creadores</Link>
            </nav>
          </div>
        </header>

        {/* MAIN CONTENT */}
        <main className="flex-grow flex flex-col">{children}</main>

        {/* FOOTER */}
        <footer className="bg-slate-950 text-slate-400 border-t border-slate-900">
          <div className="max-w-7xl mx-auto px-4 py-12">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
              <div className="space-y-4">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 bg-emerald-600 rounded-lg flex items-center justify-center text-white">
                    <ShoppingBag className="w-4 h-4" />
                  </div>
                  <span className="text-lg font-bold tracking-tight text-white">
                    Tecno<span className="text-emerald-600">Tools</span>
                  </span>
                </div>
                <p className="text-sm leading-relaxed text-slate-400">
                  Herramientas, gadgets, software y recursos para trabajar mejor, crear contenido, estudiar, automatizar y mejorar tu setup tecnológico.
                </p>
              </div>

              <div className="space-y-4">
                <h4 className="text-sm font-semibold text-white uppercase tracking-wider">Enlaces Útiles</h4>
                <ul className="space-y-2 text-sm">
                  <li>
                    <Link href="/#directory" className="hover:text-white transition-colors">Explorar Directorio</Link>
                  </li>
                  <li>
                    <Link href="/categorias/herramientas-ia" className="hover:text-white transition-colors">Herramientas IA</Link>
                  </li>
                  <li>
                    <Link href="/categorias/gadgets-productividad" className="hover:text-white transition-colors">Gadgets de Productividad</Link>
                  </li>
                  <li>
                    <Link href="/categorias/software-creadores" className="hover:text-white transition-colors">Software para Creadores</Link>
                  </li>
                </ul>
              </div>

              <div className="space-y-4">
                <h4 className="text-sm font-semibold text-white uppercase tracking-wider">Divulgación de Afiliados</h4>
                <p className="text-xs leading-relaxed text-slate-500 bg-slate-900/50 p-4 rounded-xl border border-slate-900">
                  Algunos enlaces en este sitio pueden ser de afiliado. Si compras a través de ellos, podemos recibir una comisión sin costo adicional para ti. Recomendamos solo productos y servicios que consideramos de valor real para nuestros usuarios.
                </p>
              </div>
            </div>

            <div className="border-t border-slate-900 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-600">
              <p>&copy; 2026 TecnoTools. Todos los derechos reservados.</p>
              <div className="flex gap-4">
                <a href="#" className="hover:text-slate-400 transition-colors">Política de Privacidad</a>
                <a href="#" className="hover:text-slate-400 transition-colors">Términos de Servicio</a>
              </div>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
