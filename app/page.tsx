import MarqueeBanner from "@/components/marquee-banner"
import HeroSection from "@/components/hero-section"
import AboutSection from "@/components/about-section"
import LogoFolioSection from "@/components/logo-folio-section"
import PostersSection from "@/components/posters-section"
import SocialMediaSection from "@/components/social-media-section"
import ApparelSection from "@/components/apparel-section"
import UiUxSection from "@/components/uiux-section"
import ContactSection from "@/components/contact-section"

export default function Page() {
  return (
    <main className="flex min-h-screen flex-col gap-0 overflow-x-hidden border-4 border-black bg-[#0A0A0A]">
      <MarqueeBanner />
      <HeroSection />
      <MarqueeBanner />
      <AboutSection />
      <MarqueeBanner />
      <LogoFolioSection />
      <PostersSection />
      <SocialMediaSection />
      <MarqueeBanner />
      <ApparelSection />
      <MarqueeBanner />
      <UiUxSection />
      <MarqueeBanner />
      <ContactSection />
    </main>
  )
}
