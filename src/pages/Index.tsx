import { useState } from "react";
import { Helmet } from "react-helmet-async";
import { Header } from "@/components/Header";
import { HeroSection } from "@/components/HeroSection";
import { StatsSection } from "@/components/StatsSection";
import { ContactDialog } from "@/components/ContactDialog";
import { ServicesSection } from "@/components/ServicesSection";
import { AboutSection } from "@/components/AboutSection";
import { AdvantagesSection } from "@/components/AdvantagesSection";
import { HelpSection } from "@/components/HelpSection";
import { ReviewsSection } from "@/components/ReviewsSection";
import { FAQSection } from "@/components/FAQSection";
import { Footer } from "@/components/Footer";
import { SITE_INFO, FAQ_ITEMS } from "@/constants/content";

const Index = () => {
  const [contactOpen, setContactOpen] = useState(false);

  return (
    <>
      <Helmet>
        <title>{SITE_INFO.title}</title>
        <meta name="description" content={SITE_INFO.description} />
        <link rel="canonical" href={SITE_INFO.url} />
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Organization",
            name: SITE_INFO.name,
            url: SITE_INFO.url,
            logo: "/favicon.ico",
            sameAs: [
              SITE_INFO.socialMedia.instagram,
              SITE_INFO.socialMedia.facebook,
              SITE_INFO.socialMedia.tiktok
            ]
          })}
        </script>
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: FAQ_ITEMS.map(item => ({
              "@type": "Question",
              name: item.question,
              acceptedAnswer: {
                "@type": "Answer",
                text: item.answer
              }
            }))
          })}
        </script>
      </Helmet>

      <Header onOpenContact={() => setContactOpen(true)} />
      <ContactDialog open={contactOpen} onOpenChange={setContactOpen} />
      
      <HeroSection onOpen={() => setContactOpen(true)} />
      <ServicesSection onOpenContact={() => setContactOpen(true)} />
      <StatsSection />
      <AboutSection onOpenContact={() => setContactOpen(true)} />
      <AdvantagesSection />
      <HelpSection onOpenContact={() => setContactOpen(true)} />
      <ReviewsSection />
      <FAQSection />
      <Footer onOpenContact={() => setContactOpen(true)} />
    </>
  );
};

export default Index;