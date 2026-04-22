export default function Hero() {
  return (
    <section className="relative h-[60vh] md:h-[75vh] overflow-hidden">
      <img
        src="https://imgix.cosmicjs.com/https://imgix.cosmicjs.com/786cafb0-3e84-11f1-a169-fd69d33cc743-autopilot-photo-1555066931-4365d14bab8c-1776887409999.jpeg?w=2400&h=1400&fit=crop&auto=format,compress"
        alt="Hero"
        className="absolute inset-0 w-full h-full object-cover"
      />
      <div className="absolute inset-0 hero-gradient" />
      <div className="relative h-full flex items-center justify-center text-center px-4">
        <div className="max-w-3xl">
          <h1 className="font-serif text-4xl md:text-6xl lg:text-7xl font-bold text-cream mb-6 leading-tight">
            Stories Worth Telling
          </h1>
          <p className="text-cream/90 text-lg md:text-xl leading-relaxed">
            A creative space for insights, perspectives, and ideas from talented writers around the world.
          </p>
        </div>
      </div>
    </section>
  )
}