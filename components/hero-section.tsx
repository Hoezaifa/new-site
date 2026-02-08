import Image from "next/image"

export default function HeroSection() {
  return (
    <section className="relative bg-[#0A0A0A] px-6 py-16 lg:px-16 lg:py-24">
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-12 lg:flex-row lg:items-start lg:gap-16">
        {/* Left - Text Content */}
        <div className="flex flex-1 flex-col gap-6">
          <p className="font-display text-sm uppercase tracking-[0.3em] text-[#FF6B00]">
            Portfolio 2025
          </p>

          <h1 className="font-display text-6xl uppercase leading-[0.9] text-white md:text-8xl lg:text-[120px]">
            Huzaifa
            <br />
            <span className="text-[#FF6B00]">Riaz</span>
          </h1>

          <p className="max-w-md text-lg leading-relaxed text-neutral-400">
            Graphics &amp; UI/UX Designer based in Karachi. Turning bold ideas into pixel-perfect realities.
          </p>

          <div className="flex flex-wrap gap-4">
            <a
              href="#work"
              className="border-4 border-black bg-[#FF6B00] px-8 py-4 font-display text-sm uppercase tracking-wider text-black shadow-[6px_6px_0px_0px_rgba(255,255,255,0.15)] transition-all hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[4px_4px_0px_0px_rgba(255,255,255,0.15)]"
            >
              View My Work
            </a>
            <a
              href="#contact"
              className="border-4 border-white bg-transparent px-8 py-4 font-display text-sm uppercase tracking-wider text-white transition-all hover:bg-white hover:text-black"
            >
              Contact Me
            </a>
          </div>

          {/* Quick stats */}
          <div className="mt-4 flex gap-8">
            {[
              { num: "7+", label: "Years Exp." },
              { num: "50+", label: "Projects" },
              { num: "12+", label: "Logos" },
            ].map((stat) => (
              <div key={stat.label}>
                <span className="font-display text-3xl text-[#FF6B00]">
                  {stat.num}
                </span>
                <p className="text-xs uppercase tracking-wider text-neutral-500">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Right - Portrait */}
        <div className="flex-shrink-0">
          <div className="relative border-4 border-black shadow-[10px_10px_0px_0px_#FF6B00]">
            <Image
              src="/hero.png"
              alt="Huzaifa Riaz - Graphic and UI/UX Designer"
              width={420}
              height={520}
              className="block h-[400px] w-[320px] object-cover md:h-[520px] md:w-[420px]"
              priority
            />
          </div>
        </div>
      </div>
    </section>
  )
}
