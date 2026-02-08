import Image from "next/image"

export default function SocialMediaSection() {
  return (
    <section className="bg-[#0A0A0A] px-6 py-16 lg:px-16 lg:py-24">
      <div className="mx-auto max-w-7xl">

        {/* Section header */}
        <div className="mb-12 flex items-end gap-4">
          <span className="font-display text-7xl leading-none text-[#FF6B00]/20 md:text-8xl">
            03
          </span>
          <div>
            <h2 className="font-display text-3xl uppercase text-white md:text-5xl">
              Social Media
            </h2>
            <p className="mt-1 text-neutral-400">
              Engaging content designs for digital platforms
            </p>
          </div>
        </div>

        <div className="flex flex-col gap-16">

          {/* Deez Prints */}
          <div className="border-4 border-black bg-[#111111] shadow-[10px_10px_0px_0px_rgba(0,0,0,1)]">
            <div className="relative aspect-[16/9] w-full">
              <Image
                src="/images/social-media/deez-prints.jpg"
                alt="Deez Prints social media showcase"
                fill
                className="object-cover"
              />
            </div>
          </div>

          {/* Blind Eye */}
          <div className="border-4 border-black bg-[#111111] shadow-[10px_10px_0px_0px_rgba(0,0,0,1)]">
            <div className="relative aspect-[16/9] w-full">
              <Image
                src="/images/social-media/blind-eye.jpg"
                alt="Blind Eye social media showcase"
                fill
                className="object-cover"
              />
            </div>
          </div>

        </div>

      </div>
    </section>
  )
}