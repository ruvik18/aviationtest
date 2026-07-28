import { asset } from '@/lib/utils';

const dealFeatures = ['Flight Included', 'Tour from ₹2,400', '4.8'];

export function ChromeExtensionHeroSection() {
  return (
    <section className="w-full px-5">
      <div className="flex h-[854px] w-full flex-col items-center gap-10 overflow-hidden rounded-[40px] bg-[linear-gradient(180deg,rgba(248,247,244,0)_25%,rgba(208,222,251,1)_80%,rgba(255,255,255,1)_100%)] px-5 pt-0 sm:px-10 lg:px-20">

        {/* Header text + CTA */}
        <header className="flex flex-col items-center gap-6">
          {/* Badge */}
          <div className="inline-flex items-center justify-center gap-2 rounded-[5px]">
            <div className="inline-flex items-center gap-[6.63px] rounded-[9.95px] bg-[#f8f7f4] p-[7.96px]">
              <img
                className="h-[26.52px] w-[26.52px] object-cover"
                alt="Chrome Extension icon"
                src={asset('/figmaAssets/image-49-2.png')}
              />
            </div>
            <p
              className="text-sm font-semibold leading-[21px] tracking-[1.4px] text-black"
              style={{ fontFamily: "'Inter', Helvetica" }}
            >
              CHROME EXTENSION
            </p>
          </div>

          {/* Headline */}
          <div className="flex flex-col items-center gap-4">
            <h1
              className="text-center text-[34px] font-semibold leading-[42px] tracking-[-1.36px] sm:text-[50px] sm:leading-[60px] sm:tracking-[-2px]"
              style={{ fontFamily: "'Plus Jakarta Sans', Helvetica" }}
            >
              <span className="tracking-[-1px] text-blue-600">Never miss</span>
              <span className="tracking-[-1px] text-[#0d0d12]">
                {' '}a cheap layover
                <br />wherever you search.
              </span>
            </h1>
            <p
              className="text-center text-sm font-normal leading-5 tracking-[0] text-[#666666] sm:text-base sm:leading-6"
              style={{ fontFamily: "'Inter', Helvetica" }}
            >
              STOP watches flights on 100+ travel sites and notifies you
              <br />
              when a better layover deal is found.
            </p>
          </div>

          {/* CTA Button */}
          <button
            type="button"
            className="flex items-center h-auto rounded-[50px] bg-blue-600 py-3 pl-6 pr-3 text-base font-medium tracking-[-0.64px] text-white hover:bg-blue-700 transition-colors border-0 cursor-pointer gap-4"
            style={{ fontFamily: "'Plus Jakarta Sans', Helvetica" }}
          >
            <span>Add to Chrome</span>
            <img
              className="shrink-0"
              alt=""
              aria-hidden="true"
              src={asset('/figmaAssets/frame-1618868608.svg')}
            />
          </button>
        </header>

        {/* Hero browser preview */}
        <div className="w-full max-w-[1037.5px] rounded-[50px] bg-[#2563eb1a] p-3 backdrop-blur-sm sm:p-5">
          <div className="relative mx-auto h-[786px] w-[997.5px] origin-top scale-[0.5] sm:scale-[0.7] lg:scale-100">
            {/* Main browser screenshot card */}
            <div className="absolute left-0.5 top-0 h-[786px] w-[996px] overflow-hidden rounded-[37.5px] border-0 bg-white">
              <img
                className="h-[459.56px] w-[996px]"
                alt="Flight search screenshot"
                src={asset('/figmaAssets/screenshot-2026-05-02-at-3-27-20-pm-1.png')}
              />
            </div>

            {/* Blue overlay + popup */}
            <div className="absolute left-0 top-[162px] h-[552px] w-[993px]">
              <div className="absolute left-[-22px] top-[150px] h-[17px] w-[1051px] rounded-t-[37.5px] bg-blue-600" />
              <div className="absolute left-[-22px] top-[165px] h-[487px] w-[1051px] bg-[linear-gradient(180deg,rgba(37,99,235,0.34)_0%,rgba(37,99,235,0)_100%)]" />
              <div className="absolute left-1/2 top-[117px] inline-flex -translate-x-1/2 items-center justify-center rounded-[75px] bg-blue-600 px-10 py-6">
                <p
                  className="whitespace-nowrap text-center text-2xl font-semibold leading-9 tracking-[-0.48px] text-white"
                  style={{ fontFamily: "'Plus Jakarta Sans', Helvetica" }}
                >
                  Stop Found a better deal
                </p>
              </div>
            </div>

            {/* Deal card */}
            <div className="absolute left-[69px] top-[437px] h-[287px] w-[864px] overflow-hidden rounded-[19.63px] border-0 bg-white">
              <div className="relative h-full">
                <div className="absolute left-11 top-[47px] flex flex-col items-start gap-[22.23px]">
                  <p
                    className="text-[20.7px] font-semibold leading-normal tracking-[-0.83px] text-black"
                    style={{ fontFamily: "'Plus Jakarta Sans', Helvetica" }}
                  >
                    Stop found a better deal
                  </p>
                  <p
                    className="w-[402.01px] text-[41.1px] font-semibold leading-normal tracking-[-1.64px] text-black"
                    style={{ fontFamily: "'Plus Jakarta Sans', Helvetica" }}
                  >
                    Delhi to San Fransisco
                  </p>
                </div>

                <div className="absolute left-[663px] top-14 flex w-[179px] flex-col items-center gap-[26.17px]">
                  <div className="flex w-[159.63px] flex-col items-center gap-[15.7px]">
                    <p
                      className="text-center text-[26.2px] font-semibold leading-[34px] tracking-[-1.05px] text-[#a2a2a2] line-through"
                      style={{ fontFamily: "'Plus Jakarta Sans', Helvetica" }}
                    >
                      ₹34,600
                    </p>
                    <p
                      className="whitespace-nowrap text-[39.3px] font-semibold leading-[34px] tracking-[-1.57px] text-[#0d0d12]"
                      style={{ fontFamily: "'Plus Jakarta Sans', Helvetica" }}
                    >
                      ₹28,400
                    </p>
                  </div>
                  <div className="flex w-full items-center justify-center rounded-[1307.12px] bg-[#2563eb1a] py-[13.08px] pl-[26.17px] pr-[31.4px]">
                    <p
                      className="text-[20.9px] leading-normal tracking-[-0.84px]"
                      style={{ fontFamily: "'Plus Jakarta Sans', Helvetica" }}
                    >
                      <span className="font-medium tracking-[-0.18px] text-blue-600">Save </span>
                      <span className="font-bold tracking-[-0.18px] text-blue-600">₹6,200</span>
                    </p>
                  </div>
                </div>

                <div className="absolute left-11 top-[182px] inline-flex items-center gap-[11.86px]">
                  {dealFeatures.map((feature) => (
                    <span
                      key={feature}
                      className="inline-flex items-center justify-center rounded-[7.41px] bg-[#f8f7f4] px-[23.71px] py-[8.89px] text-[17.8px] font-semibold leading-[26.7px] tracking-[0] text-[#0d0d12]"
                      style={{ fontFamily: "'Inter', Helvetica" }}
                    >
                      {feature}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
