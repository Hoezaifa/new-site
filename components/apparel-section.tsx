import Image from "next/image"

export default function ApparelSection() {
  return (
    <section className="bg-[#0A0A0A] px-6 py-24 lg:px-16 lg:py-32">
      <div className="mx-auto max-w-7xl">
        
        {/* Section header */}
        <div className="mb-16 flex items-end gap-4">
          <span className="font-display text-7xl leading-none text-[#FF6B00]/20 md:text-8xl">
            04
          </span>
          <div>
            <h2 className="font-display text-3xl uppercase text-white md:text-5xl">
              Apparel &amp; Mockups
            </h2>
            <p className="mt-1 text-neutral-400">
              Custom tees, hoodies, and merchandise designs
            </p>
          </div>
        </div>

        {/* Full Natural Image Display */}
        <div className="border-4 border-black bg-[#111111] p-6 shadow-[12px_12px_0px_0px_rgba(0,0,0,1)]">
          <Image
            src="/images/apparel/mockups-showcase.jpg"
            alt="Apparel and merchandise mockup designs by Huzaifa Riaz"
            width={1600}
            height={2000}
            className="w-full h-auto"
          />
        </div>

      </div>
    </section>
  )
}