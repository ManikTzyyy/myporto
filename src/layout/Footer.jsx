import { IconArrowUpRight } from "@tabler/icons-react";

export default function Footer() {
  return (
    <div
      id="contact"
      className=" text-stone-200 grid md:grid-cols-[30%_70%] px-4 py-8 gap-20 md:gap-0">
      <div className="text-sm">
        <p>Drop a Line, and I'll</p>
        <p>Get In Touch!</p>
      </div>
      <div className="flex flex-col gap-24">
        <div className="flex justify-between flex-wrap">
          <a href="https://www.linkedin.com/in/manik-yogantara/" className="hover:border-b">
            Linkedin
          </a>
          <a href="https://github.com/ManikTzyyy" className="hover:border-b">
            Github
          </a>
          <a href="#" className="hover:border-b">
            Discord
          </a>
          <a href="https://www.instagram.com/ktmnk._" className="hover:border-b">
            Instagram
          </a>
        </div>

        <div className="text-lg md:text-xl border-b border-white flex justify-between items-end">
          <span>KTMANIKYOGANTARA@GMAIL.COM</span>
          <IconArrowUpRight />

        </div>

        <div className="flex flex-col md:flex-row justify-start gap-20 md:gap-40">
          <div className="flex flex-col">
            <span>+62 878-4890-5327</span>
            <span>Bali, Indonesia</span>
          </div>

          <div className="flex gap-5 flex-wrap">
            <a href="/" className="hover:border-b">
              HOME
            </a>
            <a href="#about" className="hover:border-b">
              ABOUT
            </a>
            <a href="#porto" className="hover:border-b">
              PORTO
            </a>
            <a href="#cert" className="hover:border-b">
              CERTIFICATE
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
