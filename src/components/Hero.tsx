import { MessageCircle, ArrowRight } from "lucide-react";
import heroCar from "@/assets/hero-car.jpg";

const Hero = () => {
  return (
    <section id="accueil" className="relative min-h-screen flex items-center overflow-hidden pt-20">
      <div className="absolute inset-0">
        <img
          src={heroCar}
          alt="Véhicule sur route au coucher de soleil"
          className="w-full h-full object-cover"
          width={1920}
          height={1080}
        />
        <div className="absolute inset-0 bg-gradient-hero" />
      </div>

      <div className="container relative z-10 grid lg:grid-cols-2 gap-12 items-center py-20">
        <div className="animate-fade-up">
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/15 border border-accent/30 text-accent text-sm font-semibold mb-6">
            <span className="h-2 w-2 rounded-full bg-accent animate-pulse" />
            La référence de l'expérience
          </span>
          <h1 className="font-display text-5xl md:text-7xl font-black leading-[1.05] mb-6">
            Votre partenaire <br />
            <span className="text-gradient-gold">automobile</span> <br />
            de confiance
          </h1>
          <p className="text-lg md:text-xl text-foreground/80 max-w-xl mb-8">
            Vente, location, mécanique et expertise. ASS Compagnie vous accompagne
            sur toute la route — du premier kilomètre au dernier.
          </p>
          <div className="flex flex-wrap gap-4">
            <a
              href="whatsapp://send?phone=24165037272"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-3 bg-gradient-gold text-accent-foreground font-bold px-8 py-4 rounded-full shadow-gold hover:scale-105 transition-smooth animate-pulse-gold"
            >
              <MessageCircle className="w-5 h-5" />
              Contactez-nous sur WhatsApp
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>
            <a
              href="#services"
              className="inline-flex items-center gap-2 border-2 border-foreground/30 text-foreground font-semibold px-8 py-4 rounded-full hover:border-accent hover:text-accent transition-smooth"
            >
              Nos services
            </a>
          </div>

          <div className="grid grid-cols-3 gap-6 mt-12 max-w-md">
            {[
              { n: "10+", l: "Ans d'expérience" },
              { n: "500+", l: "Clients satisfaits" },
              { n: "24/7", l: "Support" },
            ].map((s) => (
              <div key={s.l}>
                <div className="font-display text-3xl font-black text-accent">{s.n}</div>
                <div className="text-xs text-foreground/70 uppercase tracking-wider">{s.l}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="hidden lg:block" />
      </div>

      <div className="road-divider absolute bottom-0 inset-x-0" />
    </section>
  );
};

export default Hero;
