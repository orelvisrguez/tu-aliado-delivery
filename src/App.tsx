import React from "react";
import { Header } from "./components/layout/Header";
import { Footer } from "./components/layout/Footer";
import { Hero } from "./components/sections/Hero";
import { Services } from "./components/sections/Services";
import { Advantages } from "./components/sections/Advantages";
import { Coverage } from "./components/sections/Coverage";
import { Testimonials } from "./components/sections/Testimonials";
import { ContactForm } from "./components/forms/ContactForm";
import { FloatingWhatsApp } from "./components/ui/FloatingWhatsApp";

function App() {
  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900">
      <Header />
      <main>
        <Hero />
        <div id="servicios">
          <Services />
        </div>
        <div id="ventajas">
          <Advantages />
        </div>
        <div id="cobertura">
          <Coverage />
        </div>
        <Testimonials />
        
        {/* Contact Section with Form */}
        <section className="py-20 bg-slate-100" id="contacto">
          <div className="container px-4 md:px-6">
            <div className="grid gap-12 lg:grid-cols-2 items-start">
              <div className="space-y-6">
                <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
                  ¿Listo para mejorar tu logística?
                </h2>
                <p className="text-lg text-slate-600">
                  Déjanos tus datos y nos pondremos en contacto contigo para ofrecerte una solución a medida.
                </p>
                <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
                  <h3 className="font-semibold text-lg mb-2">Horarios de Atención</h3>
                  <p className="text-slate-600">Lunes a Viernes: 8:00 - 20:00 hs</p>
                  <p className="text-slate-600">Sábados: 9:00 - 14:00 hs</p>
                  <p className="text-slate-500 text-sm mt-4">
                    *Servicios de urgencia disponibles 24/7 con reserva previa.
                  </p>
                </div>
              </div>
              <div>
                <ContactForm />
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}

export default App;
