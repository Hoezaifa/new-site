import Image from "next/image"

const posters = [
  {
    src: "/images/posters/gangs-of-smiu.jpg",
    title: "Gangs of SMIU",
    subtitle: "Film Poster",
    client: "SMIU Arts Society",
    description:
      "Applied film-poster conventions with dramatic composition, layered textures, and balanced typography to create intrigue and polish.",
  },
  {
    src: "/images/posters/underdawg.jpg",
    title: "UNDERDAWG",
    subtitle: "Thumbnail Design",
    client: "Ibte (Rapper)",
    description:
      "Focused on simple but impactful elements, using strong background visuals to give space for the artist's presence and name.",
  },
  {
    src: "/images/posters/saucy-thumbnail.jpg",
    title: "Saucy",
    subtitle: "Thumbnail Design",
    client: "Qalamdaan Records",
    description:
      "Designed two contrasting options: one with a bold, dark, high-contrast style and another with a clean, bright aesthetic. Both maintained strong typography.",
  },
  {
    src: "/images/posters/saucy-chrome.jpg",
    title: "Saucy Chrome",
    subtitle: "Typography Design",
    client: "Qalamdaan Records",
    description:
      "Custom metallic typography treatment drawing from gothic influences but giving it a sleek polish for a premium and edgy look.",
  },
]

export default function PostersSection() {
  return (
    <section className="bg-[#0A0A0A] px-6 py-16 lg:px-16 lg:py-24">
      <div className="mx-auto max-w-7xl">
        {/* Section header */}
        <div className="mb-12 flex items-end gap-4">
          <span className="font-display text-7xl leading-none text-[#FF6B00]/20 md:text-8xl">
            02
          </span>
          <div>
            <h2 className="font-display text-3xl uppercase text-white md:text-5xl">
              Posters &amp; Thumbnails
            </h2>
            <p className="mt-1 text-neutral-400">
              Cinematic posters and bold digital thumbnails
            </p>
          </div>
        </div>

        {/* Poster cards */}
        <div className="flex flex-col gap-12">
          {posters.map((poster, index) => (
            <div
              key={poster.title}
              className={`flex flex-col gap-0 border-4 border-black bg-[#111111] shadow-[10px_10px_0px_0px_rgba(0,0,0,1)] lg:flex-row ${
                index % 2 === 1 ? "lg:flex-row-reverse" : ""
              }`}
            >
              {/* Image container */}
              <div className="relative aspect-[4/3] w-full lg:w-3/5">
                <Image
                  src={poster.src || "/placeholder.svg"}
                  alt={`${poster.title} - ${poster.subtitle} by Huzaifa Riaz`}
                  fill
                  className="object-contain"
                />
              </div>

              {/* Info panel */}
              <div className="flex flex-col justify-center gap-4 p-6 lg:w-2/5 lg:p-10">
                <span className="font-display text-xs uppercase tracking-[0.3em] text-[#FF6B00]">
                  {poster.subtitle}
                </span>
                <h3 className="font-display text-3xl uppercase text-white md:text-4xl">
                  {poster.title}
                </h3>
                <p className="text-sm font-bold text-[#FF6B00]">
                  Client: {poster.client}
                </p>
                <p className="leading-relaxed text-neutral-400">
                  {poster.description}
                </p>
                <div className="mt-2 h-1 w-16 bg-[#FF6B00]" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
