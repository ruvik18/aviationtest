import { PromotionalAnnouncementSection } from '@/components/PromotionalAnnouncementSection';
import { ChromeExtensionHeroSection } from '@/components/ChromeExtensionHeroSection';
import { ExtensionStepsSection } from '@/components/ExtensionStepsSection';
import { FlightDealDiscoverySection } from '@/components/FlightDealDiscoverySection';
import { SiteFooterSection } from '@/components/SiteFooterSection';
import { asset } from '@/lib/utils';

export default function Home() {
  return (
    <main className="relative flex w-full flex-col items-center gap-10 overflow-hidden bg-[#f8f7f4] px-0 pb-10 pt-0">
      <PromotionalAnnouncementSection />
      <ChromeExtensionHeroSection />

      {/* Supported booking platforms */}
      <section
        aria-label="Supported booking platforms"
        className="relative flex w-full flex-col items-center gap-5 px-0 py-10"
      >
        <p
          className="mt-[-1px] text-center text-base font-normal leading-6 tracking-[0] text-[#666666]"
          style={{ fontFamily: "'Inter', Helvetica" }}
        >
          Works on top rated booking platforms like
        </p>
        <img
          className="mb-[-9.21px] max-w-none flex-none"
          alt="Booking platforms"
          src={asset('/figmaAssets/frame-2147228958.svg')}
        />
      </section>

      <ExtensionStepsSection />
      <FlightDealDiscoverySection />
      <SiteFooterSection />
    </main>
  );
}
