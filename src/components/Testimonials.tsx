import { Star } from "lucide-react";

const testimonials = [
  { name: "Marc D.", role: "Entrepreneur", text: "Service impeccable. J'ai loué un véhicule pour ma société, le processus a été rapide et professionnel." },
  { name: "Sandrine K.", role: "Particulière", text: "L'équipe a su me conseiller pour l'achat de ma première voiture. Merci ASS Compagnie !" },
  { name: "Jean-Paul M.", role: "Gérant flotte", text: "La gestion de notre flotte n'a jamais été aussi simple. Une vraie référence." },
];

const Testimonials = () => (
  <section className="py-24 bg-background-deep">
    <div className="container">
      <div className="text-center mb-14">
        <span className="text-accent font-bold uppercase tracking-widest text-sm">Témoignages</span>
        <h2 className="font-display text-4xl md:text-5xl font-black mt-3">
          Ils nous font <span className="text-gradient-gold">confiance</span>
        </h2>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        {testimonials.map((t) => (
          <figure key={t.name} className="p-8 rounded-2xl bg-gradient-card border border-border/50 shadow-elegant">
            <div className="flex gap-1 mb-4 text-accent">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-accent" />
              ))}
            </div>
            <blockquote className="text-foreground/85 leading-relaxed mb-6">"{t.text}"</blockquote>
            <figcaption>
              <div className="font-bold">{t.name}</div>
              <div className="text-sm text-foreground/60">{t.role}</div>
            </figcaption>
          </figure>
        ))}
      </div>
    </div>
  </section>
);

export default Testimonials;
