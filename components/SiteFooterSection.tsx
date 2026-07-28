import { asset } from '@/lib/utils';

const footerColumns = [
  {
    title: 'Product',
    links: [
      { label: 'Snap a ticket',    highlighted: false },
      { label: 'Layover Tours',    highlighted: false },
      { label: 'Micro-Vacations',  highlighted: false },
      { label: 'FOGO Club',        highlighted: true  },
      { label: 'Chrome Widget',    highlighted: false },
      { label: 'Deal Alerts',      highlighted: false },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'About Us',  highlighted: false },
      { label: 'Press',     highlighted: false },
      { label: 'Blog',      highlighted: false },
      { label: 'Partners',  highlighted: false },
    ],
  },
  {
    title: 'Support',
    links: [
      { label: 'Help Center',    highlighted: false },
      { label: 'Luggage Policy', highlighted: false },
      { label: 'Cancellations',  highlighted: false },
      { label: 'Refund Policy',  highlighted: false },
      { label: 'Trust & Safety', highlighted: false },
    ],
  },
] as const;

const legalLinks = ['Privacy Policy', 'Terms of Service', 'Security', 'Cookies'] as const;

export function SiteFooterSection() {
  return (
    <footer className="flex w-full flex-col items-center justify-center gap-2.5 px-4 py-0 sm:px-10">
      <div className="w-full rounded-[25px] bg-white">
        <div className="flex flex-col gap-5 px-6 pb-5 pt-10 sm:px-10">

          {/* Top row */}
          <div className="flex flex-col justify-between gap-12 xl:flex-row xl:items-start">

            {/* Brand + newsletter */}
            <section className="flex flex-col items-start gap-6" aria-label="StopOverWorld newsletter">
              <div className="flex flex-col items-start gap-2">
                <div className="flex items-center justify-center gap-2">
                  <img className="h-10 w-10" alt="STOP logo" src={asset('/figmaAssets/logo.svg')} />
                  <span
                    className="mt-[-0.91px] text-[32px] font-bold leading-[normal] tracking-[-1.60px] text-[#0d0d12]"
                    style={{ fontFamily: "'Plus Jakarta Sans', Helvetica" }}
                  >
                    STOP
                  </span>
                </div>
                <p
                  className="text-base font-normal leading-6 tracking-[0] text-[#666666]"
                  style={{ fontFamily: "'Inter', Helvetica" }}
                >
                  The stopover was always a holiday. We just built the tool to prove it.
                </p>
              </div>

              {/* Email form */}
              <form className="flex h-[68px] w-full max-w-[364.96px] items-center justify-between overflow-hidden rounded-[45.62px] bg-[#f8f7f4] py-3 pl-6 pr-3">
                <input
                  aria-label="Email address"
                  className="h-auto min-w-0 flex-1 border-0 bg-transparent p-0 text-[14.6px] font-medium tracking-[-0.58px] text-[#0d0d12] placeholder:text-[#aaaaaa] outline-none"
                  placeholder="your@email.com"
                  type="email"
                  style={{ fontFamily: "'Plus Jakarta Sans', Helvetica" }}
                />
                <button
                  className="shrink-0 rounded-[911.5px] bg-blue-600 px-6 pb-3.5 pt-3 text-[14.6px] font-medium leading-[normal] tracking-[-0.58px] text-[#f8f7f4] hover:bg-blue-700 transition-colors border-0 cursor-pointer"
                  type="submit"
                  style={{ fontFamily: "'Plus Jakarta Sans', Helvetica" }}
                >
                  Send me deals
                </button>
              </form>
            </section>

            {/* Link columns */}
            <nav
              className="grid grid-cols-2 gap-x-10 gap-y-10 sm:grid-cols-4 sm:gap-x-14 xl:gap-y-0"
              aria-label="Footer navigation"
            >
              {footerColumns.map((col) => (
                <section key={col.title} className="flex flex-col items-start gap-5">
                  <h2
                    className="mt-[-0.91px] text-xl font-medium leading-[normal] tracking-[-0.80px] text-black"
                    style={{ fontFamily: "'Plus Jakarta Sans', Helvetica" }}
                  >
                    {col.title}
                  </h2>
                  <ul className="flex flex-col items-start gap-[14.33px]">
                    {col.links.map((link) => (
                      <li key={link.label}>
                        <button
                          className={`h-auto p-0 border-0 bg-transparent cursor-pointer text-sm font-normal leading-[normal] tracking-[0] ${
                            link.highlighted
                              ? 'font-semibold tracking-[-0.28px] text-[#d4a853] hover:text-[#b98a35]'
                              : 'text-[#666666] hover:text-[#0d0d12]'
                          } transition-colors`}
                          type="button"
                          style={{
                            fontFamily: link.highlighted
                              ? "'Inter', Helvetica"
                              : "'Inter', Helvetica",
                            fontWeight: link.highlighted ? 600 : 400,
                          }}
                        >
                          {link.label}
                        </button>
                      </li>
                    ))}
                  </ul>
                </section>
              ))}

              {/* Contact column */}
              <section className="flex flex-col items-start gap-5">
                <h2
                  className="mt-[-0.91px] text-xl font-medium leading-[normal] tracking-[-0.80px] text-black"
                  style={{ fontFamily: "'Plus Jakarta Sans', Helvetica" }}
                >
                  Contact
                </h2>
                <address className="flex flex-col items-start gap-[14.33px] not-italic">
                  <button
                    className="h-auto p-0 border-0 bg-transparent cursor-pointer text-sm font-normal leading-[normal] tracking-[0] text-[#666666] hover:text-[#0d0d12] transition-colors"
                    type="button"
                    style={{ fontFamily: "'Inter', Helvetica" }}
                  >
                    Email:&nbsp;<span className="underline">hello@stopoverworld.com</span>
                  </button>
                  <p
                    className="text-sm font-normal leading-[normal] tracking-[0] text-[#666666]"
                    style={{ fontFamily: "'Inter', Helvetica" }}
                  >
                    Phone: +91 0123456789
                  </p>
                </address>
                <img
                  className="flex-none"
                  alt="Social links"
                  src={asset('/figmaAssets/frame-1618868659.svg')}
                />
              </section>
            </nav>
          </div>

          {/* Large brand image */}
          <img
            className="h-[537.66px] w-full object-cover"
            alt="STOP brand"
            src={asset('/figmaAssets/image-84.png')}
          />

          {/* Legal row */}
          <div
            className="flex flex-col gap-5 text-base font-normal leading-[normal] tracking-[0] text-[#999999] sm:flex-row sm:items-start sm:justify-between"
            style={{ fontFamily: "'Plus Jakarta Sans', Helvetica" }}
          >
            <p>© StopOverWorld. All Rights Reserved.</p>
            <nav aria-label="Legal navigation">
              <ul className="flex flex-wrap items-center gap-x-[38.21px] gap-y-3">
                {legalLinks.map((link) => (
                  <li key={link}>
                    <button
                      className="h-auto p-0 border-0 bg-transparent cursor-pointer text-base font-normal leading-[normal] tracking-[0] text-[#999999] hover:text-[#666666] transition-colors"
                      type="button"
                    >
                      {link}
                    </button>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </div>
      </div>
    </footer>
  );
}
