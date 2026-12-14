function AboutCard({ number = "", title = "", desc = "" }) {
  return (
    <div>
      <div className="flex items-end gap-2 md:gap-0 md:items-start md:flex-col">
        <p className="text-7xl md:text-base text-stone-600 dark:text-stone-300">
          {number}
        </p>
        <p className="font-bold pb-2 uppercase">{title}</p>
      </div>
      <p className="text-sm text-stone-600 dark:text-stone-300">{desc}</p>
    </div>
  );
}

export { AboutCard };
