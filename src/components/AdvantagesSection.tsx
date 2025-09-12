import { Card, CardContent } from "@/components/ui/card";
import { ShieldCheck, Clock, HandCoins, Users } from "lucide-react";
import { ADVANTAGES } from "@/constants/content";

const iconMap = {
  ShieldCheck,
  Clock,
  HandCoins,
  Users
};

export function AdvantagesSection() {
  return (
    <section id="vantagens" className="py-16 bg-muted/30">
      <div className="container">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Por que escolher a <span className="text-primary">JF Cred?</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Oferecemos mais do que crédito, oferecemos uma experiência completa e segura
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {ADVANTAGES.map((advantage, index) => {
            const IconComponent = iconMap[advantage.icon as keyof typeof iconMap];
            
            return (
              <Card key={index} className="text-center hover-scale group">
                <CardContent className="p-6 text-center md:text-left">
                  <div className="inline-flex items-center justify-center size-12 bg-primary/10 rounded-lg mb-4 mx-auto md:mx-0 group-hover:bg-primary/20 transition-colors">
                    <IconComponent className="size-6 text-primary" />
                  </div>
                  <h3 className="font-semibold mb-2">{advantage.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {advantage.description}
                  </p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}