import React from "react";
import { MapPin } from "lucide-react";

export const Coverage = () => {
  return (
    <section className="py-20 bg-white">
      <div className="container px-4 md:px-6">
        <div className="text-center mb-12 space-y-4">
          <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Área de Cobertura
          </h2>
          <p className="text-lg text-slate-600">
            Actualmente operamos en: <span className="font-bold text-primary">AMBA / CABA</span>
          </p>
        </div>
        <div className="relative w-full h-[400px] bg-slate-100 rounded-2xl overflow-hidden shadow-inner flex items-center justify-center">
            {/* Placeholder for map - In a real app, integrate Google Maps API here */}
            <div className="absolute inset-0 opacity-20 bg-[url('https://trae-api-us.mchost.guru/api/ide/v1/text_to_image?prompt=map%20of%20buenos%20aires%20city%20vector%20style%20minimalist%20blue%20tones&image_size=landscape_16_9')] bg-cover bg-center"></div>
            <div className="relative z-10 text-center space-y-4 p-6 bg-white/80 backdrop-blur-sm rounded-xl shadow-lg">
                <MapPin className="w-12 h-12 text-secondary mx-auto animate-bounce" />
                <h3 className="text-2xl font-bold text-slate-800">Buenos Aires</h3>
                <p className="text-slate-600">Ciudad Autónoma y Gran Buenos Aires</p>
                <p className="text-sm text-slate-500 italic">¿No ves tu área? Consúltanos por expansiones</p>
            </div>
        </div>
      </div>
    </section>
  );
};
