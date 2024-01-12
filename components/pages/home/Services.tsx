import IconBox from "@/components/cards/IconBox";
import TitleBox from "@/components/shared/TitleBox";
import { Separator } from "@/components/ui/separator";
import { servicesContent } from "@/constants";

const Services = () => {
  return (
    <section className="padding">
      <div className="flex flex-col justify-center items-center gap-5">
        <TitleBox
          title="Our Services"
          titleClass="h3-bold text-primary-500"
          desc="We diagnose and treat mental health issues in children, adolescents
            and adults."
          descClass="text-center"
          alignment="flex flex-col items-center justify-center"
        />

        <div className="pt-[30px] lg:pt-[120px] w-full flex flex-row justify-center items-center flex-wrap gap-x-20 gap-y-[30px] lg:gap-y-[100px]">
          {/* Icon Box */}
          {servicesContent.map((item) => (
            <div key={item.BoxTitle}>
              <IconBox
                icon={item.icon}
                BoxTitle={item.BoxTitle}
                boxDesc={item.boxDesc}
                serviceLink={item.serviceLink}
              />
            </div>
          ))}
        </div>
      </div>
      {/* Separator */}
      <Separator className="mt-[100px] bg-black" />
    </section>
  );
};

export default Services;
