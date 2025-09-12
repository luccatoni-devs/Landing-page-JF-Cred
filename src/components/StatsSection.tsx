import { Counter } from "@/components/ui/counter";
import { Card, CardContent } from "@/components/ui/card";
import { Users, MapPin, HandCoins, TrendingUp } from "lucide-react";
import { STATS } from "@/constants/content";

export function StatsSection() {
  // Ícones para cada estatística
  const statIcons = [
    { icon: Users },
    { icon: MapPin },
    { icon: HandCoins },
    { icon: TrendingUp }
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-slate-50 to-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Nosso Impacto em Números
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Resultados que demonstram nossa dedicação e eficiência no mercado de crédito
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {STATS.map((stat, index) => {
            const IconComponent = statIcons[index].icon;
            
            return (
              <Card 
                key={index} 
                className="group relative overflow-hidden border-0 shadow-lg hover:shadow-2xl transition-all duration-300 ease-out hover:scale-105 hover:-translate-y-2 bg-white/80 backdrop-blur-sm"
              >
                <CardContent className="p-8 text-center">
                  {/* Background */}
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  
                  {/* Ícone com o mesmo estilo da AboutSection */}
                  <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center group-hover:bg-primary/20 transition-all duration-300">
                    <IconComponent 
                      className="w-8 h-8 text-primary" 
                    />
                  </div>
                  
                  {/* Contador */}
                  <div className="relative z-10">
                    <div className="text-3xl md:text-4xl font-bold text-gray-900 mb-3 group-hover:text-primary transition-colors duration-300">
                      <Counter 
                        to={stat.value} 
                        prefix={stat.prefix || ""}
                        suffix={stat.suffix || ""} 
                        className="text-inherit" 
                      />
                    </div>
                    
                    {/* Label */}
                    <p className="text-sm text-gray-600 font-medium leading-relaxed group-hover:text-gray-800 transition-colors duration-300">
                      {stat.label}
                    </p>
                  </div>
                  
                  {/* Efeito hover */}
                  <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-0 h-1 bg-gradient-to-r from-primary to-primary/60 group-hover:w-full transition-all duration-500 ease-out" />
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}