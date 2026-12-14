import TitleSection from "../components/TitleSection";
import { PortoCard } from "../components/PortoCard";
import { porto } from "../utilities/data";
export default function Porto() {
  const data = porto.slice(-4).reverse();
  return (
    <div className="py-2" id="porto">
      <TitleSection title="Recent Projects" className="text-end" />
      <div className="grid md:grid-cols-2 gap-2">
        {data.length > 0 ? (
          data.map((e) => {
            return (
              <PortoCard
                key={e.id}
                img={e.img}
                title={e.title}
                desc={e.desc}
                preview={e.doc}
                link={e.demo}
                tech={e.tech}
              />
            );
          })
        ) : (
          <div>Data no Found!</div>
        )}
      </div>

      <div className="flex justify-center items-center pt-6">
        <a href="/projects" className="border border-stone-500 px-5 py-2 dark:hover:bg-stone-50 dark:hover:text-stone-800 hover:bg-stone-900 hover:text-white">Show More</a>
      </div>
    </div>
  );
}
