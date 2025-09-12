import { FOOTER_CONTENT, SITE_INFO } from "@/constants/content";
import footerlogo from "@/assets/logo-footer.png";
import reclameaqui from "@/assets/selo-reclame-aqui.png";
import selossl from "@/assets/selo-ssl.png";
import { SERVICES } from "@/data/services";

interface FooterProps {
  onOpenContact: () => void;
}

export function Footer({ onOpenContact }: FooterProps) {
  return (
    <footer className="bg-primary text-primary-foreground">
        <div className="container py-6 text-center border-b border-white/10">
          <img src={footerlogo} alt="JF Cred - Soluções de Crédito" className="w-full max-w-[100px] h-auto max-h-[150px] mx-auto hover:animate-swing transition-transform hover:scale-105" loading="lazy" />
          <p className="mt-4 text-lg text-center"> JF Cred é especializada na prestação de serviços para instituições bancárias.<br></br> Nossa missão é oferecer um atendimento de excelência, levando crédito a quem mais precisa!</p>
        </div>
        <div className="container py-6 border-b border-white/10">
  <div className="flex flex-wrap items-center justify-center gap-6 md:gap-8 opacity-90">
    {/* 1. Selo Reclame Aqui */}
    <img 
      src={reclameaqui}
      alt="Selo Reclame Aqui RA1000" 
      className="h-12 w-auto transition-opacity hover:opacity-80 hover-scale"
      title="Selo Reclame Aqui RA1000"
    />
    
    {/* 2. Selo Site Seguro */}
    <img 
      src={selossl}
      alt="Selo Site Seguro SSL" 
      className="h-12 w-auto transition-opacity hover:opacity-80 hover-scale"
      title="Selo Site Seguro SSL"
    />
    
  </div>
</div>
        <div className="container py-10 grid gap-8 md:grid-cols-4">
  <div className="text-sm space-y-2">
    {/* Título "Serviços" com tamanho e cor alterados */}
    <h3 className="font-semibold text-[22px]" style={{ color: '#F5EB4E' }}>Serviços</h3>
    {SERVICES.map((s) => (
      <a key={s.title} href="#servicos" className="block opacity-90 hover:opacity-100 hover-scale">
        {/* Adicionando a seta antes do nome do serviço */}
        <span>&gt;</span> {s.title}
      </a>
    ))}
  </div>
  <div className="text-sm space-y-2">
    {/* Título "Atendimento" com tamanho e cor alterados */}
    <h3 className="font-semibold text-[22px]" style={{ color: '#F5EB4E' }}>Atendimento</h3>
    <a href="https://maps.app.goo.gl/AYayyaYeXqYUSFU88" target="_blank" rel="noopener noreferrer" className="block opacity-90 hover:opacity-100 hover-scale">
      R. Jarbas de Lery Santos, 1655 - Centro,<br></br> Juiz de Fora - MG, 36013-150
    </a>
    <a href="https://api.whatsapp.com/send/?phone=11957598237&text=Olá+gostaria+de+entrar+em+contato+com+a++JF+Cred!&type=phone_number&app_absent=0" target="_blank" rel="noopener noreferrer" className="block opacity-90 hover:opacity-100 hover-scale">
      Telefone: (11) 95759-8237
    </a>
  </div>
  <div className="text-sm space-y-2">
    {/* Título "Redes Sociais" com tamanho e cor alterados */}
    <h3 className="font-semibold text-[22px]" style={{ color: '#F5EB4E' }}>Redes Sociais</h3>
    <div className="flex gap-4">
      {/* Ícone do Instagram */}
      <a href={SITE_INFO.socialMedia.instagram} target="_blank" rel="noopener noreferrer" className="story-link hover-scale" title="Instagram">
        <svg xmlns="http://www.w3.org/2000/svg" width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect width="20" height="20" x="2" y="2" rx="5" ry="5"/>
          <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
          <line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/>
        </svg>
      </a>
      
      {/* Ícone do Facebook */}
      <a href={SITE_INFO.socialMedia.facebook} target="_blank" rel="noopener noreferrer" className="story-link hover-scale" title="Facebook">
        <svg xmlns="http://www.w3.org/2000/svg" width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
        </svg>
      </a>
      
      {/* Ícone do TikTok */}
      <a href={SITE_INFO.socialMedia.tiktok} target="_blank" rel="noopener noreferrer" className="story-link hover-scale" title="TikTok">
        <svg xmlns="http://www.w3.org/2000/svg" width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5"/>
        </svg>
      </a>
    </div>
  </div>
  <div className="text-sm space-y-2">
    {/* Título "Institucional" com tamanho e cor alterados */}
    <h3 className="font-semibold text-[22px]" style={{ color: '#F5EB4E' }}>Institucional</h3>
    {/* Links do institucional agora um abaixo do outro */}
    <a href="#" className="block story-link">Termos de Uso</a>
    <a href="#" className="block story-link">Política de Privacidade (LGPD)</a>
  </div>
</div>
        <div className="text-center text-xs pb-6 opacity-80">© {new Date().getFullYear()} JF Cred. Todos os direitos reservados.</div>
      </footer>
  );
}