// Content constants for the JF Cred website

export const SITE_INFO = {
  name: "JF Cred",
  title: "JF Cred | Empréstimos, Crédito e Simulação Rápida",
  description: "O crédito que você precisa com agilidade, transparência e segurança. Simule agora na JF Cred.",
  url: "/",
  logo: "/lovable-uploads/14b92885-52be-4cb2-a861-e23edd38de12.png",
  socialMedia: {
    instagram: "https://www.instagram.com/jfcredd/?igsh=bHIwcTE4Z3hxa3A4",
    facebook: "https://www.facebook.com/share/14s6EhPgWh/?mibextid=wwXIfr",
    tiktok: "https://www.tiktok.com/@jfcredd?is_from_webapp=1&sender_device=pc"
  }
};

export const NAVIGATION_ITEMS = [
  { id: "inicio", label: "Início" },
  { id: "servicos", label: "Serviços" },
  { id: "sobre", label: "Trajetória" },
  { id: "vantagens", label: "Vantagens" },
  { id: "avaliacoes", label: "Avaliações" },
  { id: "faq", label: "FAQ" }
];

export const HERO_CONTENT = {
  title: "O crédito que você precisa com",
  highlightText: "agilidade, transparência e segurança",
  subtitle: "Transformamos seu sonho em realidade com as melhores condições do mercado. Simule agora e descubra como é fácil ter o crédito ideal para você.",
  primaryButton: "Simular Agora",
  secondaryButton: "Falar com um especialista"
};

export const STATS = [
  { value: 120, prefix: "+", suffix: " Mil", label: "Clientes Satisfeitos" },
  { value: 26, suffix: " Estados", label: "A JF Cred atende todo Brasil" },
  { value: 42, prefix: "+", suffix: " Milhões", label: "Liberados em empréstimos" },
  { value: 95, prefix: "+", suffix: "%", label: "Taxa de Aprovação" }
];

export const ABOUT_CONTENT = {
  badge: "Nossa História",
  title: "Construindo sonhos há mais de 5 anos",
  description: "Desde 2019, a JF Cred se dedica a oferecer soluções de crédito que realmente fazem a diferença na vida das pessoas. Com uma equipe especializada e processos transparentes, já ajudamos milhares de brasileiros a realizar seus projetos.",
  highlights: [
    "Mais de 15.000 clientes atendidos",
    "Equipe especializada e certificada",
    "Processos 100% transparentes",
    "Suporte personalizado"
  ]
};

export const ADVANTAGES = [
  {
    icon: "ShieldCheck",
    title: "100% Seguro",
    description: "Plataforma certificada com tecnologia de ponta para proteger seus dados."
  },
  {
    icon: "Clock",
    title: "Aprovação Rápida",
    description: "Análise express em até 30 minutos com liberação em 24h!"
  },
  {
    icon: "HandCoins",
    title: "Taxas Justas",
    description: "As melhores condições do mercado, sem taxas abusivas!"
  },
  {
    icon: "Users",
    title: "Atendimento Humanizado",
    description: "Suporte personalizado com especialistas dedicados."
  }
];

export const HELP_SECTION = {
  title: "Não sabe qual empréstimo escolher? Nós te ajudamos!",
  description: "Nossa equipe avalia seu perfil e indica a melhor opção.",
  buttonText: "Falar com um especialista"
};

export const FAQ_ITEMS = [
  {
    question: "Como funciona a simulação?",
    answer: "Você informa seus dados básicos e nós retornamos as opções de crédito ideais para seu perfil em poucos minutos. Todo o processo é seguro e gratuito."
  },
  {
    question: "Qual o prazo de liberação?",
    answer: "O prazo varia conforme a modalidade escolhida. Em muitos casos, a liberação ocorre em até 24 horas úteis após a aprovação e envio da documentação."
  },
  {
    question: "Vocês consultam SPC/Serasa?",
    answer: "Depende da modalidade de crédito. Em produtos como consignado INSS, por exemplo, não há consulta aos órgãos de proteção ao crédito."
  },
  {
    question: "É seguro enviar meus dados?",
    answer: "Sim, é totalmente seguro. Utilizamos certificação SSL e seguimos todos os padrões de segurança e proteção de dados exigidos pela LGPD."
  },
  {
    question: "Quais documentos preciso?",
    answer: "Os documentos variam conforme o tipo de crédito, mas geralmente incluem: documento com foto, CPF, comprovante de renda e residência. Nossa equipe orienta sobre a documentação específica."
  },
  {
    question: "A conta para depósito pode ser de terceiros?",
    answer: "Não. A conta bancária deve estar no mesmo nome do solicitante."
  }
];

export const CONTACT_FORM = {
  title: "Simulação rápida",
  steps: [
    {
      title: "Qual serviço você precisa?",
      subtitle: "Escolha o tipo de crédito que melhor atende sua necessidade",
      field: "service",
      label: "Serviço",
      placeholder: "Selecione um serviço",
      type: "select"
    },
    {
      title: "Como podemos te chamar?",
      subtitle: "Agora, como podemos te chamar?",
      field: "name",
      label: "Nome completo",
      placeholder: "Seu nome",
      type: "text"
    },
    {
      title: "Qual o seu melhor e-mail?",
      subtitle: "E qual o seu melhor e-mail?",
      field: "email",
      label: "E-mail",
      placeholder: "seu@email.com",
      type: "email"
    },
    {
      title: "Precisamos do seu CPF",
      subtitle: "Para agilizar, precisamos do seu CPF.",
      field: "cpf",
      label: "CPF",
      placeholder: "000.000.000-00",
      type: "cpf",
      mask: "999.999.999-99"
    },
    {
      title: "Seu celular com WhatsApp",
      subtitle: "Qual seu celular de WhatsApp?",
      field: "phone",
      label: "Celular",
      placeholder: "(00) 00000-0000",
      type: "phone",
      mask: "(99) 99999-9999"
    },
    {
      title: "Data de nascimento",
      subtitle: "Por último, sua data de nascimento.",
      field: "dob",
      label: "Data de nascimento",
      placeholder: "dd/mm/aaaa",
      type: "date",
      mask: "99/99/9999"
    }
  ],
  successMessage: {
    title: "Contato enviado!",
    description: "Obrigado. Em breve nossa equipe retornará."
  }
};

export const FOOTER_CONTENT = {
  description: "Transformando sonhos em realidade com as melhores soluções de crédito do mercado.",
  links: {
    company: [
      { label: "Sobre nós", href: "#sobre" },
      { label: "Nossos serviços", href: "#servicos" },
      { label: "Vantagens", href: "#vantagens" }
    ],
    support: [
      { label: "Central de ajuda", href: "#faq" },
      { label: "Fale conosco", href: "#contato" },
      { label: "Avaliações", href: "#avaliacoes" }
    ],
    legal: [
      { label: "Política de Privacidade", href: "/privacidade" },
      { label: "Termos de Uso", href: "/termos" },
      { label: "LGPD", href: "/lgpd" }
    ]
  },
  contact: {
    address: "Av. Principal, 123 - Centro, Cidade - UF",
    phone: "(11) 99999-9999",
    email: "contato@jfcred.com.br"
  },
  copyright: "© 2024 JF Cred. Todos os direitos reservados."
};