import Image from "next/image"

const projects = [
  {
    src: "/images/uiux/autism-detection-app.jpg",
    title: "Autism Detection App",
    year: "2024",
    type: "Healthcare Mobile App",
    description:
      "A screening-focused mobile application designed to assist early autism detection through structured questionnaires, behavioral analysis, and result dashboards. Built with clarity, accessibility, and parent-friendly interaction patterns.",
    tags: ["UI Design", "UX Research", "Healthcare UX"],
  },
  {
    src: "/images/uiux/seedhe-maut-player.jpg",
    title: "Seedhe Maut Music Player",
    year: "2024",
    type: "Music Streaming App",
    description:
      "A bold, immersive music player experience inspired by Seedhe Maut’s aesthetic. Dark UI, strong typography, and fluid navigation patterns built for modern listeners and fan engagement.",
    tags: ["UI Design", "Interaction Design", "Prototyping"],
  },
  {
    src: "/images/uiux/deez-prints-site.jpg",
    title: "Deez Prints",
    year: "2024",
    type: "E-Commerce Website",
    description:
      "A modern e-commerce platform for a creative apparel brand. Focused on strong visual storytelling, smooth product browsing, and conversion-driven user flows.",
    tags: ["Web Design", "E-Commerce", "Brand Strategy"],
  },
]

export default function UiUxSection() {
  return (
    <section className="bg-[#0A0A0A] px-6 py-24 lg:px-16 lg:py-32">
      <div className="mx-auto max-w-7xl">
        
        {/* Header */}
        <div className="mb-20 flex items-end gap-6">
          <span className="font-display text-8xl leading-none text-[#FF6B00]/15">
            05
          </span>
          <div>
            <h2 className="font-display text-4xl uppercase text-white md:text-6xl">
              UI/UX Design
            </h2>
            <p className="mt-2 text-neutral-400">
              Digital product design and user experience
            </p>
          </div>
        </div>

        <div className="flex flex-col gap-20">
          {projects.map((project, index) => (
            <div
              key={`${project.title}-${index}`}
              className={`flex flex-col border-4 border-black bg-[#111111] shadow-[12px_12px_0px_0px_rgba(0,0,0,1)] lg:flex-row ${
                index % 2 === 1 ? "lg:flex-row-reverse" : ""
              }`}
            >
              {/* Image */}
              <div className="w-full lg:w-3/5">
                <Image
                  src={project.src}
                  alt={`${project.title} by Huzaifa Riaz`}
                  width={1600}
                  height={1000}
                  className="w-full h-auto"
                />
              </div>

              {/* Info Panel */}
              <div className="flex flex-col justify-center gap-5 p-8 lg:w-2/5 lg:p-12">
                <div className="flex items-center gap-4">
                  <span className="font-display text-xs uppercase tracking-[0.3em] text-[#FF6B00]">
                    {project.type}
                  </span>
                  <span className="text-xs font-bold text-neutral-600">
                    {project.year}
                  </span>
                </div>

                <h3 className="font-display text-3xl uppercase text-white md:text-4xl">
                  {project.title}
                </h3>

                <p className="leading-relaxed text-neutral-400">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-3 pt-2">
                  {project.tags.map((tag, tagIndex) => (
                    <span
                      key={`${project.title}-${tag}-${tagIndex}`}
                      className="border-2 border-[#FF6B00]/40 bg-[#0A0A0A] px-4 py-2 text-xs font-bold uppercase tracking-wider text-[#FF6B00]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="mt-3 h-1 w-16 bg-[#FF6B00]" />
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}