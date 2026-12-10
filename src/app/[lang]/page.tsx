import { ActiveSectionProvider } from "@/app/[lang]/_showcase/components/ActiveSectionProvider";
import { Header } from "@/app/[lang]/_showcase/components/Header";
import { SkipLink } from "@/common/components/SkipLink";
import { StructuredData } from "@/app/[lang]/_showcase/components/StructuredData";
import { getDictionary } from "@/i18n/get-dictionary";
import { ContactSection } from "@/app/[lang]/_showcase/contact/ContactSection";
import { HeroSection } from "@/app/[lang]/_showcase/hero/HeroSection";
import { MethodSection } from "@/app/[lang]/_showcase/method/MethodSection";
import { RealisationsSection } from "@/app/[lang]/_showcase/realisations/RealisationsSection";
import { ServicesSection } from "@/app/[lang]/_showcase/services/ServicesSection";
import { SkillsSection } from "@/app/[lang]/_showcase/skills/SkillsSection";

const Home = async () => {
  const dict = await getDictionary();
  return (
    // The header highlights the menu item of the section in view (see ActiveSectionProvider).
    <ActiveSectionProvider>
      <StructuredData meta={dict.meta} jobTitle={dict.brand.tagline} />
      <SkipLink label={dict.nav.skip} />
      <Header nav={dict.nav} tagline={dict.brand.tagline} />
      <main id="contenu" className="flex-1">
        <HeroSection hero={dict.hero} />
        <ServicesSection services={dict.services} />
        <MethodSection method={dict.method} />
        <RealisationsSection projects={dict.projects} />
        <SkillsSection skills={dict.skills} />
        <ContactSection contact={dict.contact} />
      </main>
    </ActiveSectionProvider>
  );
};

export default Home;
