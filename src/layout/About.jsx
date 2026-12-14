import TitleSection from "../components/TitleSection";
import { AboutCard } from "../components/AboutCard";
import {
  IconNorthStar,
  IconBrandGithub,
  IconBrandJavascript,
  IconBrandReactNative,
  IconBrandTailwind,
  IconBrandNextjs,
  IconBrandVercel,
  IconBrandWordpress,
  IconBrandSupabase,
  IconBrandMysql,
} from "@tabler/icons-react";
import { about } from "../utilities/data";

export default function About() {
  const data = about;

  return (
    <div className="py-4" id="about">
       <TitleSection title="About Me" className="text-center block md:hidden" />
      <div className="flex md:flex-col items-stretch gap-2">
        
        <div className="flex-1">
          <div className="grid grid-cols-1 md:grid-cols-[60%_40%] pt-6">
            <TitleSection title="About Me" className="text-start hidden md:block" />
            <AboutCard
              number={data[0].no}
              title={data[0].title}
              desc={data[0].desc}
            />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 py-6">
            <div></div>
            <AboutCard
              number={data[1].no}
              title={data[1].title}
              desc={data[1].desc}
            />
            <div></div>
          </div>

          <div className="hidden md:grid md:grid-cols-3 gap-5">
            <div className="flex flex-col justify-between">
              <IconNorthStar size={70} className="block text-stone-700" />
              <AboutCard
                number={data[3].no}
                title={data[3].title}
                desc={data[3].desc}
              />
            </div>
            <div className="justify-center flex">
              <div className="relative h-96 w-52 flex ">
                <img
                  src="/space.webp"
                  alt="Stormy Seas in Sagittarius"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
            <div className="flex flex-col justify-between gap-5">
              <AboutCard
                number={data[2].no}
                title={data[2].title}
                desc={data[2].desc}
              />
              <div className="">
                <AboutCard
                  number={data[4].no}
                  title={data[4].title}
                  desc={data[4].desc}
                />
                <div className="flex gap-1 flex-wrap">
                  <IconBrandGithub className="border p-0.5 rounded-xs" />
                  <IconBrandJavascript className="border p-0.5 rounded-xs" />
                  <IconBrandNextjs className="border p-0.5 rounded-xs" />
                  <IconBrandReactNative className="border p-0.5 rounded-xs" />
                  <IconBrandSupabase className="border p-0.5 rounded-xs" />
                  <IconBrandTailwind className="border p-0.5 rounded-xs" />
                  <IconBrandVercel className="border p-0.5 rounded-xs" />
                  <IconBrandWordpress className="border p-0.5 rounded-xs" />
                  <IconBrandMysql className="border p-0.5 rounded-xs" />
                </div>
              </div>
            </div>
          </div>

          <div className="md:hidden grid grid-cols-1 gap-5">
            <AboutCard
              number={data[2].no}
              title={data[2].title}
              desc={data[2].desc}
            />
            <AboutCard
              number={data[3].no}
              title={data[3].title}
              desc={data[3].desc}
            />

            <div>
              <AboutCard
                number={data[4].no}
                title={data[4].title}
                desc={data[4].desc}
              />

              <div className="flex gap-1 flex-wrap">
                <IconBrandGithub className="border p-0.5 rounded-xs" />
                <IconBrandJavascript className="border p-0.5 rounded-xs" />
                <IconBrandNextjs className="border p-0.5 rounded-xs" />
                <IconBrandReactNative className="border p-0.5 rounded-xs" />
                <IconBrandSupabase className="border p-0.5 rounded-xs" />
                <IconBrandTailwind className="border p-0.5 rounded-xs" />
                <IconBrandVercel className="border p-0.5 rounded-xs" />
                <IconBrandWordpress className="border p-0.5 rounded-xs" />
                <IconBrandMysql className="border p-0.5 rounded-xs" />
              </div>
            </div>
          </div>
        </div>
        <div className="relative w-32 md:hidden self-stretch overflow-hidden rounded-sm">
          <img
            src="/space.webp"
            alt="Stormy Seas in Sagittarius"
            className="w-full h-full object-cover"
          />
        </div>
      </div>
    </div>
  );
}
