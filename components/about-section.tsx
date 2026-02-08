export default function AboutSection() {
  const experience = [
    {
      role: "Full Time - Printing Press",
      company: "Grand Plastico",
      location: "Burns Road, Karachi",
      period: "2018 - 2025",
    },
    {
      role: "Freelance - Online Store",
      company: "Deez Prints",
      location: "",
      period: "2022 - 2025",
    },
  ]

  const certifications = [
    { name: "Google UX Design", source: "Coursera", date: "December 2024" },
    { name: "Microsoft UX Design", source: "Coursera", date: "June 2025" },
    {
      name: "Graphic Design",
      source: "Saylani Mass IT Training Program",
      date: "October 2019",
    },
  ]

  const softwares = [
    "Adobe Photoshop",
    "Adobe Illustrator",
    "Adobe XD",
    "Figma",
  ]

  return (
    <section
      id="about"
      className="bg-[#0A0A0A] px-6 py-24 lg:px-16 lg:py-32"
    >
      <div className="mx-auto max-w-7xl">

        {/* Header */}
        <div className="mb-20 flex items-end gap-6">
          <span className="font-display text-8xl leading-none text-[#FF6B00]/15">
            00
          </span>
          <h2 className="font-display text-4xl uppercase text-white md:text-6xl">
            About Me
          </h2>
        </div>

        {/* Balanced Grid */}
        <div className="grid gap-16 lg:grid-cols-2">

          {/* LEFT COLUMN */}
          <div className="grid gap-16 lg:grid-rows-2">

            {/* Experience */}
            <div className="h-full border-4 border-black bg-[#111111] p-8 shadow-[12px_12px_0px_0px_rgba(0,0,0,1)]">
              <h3 className="mb-6 font-display text-lg uppercase tracking-wider text-[#FF6B00]">
                Experience
              </h3>

              <div className="flex flex-col gap-6">
                {experience.map((exp) => (
                  <div
                    key={exp.company}
                    className="border-l-4 border-[#FF6B00] pl-5"
                  >
                    <h4 className="font-display text-xl text-white">
                      {exp.company}
                    </h4>
                    <p className="text-sm text-neutral-400">{exp.role}</p>
                    {exp.location && (
                      <p className="text-sm text-neutral-500">
                        {exp.location}
                      </p>
                    )}
                    <p className="mt-1 text-sm font-bold text-[#FF6B00]">
                      {exp.period}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Certifications */}
            <div className="h-full border-4 border-black bg-[#111111] p-8 shadow-[12px_12px_0px_0px_rgba(0,0,0,1)]">
              <h3 className="mb-6 font-display text-lg uppercase tracking-wider text-[#FF6B00]">
                Certifications
              </h3>

              <div className="flex flex-col gap-6">
                {certifications.map((cert) => (
                  <div
                    key={cert.name}
                    className="border-l-4 border-[#FF6B00] pl-5"
                  >
                    <h4 className="font-bold text-white">
                      {cert.name}
                    </h4>
                    <p className="text-sm text-neutral-400">
                      {cert.source} — {cert.date}
                    </p>
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* RIGHT COLUMN */}
          <div className="grid gap-16 lg:grid-rows-2">

            {/* Software Skills */}
            <div className="h-full border-4 border-black bg-[#111111] p-8 shadow-[12px_12px_0px_0px_rgba(0,0,0,1)]">
              <h3 className="mb-6 font-display text-lg uppercase tracking-wider text-[#FF6B00]">
                Software Skills
              </h3>

              <div className="grid grid-cols-2 gap-4">
                {softwares.map((sw) => (
                  <div
                    key={sw}
                    className="flex items-center gap-3 border-2 border-black bg-[#0A0A0A] px-4 py-4"
                  >
                    <div className="h-3 w-3 bg-[#FF6B00]" />
                    <span className="text-sm font-bold text-white">
                      {sw}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Education + Languages */}
            <div className="h-full flex flex-col gap-12 border-4 border-black bg-[#111111] p-8 shadow-[12px_12px_0px_0px_rgba(0,0,0,1)]">

              {/* Education */}
              <div>
                <h3 className="mb-6 font-display text-lg uppercase tracking-wider text-[#FF6B00]">
                  Education
                </h3>

                <div className="border-l-4 border-[#FF6B00] pl-5">
                  <h4 className="font-display text-xl text-white">
                    Bachelors in Computer Science
                  </h4>
                  <p className="text-sm text-neutral-400">
                    Sindh Madressatul Islam University
                  </p>
                  <p className="mt-1 text-sm font-bold text-[#FF6B00]">
                    2022 - 2026
                  </p>
                </div>
              </div>

              {/* Languages */}
              <div>
                <h3 className="mb-6 font-display text-lg uppercase tracking-wider text-[#FF6B00]">
                  Languages
                </h3>

                <div className="flex gap-5">
                  {["Urdu", "English"].map((lang) => (
                    <span
                      key={lang}
                      className="border-2 border-[#FF6B00] bg-[#0A0A0A] px-6 py-3 font-bold text-white"
                    >
                      {lang}
                    </span>
                  ))}
                </div>
              </div>

            </div>

          </div>

        </div>
      </div>
    </section>
  )
}