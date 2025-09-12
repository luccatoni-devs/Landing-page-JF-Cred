import { useState } from "react";
import { SERVICES, Service } from "@/data/services";
import { ServiceCard } from "@/components/ServiceCard";
import { ServiceModal } from "@/components/ServiceModal";

interface ServicesSectionProps {
  onOpenContact: () => void;
}

export function ServicesSection({ onOpenContact }: ServicesSectionProps) {
  const [selectedService, setSelectedService] = useState<Service | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleViewDetails = (service: Service) => {
    setSelectedService(service);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedService(null);
  };

  return (
    <section id="servicos" className="py-16 bg-muted/30">
      <div className="container">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Soluções de <span className="text-primary">Crédito</span> para Cada Momento da <span className="text-[#f5eb4e]">Sua Vida!</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Escolha a modalidade que melhor se adapta ao seu perfil e necessidades
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICES.map((service) => (
            <ServiceCard
              key={service.id}
              service={service}
              onOpenContact={onOpenContact}
              onViewDetails={handleViewDetails}
            />
          ))}
        </div>

        <ServiceModal
          service={selectedService}
          isOpen={isModalOpen}
          onClose={handleCloseModal}
          onOpenContact={onOpenContact}
        />
      </div>
    </section>
  );
}