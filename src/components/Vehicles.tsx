import v1 from "@/assets/vehicle-1.jpg";
import v2 from "@/assets/vehicle-2.jpg";
import v3 from "@/assets/vehicle-3.jpg";
import { ArrowRight } from "lucide-react";

const vehicles = [
  { img: v1, name: "SUV Premium", cat: "Confort & espace", price: "Sur devis" },
  { img: v2, name: "Berline Élégante", cat: "Affaires & voyage", price: "Sur devis" },
  { img: v3, name: "Pick-up Utilitaire", cat: "Travail & transport", price: "Sur devis" },
];

const Vehicles = () => (
  <section id="vehicules" className="py-24 bg-background">
    <div className="container">
      <div className="flex flex-wrap items-end justify-between gap-6 mb-12">
        <div className="max-w-xl">
          <span className="text-accent font-bold uppercase tracking-widest text-sm">Nos véhicules</span>
          <h2 className="font-display text-4xl md:text-5xl font-black mt-3">
            Une <span className="text-gradient-gold">flotte</span> à la hauteur
          </h2>
        </div>
        <a href="whatsapp://send?phone=24165037272" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-accent font-semibold hover:gap-3 transition-smooth">
          Voir tout le catalogue <ArrowRight className="w-4 h-4" />
        </a>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {vehicles.map((v) => (
          <article key={v.name} className="group rounded-2xl overflow-hidden bg-gradient-card border border-border/50 hover:border-accent/60 transition-smooth shadow-elegant">
            <div className="aspect-[4/3] overflow-hidden bg-background-deep">
              <img
                src={v.img}
                alt={v.name}
                loading="lazy"
                width={1024}
                height={768}
                className="w-full h-full object-cover group-hover:scale-110 transition-smooth duration-700"
              />
            </div>
            <div className="p-6 flex items-end justify-between gap-4">
              <div>
                <div className="text-xs uppercase tracking-widest text-accent font-bold mb-1">{v.cat}</div>
                <h3 className="text-xl font-bold">{v.name}</h3>
              </div>
              <div className="text-right">
                <div className="text-xs text-foreground/60">À partir de</div>
                <div className="font-display font-black text-accent">{v.price}</div>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  </section>
);

export default Vehicles;
