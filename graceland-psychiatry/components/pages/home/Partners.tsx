import PartnerImage from "@/components/shared/PartnerImage";
import { Partners } from "@/constants";

interface PartnersComponentProps {
  title: string;
  partners: string[];
}

const PartnersComponent = ({ title, partners }: PartnersComponentProps) => {
  return (
    <section className="px-[20px] py-[30px] sm:px-[64px] sm:py-[10px] flex flex-col items-center justify-center gap-[50px]">
      <h5 className="h5-semibold">{title}</h5>
      <div className="flex justify-between gap-[16px] flex-wrap w-full">
        {partners.map((partner, index) => (
          <div key={index}>
            <PartnerImage image={partner} />
          </div>
        ))}
      </div>
    </section>
  );
};

export default PartnersComponent;
