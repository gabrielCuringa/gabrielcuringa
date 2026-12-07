import { Header } from "@/common/components/Header";
import { getDictionary } from "@/i18n/get-dictionary";
import { ContactSection } from "@/showcase/contact/ContactSection";
import { HeroSection } from "@/showcase/hero/HeroSection";
import { MethodSection } from "@/showcase/method/MethodSection";
import { RealisationsSection } from "@/showcase/realisations/RealisationsSection";
import { ServicesSection } from "@/showcase/services/ServicesSection";

export default async function Home() {
  const dict = await getDictionary();
  return (
    <>
      <Header nav={dict.nav} tagline={dict.brand.tagline} />
      <main className="flex-1">
        <HeroSection hero={dict.hero} />
        <ServicesSection services={dict.services} cta={dict.hero.cta} />
        <MethodSection method={dict.method} />
        <RealisationsSection projects={dict.projects} />
        <ContactSection contact={dict.contact} />
      </main>
    </>
  );
}
