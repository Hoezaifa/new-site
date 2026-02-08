import Image from "next/image"

const logos = [
  { src: "/images/logos/Asset 1.png", name: " " },
  { src: "/images/logos/Asset 2.png", name: " " },
  { src: "/images/logos/Asset 3.png", name: " " },
  { src: "/images/logos/Asset 4.png", name: " " },
  { src: "/images/logos/Asset 5.png", name: " " },
  { src: "/images/logos/Asset 6.png", name: " " },
  { src: "/images/logos/Asset 7.png", name: " " },
  { src: "/images/logos/Asset 8.png", name: " " },
  { src: "/images/logos/Asset 9.png", name: " " },
  { src: "/images/logos/Asset 10.png", name: " " },
  { src: "/images/logos/Asset 11.png", name: " " },
  { src: "/images/logos/Asset 12.png", name: " " },
]

export default function LogoFolioSection() {
  return (
    <section id="work" className="bg-[#0A0A0A] px-6 py-16 lg:px-16 lg:py-24">
      <div className="mx-auto max-w-7xl">
        {/* Section header */}
        <div className="mb-12 flex items-end gap-4">
          <span className="font-display text-7xl leading-none text-[#FF6B00]/20 md:text-8xl">
            01
          </span>
          <div>
            <h2 className="font-display text-3xl uppercase text-white md:text-5xl">
              Logo Folio
            </h2>
            <p className="mt-1 text-neutral-400">
              A collection of brand identities crafted for diverse clients
            </p>
          </div>
        </div>

        {/* Logo grid: 4 cols desktop, 3 tablet, 2 mobile */}
        <div className="grid grid-cols-2 gap-0 md:grid-cols-3 lg:grid-cols-4">
          {logos.map((logo) => (
            <div
              key={logo.name}
              className="group relative aspect-square border-4 border-black bg-[#111111] transition-colors hover:bg-[#1a1a1a]"
            >
              <Image
                src={logo.src || "/placeholder.svg"}
                alt={`${logo.name} logo design by Huzaifa Riaz`}
                fill
                className="object-contain p-6"
              />
              {/* Hover overlay */}
              <div className="absolute inset-0 flex items-end bg-black/80 p-4 opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                <span className="font-display text-sm uppercase tracking-wider text-[#FF6B00]">
                  {logo.name}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
