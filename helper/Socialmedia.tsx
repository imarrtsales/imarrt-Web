import IconHelper from "@/helper/icon_helper";
import { SITE } from "@/helper/site";

const socialLinks = [
  {
    name: "Facebook",
    icon: IconHelper.social.facebook,
    href: SITE.social.facebook,
  },
  {
    name: "Instagram",
    icon: IconHelper.social.instagram,
    href: SITE.social.instagram,
  },
  {
    name: "WhatsApp",
    icon: IconHelper.social.whatsapp,
    href: SITE.social.whatsapp,
  },
];

export const Socialmedia = () => {
  return (
    <div className="flex gap-3 items-center">
      {socialLinks.map(({ name, icon: Icon, href }) => (
        <a
          key={name}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`iMarrt on ${name}`}
          className="
            w-[38px] h-[38px] flex items-center justify-center
            bg-[#222] rounded-full
            transition-all duration-300 no-underline text-[#F8E22A]
            hover:bg-[#F8E22A] hover:text-[#111111] hover:-translate-y-[3px]
          "
        >
          <Icon size={18} aria-hidden />
        </a>
      ))}
    </div>
  );
};
