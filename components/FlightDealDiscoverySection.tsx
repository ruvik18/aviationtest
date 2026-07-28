import { asset } from '@/lib/utils';

export function FlightDealDiscoverySection() {
  return (
    <section className="flex w-full self-stretch flex-col items-start gap-2.5 px-5 py-0 sm:px-10 lg:px-20">
      <div className="w-full rounded-[25px] bg-blue-600 overflow-hidden">
        {/* Header */}
        <header className="flex flex-col items-center justify-center gap-4 px-5 pt-10 text-center">
          {/* Badge */}
          <div className="inline-flex items-center justify-center gap-2 rounded-[5px]">
            <div className="inline-flex items-center gap-[6.63px] rounded-[9.95px] bg-[#f8f7f4] p-[7.96px]">
              <img
                className="h-[26.52px] w-[26.52px] object-cover"
                alt="Chrome icon"
                src={asset('/figmaAssets/image-49-2.png')}
              />
            </div>
            <span
              className="whitespace-nowrap text-sm font-semibold leading-[21px] tracking-[1.4px] text-[#f8f7f4]"
              style={{ fontFamily: "'Inter', Helvetica" }}
            >
              CHROME EXTENSION
            </span>
          </div>

          {/* Title + description */}
          <div className="flex flex-col items-center gap-4">
            <h2
              className="w-full max-w-[446.43px] text-[32px] font-semibold leading-[38px] tracking-[-1.28px] text-[#f8f7f4] sm:text-[40px] sm:leading-[48px] sm:tracking-[-1.6px]"
              style={{ fontFamily: "'Plus Jakarta Sans', Helvetica" }}
            >
              Find better deals while your search elsewhere.
            </h2>
            <p
              className="w-full max-w-[656.26px] text-sm font-normal leading-5 text-[#ffffff99] sm:text-base sm:leading-6"
              style={{ fontFamily: "'Inter', Helvetica" }}
            >
              On Skyscanner or Google Flights? STOP watches for better deals with layovers. When
              found, we notify you. One click and you&apos;re on STOP with loaded results.
            </p>
          </div>

          {/* CTA button */}
          <button
            type="button"
            className="flex items-center gap-4 h-auto overflow-hidden rounded-[50px] bg-[#f8f7f4] py-3 pl-6 pr-3 text-[#0d0d12] hover:bg-[#ede9e4] transition-colors border-0 cursor-pointer"
          >
            <span
              className="pb-0.5 text-base font-medium leading-normal tracking-[-0.64px]"
              style={{ fontFamily: "'Plus Jakarta Sans', Helvetica" }}
            >
              Add to Chrome
            </span>
            <img alt="" src={asset('/figmaAssets/frame-1618868608.svg')} />
          </button>
        </header>

        {/* Preview image — full-width, flush to bottom */}
        <div className="mt-8 flex w-full justify-center">
          <img
            className="block w-full max-w-[1039.56px]"
            alt="STOP extension UI preview"
            src={asset('/figmaAssets/2676f5a9-2b6d-408b-a0ac-281bf525e6ab-1-1.png')}
          />
        </div>
      </div>
    </section>
  );
}
