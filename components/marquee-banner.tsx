export default function MarqueeBanner() {
  const items = [
    "GRAPHIC DESIGNER",
    "UI/UX DESIGNER",
    "BRAND IDENTITY",
    "POSTER DESIGN",
    "SOCIAL MEDIA",
    "APPAREL",
  ]
  const repeated = [...items, ...items, ...items, ...items]

  return (
    <div
      className="overflow-hidden border-y-4 border-black bg-[#FF6B00] py-3"
      aria-hidden="true"
    >
      <div className="animate-marquee flex whitespace-nowrap">
        {repeated.map((item, i) => (
          <span
            key={`${item}-${i}`}
            className="mx-6 font-display text-sm font-black uppercase tracking-[0.2em] text-black"
          >
            {item}
            <span className="ml-6">{"///"}</span>
          </span>
        ))}
      </div>
    </div>
  )
}
