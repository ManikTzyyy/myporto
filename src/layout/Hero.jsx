export default function Hero() {
  return (
    <div className="h-screen flex flex-col items-center justify-end md:flex-row md:gap-10 md:justify-between md:items-end">
      <div className="md:self-center">
        <p className="text-7xl font-bold">Hello!</p>
        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Facilis aperiam beatae accusantium.</p>
        
      </div>
      <div className="relative w-sm">
        <img src="/hero.png" alt="" className="w-full h-full object-cover" />
      </div>
    </div>
  );
}
