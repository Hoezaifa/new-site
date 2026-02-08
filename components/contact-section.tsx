export default function ContactSection() {
  return (
    <section id="contact" className="bg-[#0A0A0A] px-6 py-32 lg:px-16">
      <div className="mx-auto max-w-7xl">

        {/* Big CTA Card */}
        <div className="border-4 border-black bg-[#111111] p-12 text-center shadow-[14px_14px_0px_0px_#FF6B00] lg:p-20">

          <h2 className="font-display text-4xl uppercase text-white md:text-6xl lg:text-7xl">
            LET’S WORK{" "}
            <span className="text-[#FF6B00]">TOGETHER!</span>
          </h2>

          <p className="mx-auto mt-8 max-w-3xl text-lg leading-relaxed text-neutral-400">
            Have a project in mind or want to collaborate? I’d love to hear
            from you. Let’s create something amazing.
          </p>

          {/* Contact Details */}
          <div className="mt-12 flex flex-wrap items-center justify-center gap-10">

            {/* Email */}
            <a
              href="mailto:huzaifariaz1234@gmail.com"
              className="flex items-center gap-3 text-white transition-colors hover:text-[#FF6B00]"
            >
              <svg
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <rect width="20" height="16" x="2" y="4" rx="2" />
                <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
              </svg>
              <span className="text-sm font-bold">
                huzaifariaz1234@gmail.com
              </span>
            </a>

            {/* WhatsApp */}
            <a
              href="https://wa.me/923272487127"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 text-white transition-colors hover:text-[#FF6B00]"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="currentColor"
                className="h-5 w-5"
              >
                <path d="M12 2a10 10 0 00-8.5 15.5L2 22l4.7-1.4A10 10 0 1012 2zm0 18a8 8 0 01-4.3-1.3l-.3-.2-2.8.8.8-2.7-.2-.3A8 8 0 1112 20zm4.3-5.6c-.2-.1-1.3-.6-1.5-.7-.2-.1-.3-.1-.4.1s-.5.7-.6.8c-.1.1-.2.1-.4 0s-.8-.3-1.5-1c-.6-.5-1-1.2-1.1-1.4-.1-.2 0-.3.1-.4.1-.1.2-.2.3-.3.1-.1.1-.2.2-.3.1-.1 0-.2 0-.3s-.4-1-.6-1.3c-.2-.4-.4-.3-.6-.3h-.5c-.2 0-.3 0-.5.2s-.7.7-.7 1.6.7 1.8.8 2 .1.3.3.4c.2.2 1.3 2 3.3 2.8.5.2.9.3 1.2.4.5.2 1 .1 1.4.1.4-.1 1.3-.5 1.5-1 .2-.5.2-.9.1-1z" />
              </svg>
              <span className="text-sm font-bold">
                +92 327 2487127
              </span>
            </a>
          </div>

          {/* CTA Button */}
          <a
            href="mailto:huzaifariaz1234@gmail.com"
            className="mt-12 inline-block border-4 border-black bg-[#FF6B00] px-14 py-5 font-display text-sm uppercase tracking-wider text-black shadow-[8px_8px_0px_0px_rgba(255,255,255,0.15)] transition-all duration-150 hover:translate-x-[3px] hover:translate-y-[3px] hover:shadow-[5px_5px_0px_0px_rgba(255,255,255,0.15)] active:scale-95"
          >
            Get In Touch
          </a>

        </div>

        {/* Footer Credit */}
        <div className="mt-16 border-t-4 border-black pt-10 text-center">
          <p className="font-display text-xs uppercase tracking-[0.3em] text-neutral-500">
            Designed &amp; Developed by Huzaifa Riaz — 2025
          </p>
        </div>

      </div>
    </section>
  )
}