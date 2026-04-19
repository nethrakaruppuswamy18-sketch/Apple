import Button from "./Button";

interface SectionProps {
  title: string;
  description: string;
  image: string;
  reversed?: boolean;
  lightText?: boolean;
}

export default function Section({ title, description, image, reversed = false, lightText = false }: SectionProps) {
  return (
    <section 
      className={`relative w-full bg-[#f5f5f7] flex flex-col items-center overflow-hidden min-h-[500px] md:h-[580px] text-center pt-12 pb-6`}
      id={`section-${title.toLowerCase().replace(/\s+/g, '-')}`}
    >
      <div className={`px-4 z-10 transition-opacity duration-700 ${lightText ? 'text-white' : 'text-[#1d1d1f]'}`}>
        <h2 className="text-3xl md:text-4xl font-bold mb-2">{title}</h2>
        <p className="text-lg md:text-xl text-[#1d1d1f] mb-4 font-light max-w-sm mx-auto">{description}</p>
        <div className="flex space-x-6 justify-center">
          <a href="#" className="text-[#06c] hover:underline transition-all text-sm md:text-base font-normal">Learn more &gt;</a>
          <a href="#" className="text-[#06c] hover:underline transition-all text-sm md:text-base font-normal">Buy &gt;</a>
        </div>
      </div>
      
      <div className="mt-auto w-full h-[300px] md:h-[350px]">
        <img 
          src={image} 
          alt={title} 
          className="w-full h-full object-contain object-bottom p-4"
          referrerPolicy="no-referrer"
          id={`img-${title.toLowerCase().replace(/\s+/g, '-')}`}
        />
      </div>
    </section>
  );
}
