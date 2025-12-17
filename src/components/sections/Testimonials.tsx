import React from "react";
import { Card, CardContent, CardFooter } from "../ui/Card";
import { Star } from "lucide-react";

const testimonials = [
  {
    quote: "Gracias a Tu Aliado Delivery redujimos nuestros costos de envío un 25% y mejoramos la satisfacción de nuestros clientes.",
    author: "Ana R.",
    role: "Dueña, Pastelería Dulce Tentación",
    avatar: "https://trae-api-us.mchost.guru/api/ide/v1/text_to_image?prompt=portrait%20of%20a%20female%20bakery%20owner%20smiling%20professional%20photo%20soft%20lighting&image_size=square",
  },
  {
    quote: "La rapidez es increíble. Mis documentos legales llegan siempre a tiempo. Son un socio estratégico para mi estudio.",
    author: "Carlos M.",
    role: "Abogado",
    avatar: "https://trae-api-us.mchost.guru/api/ide/v1/text_to_image?prompt=portrait%20of%20a%20male%20lawyer%20professional%20suit%20confident%20look&image_size=square",
  },
  {
    quote: "El trato personalizado marca la diferencia. Saber quién lleva mis productos me da mucha tranquilidad.",
    author: "Sofía L.",
    role: "Emprendedora E-commerce",
    avatar: "https://trae-api-us.mchost.guru/api/ide/v1/text_to_image?prompt=portrait%20of%20a%20young%20female%20entrepreneur%20creative%20workspace%20background&image_size=square",
  },
];

export const Testimonials = () => {
  return (
    <section className="py-20 bg-slate-50">
      <div className="container px-4 md:px-6">
        <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl text-center mb-12">
          Lo que dicen nuestros clientes
        </h2>
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="border-none shadow-md">
              <CardContent className="pt-6">
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <blockquote className="text-lg text-slate-700 italic mb-6">
                  "{testimonial.quote}"
                </blockquote>
              </CardContent>
              <CardFooter className="flex items-center gap-4">
                <img
                  src={testimonial.avatar}
                  alt={testimonial.author}
                  className="w-12 h-12 rounded-full object-cover"
                />
                <div>
                  <div className="font-semibold text-slate-900">{testimonial.author}</div>
                  <div className="text-sm text-slate-500">{testimonial.role}</div>
                </div>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};
