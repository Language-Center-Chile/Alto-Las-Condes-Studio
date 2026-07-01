import { useState, useEffect } from "react";
import { TestimonialsColumn } from "@/Components/ui/testimonials-columns-1";
import { motion } from "framer-motion";

const translations = {
  es: {
    badge: "Testimonios",
    title: "Lo que dicen nuestros usuarios",
    subtitle: "Descubre las experiencias de quienes ya confían en nosotros.",
    testimonials: [
      {
        text: "Este servicio revolucionó nuestra estadía, con un proceso simple y cómodo. La atención al cliente nos brindó tranquilidad.",
        name: "Briana Patton"
      },
      {
        text: "La reserva fue rápida y sencilla. El departamento es moderno, limpio y está ubicado en una excelente zona.",
        name: "Bilal Ahmed"
      },
      {
        text: "El equipo de soporte es excepcional, nos guiaron en todo momento y aseguraron que tuviéramos una gran estadía.",
        name: "Saman Malik"
      },
      {
        text: "La estadía superó nuestras expectativas. La comodidad y los servicios del estudio hicieron que nos sintiéramos como en casa.",
        name: "Omar Raza"
      },
      {
        text: "El diseño moderno y la ubicación inmejorable hicieron de nuestro viaje una experiencia premium e inolvidable.",
        name: "Zainab Hussain"
      },
      {
        text: "Una excelente alternativa para estadías de negocios. Conectividad de primer nivel y un espacio muy funcional.",
        name: "Aliza Khan"
      },
      {
        text: "Totalmente recomendado. El departamento cuenta con todo lo necesario y la atención fue insuperable.",
        name: "Farhan Siddiqui"
      },
      {
        text: "Nos encantó la sofisticación del lugar. Sin duda volveremos en nuestro próximo viaje a Santiago.",
        name: "Sana Sheikh"
      },
      {
        text: "Una estadía perfecta en Las Condes. A pasos de todo y con una tranquilidad única en el departamento.",
        name: "Hassan Ali"
      }
    ]
  },
  en: {
    badge: "Testimonials",
    title: "What our guests say",
    subtitle: "Discover the experiences of those who have already stayed with us.",
    testimonials: [
      {
        text: "This service revolutionized our stay, with a simple and comfortable process. Customer support gave us peace of mind.",
        name: "Briana Patton"
      },
      {
        text: "Booking was quick and simple. The apartment is modern, clean, and located in an excellent area.",
        name: "Bilal Ahmed"
      },
      {
        text: "The support team is exceptional, guiding us at all times and ensuring we had a great stay.",
        name: "Saman Malik"
      },
      {
        text: "The stay exceeded our expectations. The comfort and services of the studio made us feel right at home.",
        name: "Omar Raza"
      },
      {
        text: "The modern design and unbeatable location made our trip a premium and unforgettable experience.",
        name: "Zainab Hussain"
      },
      {
        text: "An excellent alternative for business trips. Top-tier connectivity and a very functional space.",
        name: "Aliza Khan"
      },
      {
        text: "Highly recommended. The apartment has everything you need and the service was second to none.",
        name: "Farhan Siddiqui"
      },
      {
        text: "We loved the sophistication of the place. We will definitely return on our next trip to Santiago.",
        name: "Sana Sheikh"
      },
      {
        text: "A perfect stay in Las Condes. Steps from everything and with a unique peace inside the apartment.",
        name: "Hassan Ali"
      }
    ]
  },
  pt: {
    badge: "Depoimentos",
    title: "O que dizem nossos hóspedes",
    subtitle: "Descubra as experiências de quem já se hospedou conosco.",
    testimonials: [
      {
        text: "Este serviço revolucionou a nossa estadia, com um processo simples e confortável. O suporte ao cliente nos deu tranquilidade.",
        name: "Briana Patton"
      },
      {
        text: "A reserva foi rápida e simples. O apartamento é moderno, limpo e localizado em uma excelente área.",
        name: "Bilal Ahmed"
      },
      {
        text: "A equipe de suporte é excepcional, nos guiando a todo momento e garantindo que tivéssemos uma ótima estadia.",
        name: "Saman Malik"
      },
      {
        text: "A estadia superou as nossas expectativas. O conforto e os serviços do estúdio nos fizeram sentir em casa.",
        name: "Omar Raza"
      },
      {
        text: "O design moderno e a localização imbatível tornaram a nossa viagem uma experiência premium e inesquecível.",
        name: "Zainab Hussain"
      },
      {
        text: "Uma excelente alternativa para viagens de negócios. Conectividade de alto padrão e um espaço muito funcional.",
        name: "Aliza Khan"
      },
      {
        text: "Totalmente recomendado. O apartamento tem tudo o que você precisa e o atendimento foi inigualável.",
        name: "Farhan Siddiqui"
      },
      {
        text: "Adoramos a sofisticação do local. Com certeza voltaremos na nossa próxima viagem a Santiago.",
        name: "Sana Sheikh"
      },
      {
        text: "Uma estadia perfeita em Las Condes. A poucos passos de tudo e com uma tranquilidade única no apartamento.",
        name: "Hassan Ali"
      }
    ]
  }
};

export const Testimonials = () => {
  const [lang, setLang] = useState("es");
  
  useEffect(() => {
    const getLang = () => {
      const htmlLang = document.documentElement.getAttribute('lang');
      if (htmlLang && ['es', 'en', 'pt'].includes(htmlLang)) {
        return htmlLang;
      }
      const params = new URLSearchParams(window.location.search);
      const urlLang = params.get('lang');
      if (urlLang && ['es', 'en', 'pt'].includes(urlLang)) {
        return urlLang;
      }
      return localStorage.getItem('preferred-lang') || 'es';
    };

    setLang(getLang());

    const observer = new MutationObserver((mutations) => {
      mutations.forEach((mutation) => {
        if (mutation.type === "attributes" && mutation.attributeName === "lang") {
          const newLang = document.documentElement.getAttribute('lang') || 'es';
          setLang(newLang);
        }
      });
    });

    observer.observe(document.documentElement, { attributes: true });

    return () => observer.disconnect();
  }, []);

  const t = translations[lang as keyof typeof translations] || translations.es;
  
  const firstColumn = t.testimonials.slice(0, 3);
  const secondColumn = t.testimonials.slice(3, 6);
  const thirdColumn = t.testimonials.slice(6, 9);

  return (
    <section className="bg-background my-20 relative">
      <div className="container z-10 mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          viewport={{ once: true }}
          className="flex flex-col items-center justify-center max-w-[540px] mx-auto text-zinc-900 dark:text-white"
        >
          <div className="flex justify-center">
            <div className="border border-zinc-200 dark:border-zinc-800 py-1 px-4 rounded-lg text-xs font-semibold uppercase tracking-wider">{t.badge}</div>
          </div>

          <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-5xl font-bold tracking-tighter mt-5">
            {t.title}
          </h2>
          <p className="text-center mt-5 opacity-75">
            {t.subtitle}
          </p>
        </motion.div>

        <div className="flex justify-center gap-6 mt-10 [mask-image:linear-gradient(to_bottom,transparent,black_25%,black_75%,transparent)] max-h-[740px] overflow-hidden">
          <TestimonialsColumn testimonials={firstColumn} duration={15} />
          <TestimonialsColumn testimonials={secondColumn} className="hidden md:block" duration={19} />
          <TestimonialsColumn testimonials={thirdColumn} className="hidden lg:block" duration={17} />
        </div>
      </div>
    </section>
  );
};

export default { Testimonials };
