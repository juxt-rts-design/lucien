import { Award } from "lucide-react";
import logo from "@/assets/logo-ass-compagnie.png";

const About = () => (
  <section id="apropos" className="py-24 bg-background">
    <div className="container grid lg:grid-cols-2 gap-16 items-center">
      <div className="relative">
        <div className="absolute -inset-6 bg-gradient-gold rounded-3xl blur-2xl opacity-30 animate-float-slow" />
        <img
          src={logo}
          alt="Logo ASS Compagnie"
          className="relative rounded-3xl shadow-elegant w-full"
          loading="lazy"
        />
        <div className="absolute -bottom-6 -right-6 bg-gradient-gold text-accent-foreground p-6 rounded-2xl shadow-gold max-w-xs">
          <Award className="w-8 h-8 mb-2" />
          <div className="font-display font-black text-xl leading-tight">Directeur Général</div>
          <div className="text-sm font-semibold">Assoumou Vianey</div>
        </div>
      </div>

      <div>
        <span className="text-accent font-bold uppercase tracking-widest text-sm">À propos</span>
        <h2 className="font-display text-4xl md:text-5xl font-black mt-3 mb-6">
          ASS Compagnie, <br />
          <span className="text-gradient-gold">la référence</span> de l'expérience
        </h2>
        <p className="text-foreground/80 text-lg leading-relaxed mb-5">
          Depuis sa création, <strong className="text-accent">ASS Compagnie</strong> s'est imposée
          comme un acteur incontournable de l'automobile. Notre mission : offrir des
          solutions complètes, fiables et adaptées à chaque client — particuliers comme
          professionnels.
        </p>
        <p className="text-foreground/70 text-lg leading-relaxed mb-8">
          Sous la direction de <strong className="text-foreground">M. Assoumou Vianey</strong>,
          notre équipe met son savoir-faire au service de votre tranquillité,
          combinant expertise technique et sens du service.
        </p>

        <div className="grid grid-cols-2 gap-4">
          {["Équipe certifiée", "Tarifs transparents", "Garantie qualité", "Suivi personnalisé"].map((t) => (
            <div key={t} className="flex items-center gap-3 p-4 rounded-xl bg-card/50 border border-border/50">
              <div className="w-2 h-2 rounded-full bg-accent" />
              <span className="font-semibold">{t}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  </section>
);

export default About;
