import Button from "./Button";

interface HeroProps {
  title: string;
  subtitle: string;
  backgroundImage: string;
  titleLight?: boolean;
}

export default function Hero({ title, subtitle, backgroundImage, titleLight = false }: HeroProps) {
  return (
    <section 
      className="relative w-full h-[500px] md:h-[650px] flex flex-col items-center justify-start pt-16 text-center overflow-hidden border-b border-white"
      id={`hero-${title.toLowerCase().replace(/\s+/g, '-')}`}
    >
      {/* Real img tag for better compatibility and referrer policy */}
      <img 
        src={backgroundImage} 
        alt={title} 
        className="absolute inset-x-0 bottom-0 w-full h-full object-cover select-none"
        referrerPolicy="no-referrer"
      />

      <div className={`mt-6 px-4 z-10 ${titleLight ? 'text-white' : 'text-[#1d1d1f]'}`}>
        <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-2">
          {title}
        </h1>
        <p className="text-xl md:text-2xl font-light mb-4 px-4 opacity-90">
          {subtitle}
        </p>
        <div className="flex space-x-4 justify-center">
          <Button href="#">Learn more</Button>
          <Button variant="secondary" href="#">Buy</Button>
        </div>
      </div>
      
      {/* Subtle overlay for better text readability */}
      <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-black/5 to-transparent pointer-events-none z-0"></div>
    </section>
  );
}
