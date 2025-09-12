import { CheckCircle } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Service } from "@/data/services";

interface ServiceCardProps {
  service: Service;
  onOpenContact: () => void;
  onViewDetails: (service: Service) => void;
}

export function ServiceCard({ service, onOpenContact, onViewDetails }: ServiceCardProps) {
  return (
    <Card className="hover-scale group overflow-hidden cursor-pointer" onClick={() => onViewDetails(service)}>
      <div className="relative overflow-hidden">
        <img 
          src={service.img} 
          alt={service.title}
          className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-105" 
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
        <div className="absolute bottom-4 left-4 right-4">
          <h3 className="text-white font-semibold text-lg leading-tight">
            {service.title}
          </h3>
        </div>
      </div>
      
      <CardContent className="p-6">
        <p className="text-primary font-medium mb-4">{service.diff}</p>
        
        <ul className="space-y-2 mb-4">
          {service.bullets.map((bullet, idx) => (
            <li key={idx} className="flex items-center gap-2 text-sm">
              <CheckCircle className="size-4 text-primary flex-shrink-0" />
              <span>{bullet}</span>
            </li>
          ))}
        </ul>
        
        <div className="space-y-2 mb-4 text-sm">
          <div className="flex justify-between">
            <span className="text-muted-foreground">Parcelas:</span>
            <span className="font-medium">{service.parcelas}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">Taxa:</span>
            <span className="font-medium text-primary">{service.taxa}</span>
          </div>
        </div>
        
        <Button 
          variant="outline" 
          className="w-full hover-scale" 
          onClick={(e) => {
            e.stopPropagation();
            onOpenContact();
          }}
        >
          Simular Agora
        </Button>
      </CardContent>
    </Card>
  );
}