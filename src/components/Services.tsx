import { Car, Key, Briefcase, Wrench, ShieldCheck, Search } from "lucide-react";

const services = [
  { icon: Car, title: "Vente de véhicules", desc: "Une sélection rigoureuse de véhicules neufs et d'occasion." },
  { icon: Key, title: "Location de véhicules", desc: "Location courte et longue durée à des tarifs compétitifs." },
  { icon: Briefcase, title: "Gestion commerciale", desc: "Gestion de flottes pour usage commercial et professionnel." },
  { icon: Wrench, title: "Mécanique automobile", desc: "Réparations toutes marques par des techniciens certifiés." },
  { icon: ShieldCheck, title: "Maintenance auto", desc: "Vidange, immatriculation, assurance — tout au même endroit." },
  { icon: Search, title: "Expertise automobile", desc: "Diagnostic complet et évaluation pour vendre ou acheter." },
];

const Services = () => (
  <section id="services" className="py-24 bg-background-deep">
    <div className="container">
      <div className="max-w-2xl mb-16">
        <span className="text-accent font-bold uppercase tracking-widest text-sm">Nos services</span>
        <h2 className="font-display text-4xl md:text-5xl font-black mt-3 mb-4">
          Une expertise <span className="text-gradient-gold">complète</span> pour votre auto
        </h2>
        <p className="text-foreground/70 text-lg">
          Chez ASS Compagnie, nous couvrons l'ensemble du cycle de vie de votre véhicule.
        </p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {services.map((s, i) => (
          <div
            key={s.title}
            className="group relative p-8 rounded-2xl bg-gradient-card border border-border/50 hover:border-accent/60 transition-smooth hover:-translate-y-2 shadow-elegant"
            style={{ animationDelay: `${i * 80}ms` }}
          >
            <div className="absolute top-0 right-0 w-24 h-24 bg-accent/10 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-smooth" />
            <div className="relative">
              <div className="inline-flex items-center justify-center w-14 h-14 rounded-xl bg-gradient-gold text-accent-foreground mb-5 shadow-gold group-hover:rotate-6 transition-smooth">
                <s.icon className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-bold mb-2">{s.title}</h3>
              <p className="text-foreground/70 leading-relaxed">{s.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default Services;
