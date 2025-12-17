import React from "react";
import { MessageCircle, Phone, Mail, Instagram, Facebook } from "lucide-react";

export const Footer = () => {
  return (
    <footer className="bg-slate-900 text-slate-300 py-12">
      <div className="container px-4 md:px-6">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-4">
            <h3 className="text-xl font-bold text-white">Tu Aliado Delivery</h3>
            <p className="text-sm leading-relaxed">
              Servicio de mensajería rápido, confiable y sin comisiones abusivas. 
              Tu socio logístico en Buenos Aires.
            </p>
          </div>
          
          <div className="space-y-4">
            <h4 className="font-semibold text-white">Contacto</h4>
            <ul className="space-y-2 text-sm">
              <li className="flex items-center gap-2">
                <MessageCircle className="w-4 h-4 text-secondary" />
                <a href="https://wa.me/5491140602570" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">WhatsApp: +54 9 11 4060-2570</a>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-secondary" />
                <a href="tel:+5491140602570" className="hover:text-white transition-colors">Tel: +54 9 11 4060-2570</a>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-secondary" />
                <a href="mailto:orelvis.rguez@gmail.com" className="hover:text-white transition-colors">orelvis.rguez@gmail.com</a>
              </li>
            </ul>
          </div>

          <div className="space-y-4">
            <h4 className="font-semibold text-white">Síguenos</h4>
            <div className="flex gap-4">
              <a href="#" className="p-2 bg-slate-800 rounded-full hover:bg-secondary hover:text-white transition-colors" aria-label="Instagram">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="p-2 bg-slate-800 rounded-full hover:bg-secondary hover:text-white transition-colors" aria-label="Facebook">
                <Facebook className="w-5 h-5" />
              </a>
            </div>
            <p className="text-xs text-slate-500">
              ¡Mira nuestros casos de éxito en Instagram!
            </p>
          </div>

          <div className="space-y-4">
            <h4 className="font-semibold text-white">Legal</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-white transition-colors">Política de Privacidad</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Términos y Condiciones</a></li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-slate-800 mt-12 pt-8 text-center">
          <p className="text-sm text-slate-500">
            &copy; {new Date().getFullYear()} Tu Aliado Delivery. Todos los derechos reservados.
          </p>
          <p className="text-base font-medium text-white mt-2">
            "Tu éxito es nuestra entrega. Literalmente."
          </p>
        </div>
      </div>
    </footer>
  );
};
