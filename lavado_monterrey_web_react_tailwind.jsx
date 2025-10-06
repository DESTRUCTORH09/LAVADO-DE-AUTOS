import React from "react";

// Versión más profesional y vistosa con galería interactiva y diseño elegante

export default function LavadoMonterrey() {
  return (
    <div className="min-h-screen font-sans text-gray-800 bg-white">
      {/* NAV */}
      <header className="sticky top-0 bg-white/90 backdrop-blur-md shadow z-40 border-b">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <h1 className="text-xl font-bold tracking-wide uppercase">Lavado Monterrey</h1>
          <nav>
            <ul className="flex gap-8 text-sm font-medium">
              <li><a href="#servicios" className="hover:text-blue-600 transition">Servicios</a></li>
              <li><a href="#precios" className="hover:text-blue-600 transition">Precios</a></li>
              <li><a href="#galeria" className="hover:text-blue-600 transition">Galería</a></li>
              <li><a href="#contacto" className="hover:text-blue-600 transition">Contacto</a></li>
            </ul>
          </nav>
        </div>
      </header>

      {/* HERO */}
      <section className="relative">
        <div className="h-[70vh] bg-cover bg-center" style={{backgroundImage: `url('https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1600&q=80')`}}>
          <div className="h-full w-full bg-gradient-to-r from-black/70 to-black/30 flex items-center justify-center">
            <div className="text-center px-6">
              <h2 className="text-4xl md:text-5xl font-extrabold text-white drop-shadow-lg">Haz brillar tu auto como nuevo</h2>
              <p className="mt-4 text-lg text-gray-200">Lavado profesional en Monterrey, con atención de primera</p>
              <a href="#contacto" className="mt-6 inline-block bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold shadow-lg transition">Agenda tu lavado</a>
            </div>
          </div>
        </div>
      </section>

      {/* SERVICIOS */}
      <section id="servicios" className="max-w-6xl mx-auto px-6 py-20">
        <h3 className="text-3xl font-bold mb-10 text-center">Nuestros Servicios</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          <article className="p-8 border rounded-xl shadow hover:shadow-xl transition bg-white">
            <h4 className="font-semibold text-xl mb-2">Lavado Exterior</h4>
            <p className="text-gray-600">Lavado a mano, secado con microfibra y limpieza de cristales. Ideal para mantener la presentación de tu vehículo.</p>
            <p className="mt-4 font-bold text-blue-600 text-lg">$150 MXN</p>
          </article>
          <article className="p-8 border rounded-xl shadow hover:shadow-xl transition bg-white">
            <h4 className="font-semibold text-xl mb-2">Lavado Completo</h4>
            <p className="text-gray-600">Incluye lavado exterior, aspirado interior, limpieza de tapicería y detallado ligero.</p>
            <p className="mt-4 font-bold text-blue-600 text-lg">$300 MXN</p>
          </article>
        </div>
      </section>

      {/* PRECIOS */}
      <section id="precios" className="bg-gradient-to-r from-blue-50 to-white py-20">
        <div className="max-w-6xl mx-auto px-6">
          <h3 className="text-3xl font-bold mb-10 text-center">Paquetes y Precios</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            <div className="p-8 border-2 border-blue-600 rounded-xl shadow bg-white text-center hover:scale-105 transition">
              <h4 className="text-xl font-semibold">Básico</h4>
              <p className="mt-3 text-gray-600">Lavado exterior completo</p>
              <p className="mt-6 text-4xl font-extrabold text-blue-600">$150</p>
            </div>
            <div className="p-8 border-2 border-blue-600 rounded-xl shadow bg-white text-center hover:scale-105 transition">
              <h4 className="text-xl font-semibold">Completo</h4>
              <p className="mt-3 text-gray-600">Exterior + Interior + Aspirado</p>
              <p className="mt-6 text-4xl font-extrabold text-blue-600">$300</p>
            </div>
          </div>
        </div>
      </section>

      {/* GALERIA */}
      <section id="galeria" className="max-w-7xl mx-auto px-6 py-20">
        <h3 className="text-3xl font-bold mb-10 text-center">Galería de Resultados</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {["photo-1549924231-f129b911e442","photo-1533473359331-0135ef1b58bf","photo-1503736334956-4c8f8e92946d","photo-1502877338535-766e1452684a","photo-1570129477492-45c003edd2be","photo-1504215680853-026ed2a45def"].map((id, i) => (
            <div key={i} className="overflow-hidden rounded-xl shadow-lg hover:shadow-2xl transition transform hover:scale-105">
              <img src={`https://images.unsplash.com/${id}?auto=format&fit=crop&w=800&q=80`} alt="Auto lavado" className="w-full h-56 object-cover" />
            </div>
          ))}
        </div>
      </section>

      {/* CONTACTO */}
      <section id="contacto" className="bg-gray-50 py-20">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h3 className="text-3xl font-bold mb-6">Contacto</h3>
          <p className="text-gray-700">📍 Av. Revolución 123, Monterrey, N.L.</p>
          <p className="text-gray-700 mt-2">📞 Tel: <a href="tel:+528129300953" className="underline text-blue-600">(81) 2930 0953</a></p>
          <p className="text-gray-700 mt-2">⏰ Horario: <span className="font-semibold">Sábado y Domingo 7:00 - 19:00</span></p>
          <a href="tel:+528129300953" className="mt-6 inline-block bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold shadow-lg transition">Llamar Ahora</a>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-gray-900 text-gray-300 py-6 text-center text-sm">
        © {new Date().getFullYear()} Lavado Monterrey · Todos los derechos reservados
      </footer>
    </div>
  );
}
