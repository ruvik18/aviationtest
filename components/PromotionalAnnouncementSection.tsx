import { asset } from '@/lib/utils';

const navigationItems = [
  'How it Works',
  'Destinations',
  'Layover Tours',
  'Micro Vacations',
];

function ChevronDown() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="text-[#0d0d12]"
      aria-hidden="true"
    >
      <path d="M6 9l6 6 6-6" />
    </svg>
  );
}

export function PromotionalAnnouncementSection() {
  return (
    <header className="flex w-full flex-col gap-[25px]">
      {/* Promo banner */}
      <section
        aria-label="Promotional announcement"
        className="flex min-h-[44px] w-full items-center justify-center gap-2 bg-blue-600 px-6 py-3 text-[#f8f7f4]"
      >
        <img
          className="h-5 w-5 shrink-0"
          alt="Ticket"
          src={asset('/figmaAssets/ticket-01.svg')}
        />
        <p
          className="text-center text-base font-normal tracking-[-0.1px] leading-[normal]"
          style={{ fontFamily: "'Plus Jakarta Sans', Helvetica" }}
        >
          <span className="font-medium">
            Get best layover packages starting at&nbsp;&nbsp;
          </span>
          <span className="font-semibold">₹9,999</span>
        </p>
      </section>

      {/* Nav bar */}
      <div className="w-full px-10">
        <div className="flex min-h-[88px] w-full items-center justify-between rounded-full border border-solid border-[#e8e4de] py-5 pl-[30px] pr-5">
          {/* Logo */}
          <a
            href="#top"
            aria-label="Stop Over World home"
            className="flex shrink-0 flex-col items-center justify-center pb-1"
          >
            <span
              className="mt-[-1px] text-3xl font-extrabold leading-[normal] tracking-[-1.5px] text-blue-600"
              style={{ fontFamily: "'Plus Jakarta Sans', Helvetica" }}
            >
              STOP
            </span>
            <span
              className="-mt-1.5 text-[10px] font-normal leading-[normal] tracking-[1px] text-[#0d0d12]"
              style={{ fontFamily: "'Plus Jakarta Sans', Helvetica" }}
            >
              OVER WORLD
            </span>
          </a>

          {/* Nav links */}
          <nav
            aria-label="Primary navigation"
            className="mx-6 flex min-w-0 items-center justify-center gap-[30px]"
          >
            {navigationItems.map((label) => (
              <button
                key={label}
                type="button"
                className="flex shrink-0 items-center gap-1 bg-transparent p-0 border-0 cursor-pointer"
              >
                <span
                  className="text-base font-semibold leading-[normal] tracking-[-0.64px] text-[#0d0d12]"
                  style={{ fontFamily: "'Plus Jakarta Sans', Helvetica" }}
                >
                  {label}
                </span>
                <ChevronDown />
              </button>
            ))}
            <button
              type="button"
              className="shrink-0 bg-transparent border-0 p-0 cursor-pointer text-base font-bold leading-[normal] tracking-[-0.64px] text-[#d4a853]"
              style={{ fontFamily: "'Plus Jakarta Sans', Helvetica" }}
            >
              FOGO Club
            </button>
          </nav>

          {/* Auth buttons */}
          <div className="flex shrink-0 items-center gap-6">
            <button
              type="button"
              className="bg-transparent border-0 p-0 cursor-pointer text-base font-medium leading-[normal] tracking-[-0.64px] text-[#0d0d12]"
              style={{ fontFamily: "'Plus Jakarta Sans', Helvetica" }}
            >
              Log In
            </button>
            <button
              type="button"
              className="rounded-full bg-blue-600 px-6 pb-3.5 pt-3 text-base font-medium leading-[normal] tracking-[-0.64px] text-[#f8f7f4] border-0 cursor-pointer hover:bg-blue-700 transition-colors"
              style={{ fontFamily: "'Plus Jakarta Sans', Helvetica" }}
            >
              Join Free
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
