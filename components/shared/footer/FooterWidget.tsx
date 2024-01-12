import Link from "next/link";

interface FooterWidgetProps {
  title: string;
  links: {
    name: string;
    link?: string;
  }[];
}
const FooterWidget = ({ title, links }: FooterWidgetProps) => {
  return (
    <div className="flex flex-col gap-5 px-2 ">
      <h4 className="text-primary-500 h6-semibold">{title}</h4>
      <div className="flex flex-col gap-5">
        {links.map((link) => (
          <Link
            className="link-medium text-white "
            href={link.link ? link.link : "#"}
            key={link.name}
          >
            {link.name}
          </Link>
        ))}
      </div>
    </div>
  );
};

export default FooterWidget;
