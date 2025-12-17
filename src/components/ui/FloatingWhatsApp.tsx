import React from "react";
import { MessageCircle } from "lucide-react";
import { Button } from "./Button";

export const FloatingWhatsApp = () => {
  return (
    <a
      href="https://wa.me/5491140602570"
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 animate-bounce hover:animate-none"
      aria-label="Contactar por WhatsApp"
    >
      <Button
        size="lg"
        className="rounded-full w-14 h-14 p-0 bg-[#25D366] hover:bg-[#128C7E] shadow-xl border-none text-white"
      >
        <MessageCircle className="w-8 h-8" />
      </Button>
    </a>
  );
};
