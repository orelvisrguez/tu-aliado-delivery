import React from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "../ui/Card";
import { Truck, Package, FileText } from "lucide-react";

const services = [
  {
    title: "Envíos Express",
    description: "Recogida inmediata y entrega en menos de 45 minutos. Ideal para documentos urgentes o pedidos de último momento.",
    icon: Truck,
  },
  {
    title: "Logística E-commerce",
    description: "Entregas mismo día para tus ventas online. Empaquetamos con cuidado y te enviamos foto de confirmación.",
    icon: Package,
  },
  {
    title: "Trámites y Gestiones",
    description: "Hacemos tus mandados: bancos, documentos legales, llaves. Ahorra tiempo valioso para tu negocio.",
    icon: FileText,
  },
];

export const Services = () => {
  return (
    <section className="py-20 bg-white" id="servicios">
      <div className="container px-4 md:px-6">
        <div className="text-center mb-12 space-y-4">
          <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Nuestros Servicios
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Soluciones logísticas adaptadas a tus necesidades
          </p>
        </div>
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => (
            <Card key={index} className="border-slate-100 shadow-md hover:shadow-lg transition-shadow">
              <CardHeader className="space-y-4">
                <div className="w-12 h-12 rounded-lg bg-blue-100 flex items-center justify-center">
                  <service.icon className="w-6 h-6 text-primary" />
                </div>
                <CardTitle className="text-xl">{service.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base text-slate-600">
                  {service.description}
                </CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};
