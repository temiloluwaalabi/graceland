import Image from "next/image";
import React from "react";

import Container from "@/components/shared/Container";
import BoxIcon from "@/components/shared/IconBox";
import Navbar from "@/components/shared/navbar/Navbar";
import Newsletter from "@/components/shared/Newsletter";
import SSServiceHeader from "@/components/shared/SSServiceHeader";

export default function SpravatoPage() {
  return (
    <main>
      <Navbar transparent={true} />
      <SSServiceHeader
        title="Spravato® (Esketamine) Therapy for Depression"
        extraClass="!px-0 !py-0 !rounded-none !bg-black"
        minExtraClass="!rounded-none !h-[80vh] lg:!h-[790px] xl:!h-[875px] 2xl:!h-[905px] !bg-black"
        btn
        titleClass="max-w-[90%] font-mona-sans sm:max-w-[600px] md:max-w-[700px] lg:max-w-[800px] text-[24px] sm:text-[28px] md:text-[32px] lg:text-[36px] xl:text-[40px]"
        desc="Spravato® at Graceland Psychiatry is an FDA-approved breakthrough treatment for adults battling Treatment-Resistant Depression. Administered as a nasal spray alongside an oral antidepressant, Spravato® works differently from traditional medications by targeting the brain's glutamate system offering rapid relief where other treatments have failed."
        desc2="Clinical studies show over 60% of patients experience significant improvement, with 52% achieving full remission, all with minimal side effects."
        backgroundImage="https://res.cloudinary.com/davidleo/image/upload/v1753875174/graceland/Frame_1707479034_lijcgk.png"
        layoverClass="rounded-none hidden"
        highlightColor="text-primary-500" // Optional: customize the highlight color
      />
      <Container extraClass="grid grid-cols-1 items-center justify-center gap-[20px] sm:gap-[25px] md:gap-[30px] lg:grid-cols-2 lg:gap-[36px]">
        <div className="relative flex w-full">
          <Image
            src="https://res.cloudinary.com/davidleo/image/upload/v1753771568/graceland/Group_4_hieels.png"
            alt="Psychiatric Image One"
            height={440}
            width={393}
            className="h-full w-full rounded-[58px] object-cover"
          />
        </div>
        <div>
          <div className="flex w-full max-w-[670px] flex-col gap-5 xl:pl-[40px]">
            <h3 className="h2-semibold text-primary-500">
              Who Can Benefit from Spravato® at Graceland Psychiatry?
            </h3>
            <p className="body-normal">
              Spravato® is FDA-approved to treat two specific forms of
              depression in adults, especially when traditional antidepressants
              have failed to provide relief:
            </p>
          </div>
        </div>
      </Container>
      <Container extraClass="grid grid-cols-1 items-center justify-center gap-[20px] sm:gap-[25px] md:gap-[30px] lg:grid-cols-2 lg:gap-[36px]">
        <BoxIcon
          titleClass="!text-[32px] !font-bold !text-black !max-w-[450px] !leading-[1.2em]"
          descClass="text-[22px] font-normal text-black max-w-[463px]"
          icon="https://res.cloudinary.com/demw7uh0v/image/upload/v1705761658/Graceland%20Psychiatry%20web%20design/verified_1_of7boi.png"
          title={"Treatment-Resistant Depression (TRD)"}
          desc={
            "If you’ve tried two or more antidepressants at the right dose and duration without noticeable improvement, you may be experiencing treatment-resistant depression. Spravato® offers a new path forward by working differently from standard medications, often producing results within days."
          }
          serviceTitle
        />
        <BoxIcon
          titleClass="!text-[32px] !font-bold !text-black !max-w-[450px] !leading-[1.2em]"
          descClass="text-[22px] font-normal text-black max-w-[463px]"
          icon="https://res.cloudinary.com/demw7uh0v/image/upload/v1705761658/Graceland%20Psychiatry%20web%20design/verified_1_of7boi.png"
          title={"Major Depressive Disorder with Suicidal Ideation"}
          desc={
            "For adults struggling with major depressive disorder (MDD) who also experience suicidal thoughts or behaviors, Spravato® may serve as a powerful, fast-acting option. Administered in our safe and supportive clinical setting, this treatment can help stabilize symptoms and restore hope during critical moments."
          }
          serviceTitle
        />
      </Container>
      <Newsletter />
    </main>
  );
}
