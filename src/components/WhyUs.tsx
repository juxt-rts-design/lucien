import { Shield, Sparkles, Zap, HeartHandshake } from "lucide-react";

const reasons = [
  { icon: Shield, title: "Fiabilité", desc: "Des prestations garanties et un engagement total envers nos clients." },
  { icon: Sparkles, title: "Expertise", desc: "Une équipe formée aux dernières technologies automobiles." },
  { icon: Zap, title: "Rapidité", desc: "Des interventions efficaces pour minimiser votre temps d'attente." },
  { icon: HeartHandshake, title: "Accompagnement", desc: "Un conseil personnalisé du début à la fin de votre projet." },
];

const WhyUs = () => (
  <section className="py-24 bg-background-deep relative overflow-hidden">
    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-accent/5 rounded-full blur-3xl" />
    <div className="container relative">
      <div className="text-center max-w-2xl mx-auto mb-16">
        <span className="text-accent font-bold uppercase tracking-widest text-sm">Pourquoi nous choisir</span>
        <h2 className="font-display text-4xl md:text-5xl font-black mt-3">
          La <span className="text-gradient-gold">différence</span> ASS Compagnie
        </h2>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
        {reasons.map((r) => (
          <div key={r.title} className="text-center p-8 rounded-2xl bg-gradient-card border border-border/40 hover:border-accent/60 transition-smooth hover:-translate-y-2">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-accent/10 border border-accent/30 text-accent mb-4">
              <r.icon className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-bold mb-2">{r.title}</h3>
            <p className="text-foreground/70">{r.desc}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default WhyUs;
