import { asset } from '@/lib/utils';

const steps = [
  { number: 'Step 1', title: 'Install the extension',      type: 'extension' as const },
  { number: 'Step 2', title: 'Search flights like normal', type: 'flight-search' as const },
  { number: 'Step 3', title: 'We pop up when it matters',  type: 'notification' as const },
];

const flightLocations = [
  { label: 'FROM', location: 'London' },
  { label: 'TO',   location: 'New York' },
];

export function ExtensionStepsSection() {
  return (
    <section
      aria-labelledby="extension-steps-heading"
      className="flex w-full flex-col items-center gap-10 self-stretch px-5 py-10 sm:px-10 lg:px-20"
    >
      <header className="flex max-w-[656px] flex-col items-center gap-4 text-center">
        <h2
          id="extension-steps-heading"
          className="text-[32px] font-semibold leading-[40px] tracking-[-1.28px] text-[#0d0d12] sm:text-[40px] sm:leading-[48px] sm:tracking-[-1.6px]"
          style={{ fontFamily: "'Plus Jakarta Sans', Helvetica" }}
        >
          <span className="text-blue-600">3 Steps.</span> You don&apos;t have to
          do anything
        </h2>
        <p
          className="max-w-[656px] text-base font-normal leading-6 text-[#666666]"
          style={{ fontFamily: "'Inter', Helvetica" }}
        >
          Install once. Then search flights like you normally would. STOP runs
          in the background and speaks up only when it finds something worth
          your attention.
        </p>
      </header>

      <div className="grid w-full max-w-[1254px] grid-cols-1 justify-items-center gap-[30px] lg:grid-cols-3">
        {steps.map((step) => (
          <div
            key={step.number}
            className="h-[376px] w-full max-w-[398px] overflow-hidden rounded-[15px] border-0 bg-white p-0"
          >
            {/* Card header */}
            <div className="p-10 pb-0">
              <p
                className="text-base font-medium leading-normal text-blue-600"
                style={{ fontFamily: "'Plus Jakarta Sans', Helvetica" }}
              >
                {step.number}
              </p>
              <h3
                className="mt-2 text-2xl font-medium leading-normal tracking-[-0.48px] text-black"
                style={{ fontFamily: "'Plus Jakarta Sans', Helvetica" }}
              >
                {step.title}
              </h3>
            </div>

            {/* Card content */}
            <div className="p-0">
              {step.type === 'extension' && (
                <div className="relative mx-auto mt-[27px] h-[253px] w-64">
                  <img
                    className="absolute inset-0 h-[253px] w-64 bg-blend-multiply"
                    alt="Chrome extension listing"
                    src={asset('/figmaAssets/image-74.png')}
                  />
                  <div className="relative m-2 inline-flex items-center justify-center gap-2 rounded-[5px] bg-white">
                    <div className="inline-flex items-center justify-center gap-[6.63px] rounded-lg bg-[#f8f7f4] p-2">
                      <img
                        className="h-5 w-5 object-cover"
                        alt="Extension icon"
                        src={asset('/figmaAssets/image-49-2.png')}
                      />
                    </div>
                    <span
                      className="pr-2 text-xs font-semibold leading-[18px] tracking-[1.2px] text-black"
                      style={{ fontFamily: "'Inter', Helvetica" }}
                    >
                      CHROME EXTENSION
                    </span>
                  </div>
                </div>
              )}

              {step.type === 'flight-search' && (
                <div className="relative mx-auto mt-10 h-[183px] w-[318px]">
                  <img
                    className="absolute left-[25px] top-[38px] z-0 h-[110px] w-1.5"
                    alt=""
                    aria-hidden="true"
                    src={asset('/figmaAssets/vector-5.svg')}
                  />
                  <div className="relative z-10 flex flex-col gap-[17px]">
                    {flightLocations.map((loc, index) => (
                      <div
                        key={loc.label}
                        className="relative flex h-[78px] w-[318px] flex-col justify-center gap-[6.03px] rounded-[50px] border border-dashed border-[#bbbbbb] py-[18px] pl-[50px] pr-[35px]"
                      >
                        <span
                          className="text-[10.6px] font-semibold leading-normal tracking-[1.06px] text-black"
                          style={{ fontFamily: "'Inter', Helvetica" }}
                        >
                          {loc.label}
                        </span>
                        <span
                          className="text-[18.1px] font-semibold leading-normal tracking-[-0.72px] text-black"
                          style={{ fontFamily: "'Plus Jakarta Sans', Helvetica" }}
                        >
                          {loc.location}
                        </span>
                        <span className="absolute left-[19px] top-[31px] h-[19px] w-[19px] rounded-[9.57px] bg-[#f7f7f7]" />
                        <img
                          className={`absolute h-9 w-9 ${index === 0 ? 'left-[262px] top-[21px]' : 'left-[261px] top-[21px]'}`}
                          alt=""
                          aria-hidden="true"
                          src={asset('/figmaAssets/frame-1618868608.svg')}
                        />
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {step.type === 'notification' && (
                <div className="mt-[23px] w-full">
                  <img
                    className="h-[269px] w-full object-cover"
                    alt="STOP extension fare notification"
                    src={asset('/figmaAssets/2676f5a9-2b6d-408b-a0ac-281bf525e6ab-1.png')}
                  />
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
