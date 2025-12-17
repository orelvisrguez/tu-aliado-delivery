import React from "react";
import { Button } from "../ui/Button";
import { MessageCircle } from "lucide-react";

export const Hero = () => {
  const handleWhatsAppClick = () => {
    window.open("https://wa.me/5491140602570", "_blank");
  };

  return (
    <section className="relative overflow-hidden bg-slate-50 py-20 lg:py-32">
      <div className="container px-4 md:px-6">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-8 items-center">
          <div className="flex flex-col justify-center space-y-8">
            <div className="space-y-4">
              <h1 className="text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl xl:text-6xl">
                Envíos rápidos sin comisiones abusivas <br className="hidden lg:block" />
                <span className="text-primary">Tu mensajero de confianza</span>
              </h1>
              <p className="max-w-[600px] text-lg text-slate-600 md:text-xl leading-relaxed">
                Servicio personalizado para restaurantes, e-commerce y oficinas. 
                Ahorra hasta un <span className="font-bold text-secondary">30%</span> vs apps de delivery.
              </p>
            </div>
            <div className="flex flex-col gap-2 min-[400px]:flex-row">
              <Button 
                size="lg" 
                variant="secondary" 
                className="gap-2 text-white font-bold"
                onClick={handleWhatsAppClick}
              >
                <MessageCircle className="h-5 w-5" />
                Pedir Cotización por WhatsApp
              </Button>
            </div>
          </div>
          <div className="flex items-center justify-center">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <img
                alt="Mensajero profesional entregando paquete"
                className="object-cover w-full h-full aspect-[4/3]"
                src="https://trae-api-us.mchost.guru/api/ide/v1/text_to_image?prompt=professional%20delivery%20courier%20with%20uniform%20holding%20a%20package%20next%20to%20a%20delivery%20scooter%20urban%20setting%20blue%20and%20orange%20colors%20photorealistic&image_size=landscape_4_3"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
