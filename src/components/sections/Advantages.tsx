import React from "react";
import { CheckCircle2 } from "lucide-react";

const advantages = [
  "Tarifas fijas sin sorpresas de último minuto",
  "Atención directa con tu mensajero asignado",
  "Rastreo en tiempo real por WhatsApp/Google Maps",
  "Empaques especiales para alimentos/frágiles",
  "Soporte humano las 24/7",
];

export const Advantages = () => {
  return (
    <section className="py-20 bg-slate-50">
      <div className="container px-4 md:px-6">
        <div className="grid gap-12 lg:grid-cols-2 items-center">
          <div className="space-y-8">
            <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              ¿Por qué elegirnos frente a las apps?
            </h2>
            <ul className="space-y-4">
              {advantages.map((advantage, index) => (
                <li key={index} className="flex items-start gap-3">
                  <CheckCircle2 className="w-6 h-6 text-secondary flex-shrink-0 mt-0.5" />
                  <span className="text-lg text-slate-700">{advantage}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="relative rounded-2xl overflow-hidden shadow-xl">
            <img
              alt="Comparativa de servicio"
              className="object-cover w-full h-full aspect-video"
              src="https://trae-api-us.mchost.guru/api/ide/v1/text_to_image?prompt=happy%20business%20owner%20checking%20delivery%20status%20on%20phone%20satisfied%20expression%20modern%20office%20bright%20lighting&image_size=landscape_16_9"
            />
          </div>
        </div>
      </div>
    </section>
  );
};
