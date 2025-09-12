import { Link as RouterLink } from "react-router-dom";
import headerlogo from "@/assets/logo-header.png";
import { ChevronDown, Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { SITE_INFO, NAVIGATION_ITEMS } from "@/constants/content";
import { SERVICE_NAVIGATION } from "@/data/services";
import { scrollTo } from "@/utils/navigation";

interface HeaderProps {
  onOpenContact: () => void;
}

export function Header({ onOpenContact }: HeaderProps) {
  return (
    <header className="sticky top-0 z-50 bg-background/80 backdrop-blur supports-[backdrop-filter]:bg-background/60 border-b border-border">
      <nav className="container grid grid-cols-3 items-center py-3">
        {/* Logo */}
        <RouterLink
          to="#inicio"
          onClick={(e) => { e.preventDefault(); scrollTo("inicio"); }}
          aria-label={`${SITE_INFO.name} - Início`}
          className="flex items-center gap-2 justify-self-start"
        >
          <img src={headerlogo} alt="JF Cred" className="h-9 w-auto hover:animate-swing" />
          <span className="text-primary hidden md:inline text-lg font-semibold hover:animate-swing">{SITE_INFO.name}</span>
        </RouterLink>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-6 justify-center">
          {NAVIGATION_ITEMS.map((item) => (
            item.id === "servicos" ? (
              <DropdownMenu key={item.id}>
                <DropdownMenuTrigger className="inline-flex items-center gap-1 story-link">
                  {item.label} <ChevronDown className="size-4" />
                </DropdownMenuTrigger>
                <DropdownMenuContent className="z-[60] bg-popover">
                  {SERVICE_NAVIGATION.map((service) => (
                    <DropdownMenuItem key={service.id} onClick={() => scrollTo("servicos")}>
                      {service.name}
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <button key={item.id} className="story-link" onClick={() => scrollTo(item.id)}>
                {item.label}
              </button>
            )
          ))}
        </div>

        {/* Botão CTA - centralizado em mobile, na direita no desktop */}
        <div className="col-start-2 justify-self-center md:col-start-3 md:justify-self-end">
          <Button variant="cta" size="lg" className="pulse hover-scale" onClick={onOpenContact}>
            Simular Agora
          </Button>
        </div>

        {/* Mobile Menu */}
        <div className="justify-self-end md:hidden">
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="outline" size="icon" aria-label="Abrir menu">
                <Menu className="size-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right">
              <SheetHeader>
                <SheetTitle>Navegação</SheetTitle>
              </SheetHeader>
              <nav className="mt-4 grid gap-3">
                {NAVIGATION_ITEMS.map((item) => (
                  <button 
                    key={item.id}
                    className="text-left py-2 story-link" 
                    onClick={() => scrollTo(item.id)}
                  >
                    {item.label}
                  </button>
                ))}
                <Button variant="cta" className="mt-4 pulse hover-scale" onClick={onOpenContact}>
                  Simular Agora
                </Button>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </nav>
    </header>
  );
}