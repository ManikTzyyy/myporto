function PortoCard({ img, title, desc, preview, link, tech }) {
  return (
    <div className="flex flex-col md:flex-row w-full  border border-stone-100 dark:border-stone-800 rounded-lg">
      <div className="md:w-1/2 w-full h-full relative flex items-center justify-center">
        <img src={img} alt={title} className="w-full h-full object-contain" />
      </div>
      <div className="flex flex-col justify-between flex-1 min-w-0 text-stone-800 p-2 gap-2">
        <div>
          <span className="text-xs text-stone-400 dark:text-stone-500 leading-tight">{tech}</span>
          <p className="text-lg font-bold dark:text-stone-200">{title}</p>
          <div className="text-xs dark:text-stone-400">{desc}</div>
        </div>

        <div className="flex gap-1">
          {preview != "" && (
            <a
              href={preview}
              className="bg-stone-950 hover:bg-stone-700 text-white w-full text-center text-xs flex justify-center items-center py-2">
              Preview
            </a>
          )}

          {link != "" && (
            <a
              href={link}
              className="bg-stone-950 hover:bg-stone-700 text-white w-full text-center text-xs flex justify-center items-center py-2">
              Live
            </a>
          )}
        </div>
      </div>
    </div>
  );
}

export { PortoCard };
