import MaxWidthContainer from "@/components/layout/max-width-container";
import Container from "@/components/shared/Container";
import BoxIcon from "@/components/shared/IconBox";
import Navbar from "@/components/shared/navbar/Navbar";
import SSServiceHeader from "@/components/shared/SSServiceHeader";
import Image from "next/image";
import React from "react";

export default function SpravatoPage() {
  return (
    <main>
      <Navbar transparent={true} />
      <SSServiceHeader
        title="About TMS Therapy at Graceland Psychiatry"
        extraClass="!px-0 !py-0 !rounded-none !bg-black"
        minExtraClass="!rounded-none !h-[905px] !bg-black"
        btn
        titleClass="max-w-[600px]"
        desc="At Graceland Psychiatry, we offer Transcranial Magnetic Stimulation (TMS) an FDA-approved neuromodulation treatment for patients suffering from treatment-resistant depression, anxiety and OCD, especially when traditional medications have not provided sufficient relief. TMS uses magnetic fields to stimulate nerve cells in the brain, targeting areas involved in mood regulation.

"
        desc2="This advanced therapy is especially effective for Treatment-Resistant Depression (TRD) and offers hope to those who are seeking an alternative to medication. Our TMS program is conducted in a safe, comfortable, and outpatient setting, allowing you to continue your daily routine with minimal interruption."
        backgroundImage="https://res.cloudinary.com/davidleo/image/upload/v1753875174/graceland/Frame_1707479034_lijcgk.png"
        layoverClass="rounded-none hidden"
      />
      <MaxWidthContainer>
        <section className="space-y-10">
          <div className="grid grid-cols-2 items-center justify-center gap-[36px]">
            <div className="relative flex w-full">
              <Image
                src="https://res.cloudinary.com/davidleo/image/upload/v1753771569/graceland/Union_u8dgx6.png"
                alt="Psychiatric Image One"
                height={500}
                width={393}
                className="h-[700px] w-[612px] rounded-[58px] object-cover"
              />
            </div>
            <div>
              <div className="flex w-full max-w-[670px] flex-col gap-5 xl:pl-[40px]">
                <h3 className="h2-semibold text-primary-500">How TMS Works </h3>
                <p className="body-normal">
                  At Graceland Psychiatry, we use the FDA-approved Magstim TMS
                  Therapy system to deliver focused, non-invasive magnetic
                  pulses to specific areas of the brain responsible for mood
                  regulation particularly the left prefrontal cortex. This
                  advanced system generates magnetic fields similar in strength
                  to those used in MRI machines, delivered through a treatment
                  coil gently positioned against the scalp. These magnetic
                  pulses reach about 2–3 centimeters into the brain and
                  stimulate underactive neurons that may contribute to
                  depression. <br />
                  <br />
                  As the pulses activate these neural circuits, they help
                  restore balance to key neurotransmitters like serotonin,
                  dopamine, and norepinephrine which are often disrupted in
                  individuals battling depression. By jumpstarting the brain’s
                  natural healing processes, TMS offers a medication-free
                  alternative to improving mental health. TMS is safe,
                  well-tolerated, and doesn’t involve sedation or systemic side
                  effects. Each session typically lasts 20–30 minutes, five days
                  a week for several weeks, and is fully supervised by our
                  compassionate clinical team who tailor the treatment to your
                  unique brain pattern and monitor your progress every step of
                  the way.
                </p>
              </div>
            </div>
          </div>
          <div className="grid grid-cols-2 items-center justify-center gap-[36px]">
            <div className="space-y-5">
              <div className="flex w-full max-w-[670px] flex-col gap-5">
                <h3 className="h2-semibold text-primary-500">
                  Is TMS Therapy Right for You?{" "}
                </h3>
                <p className="body-normal">
                  TMS (Transcranial Magnetic Stimulation) is an FDA-cleared,
                  non-invasive treatment option for adults struggling with Major
                  Depressive Disorder, especially when traditional medications
                  haven’t provided lasting results. It’s also showing promise
                  for conditions like anxiety, OCD, and PTSD.
                </p>
              </div>
              <div className="space-y-3">
                <h4 className="h5-semibold">
                  You may be a good candidate for TMS if:
                </h4>
                <BoxIcon
                  titleClass="!text-[28px] !font-bold !text-black !max-w-[512px] !leading-[1.2em]"
                  descClass="text-[22px] font-normal text-black max-w-[463px]"
                  icon="https://res.cloudinary.com/demw7uh0v/image/upload/v1705761658/Graceland%20Psychiatry%20web%20design/verified_1_of7boi.png"
                  title={
                    "You’ve tried two or more anti-depressants without consistent relief"
                  }
                  serviceTitle
                />
                <BoxIcon
                  titleClass="!text-[28px] !font-bold !text-black !max-w-[512px] !leading-[1.2em]"
                  descClass="text-[22px] font-normal text-black max-w-[463px]"
                  icon="https://res.cloudinary.com/demw7uh0v/image/upload/v1705761658/Graceland%20Psychiatry%20web%20design/verified_1_of7boi.png"
                  title={
                    "You’ve tried two or more anti-depressants without consistent relief"
                  }
                  serviceTitle
                />
                <BoxIcon
                  titleClass="!text-[28px] !font-bold !text-black !max-w-[512px] !leading-[1.2em]"
                  descClass="text-[22px] font-normal text-black max-w-[463px]"
                  icon="https://res.cloudinary.com/demw7uh0v/image/upload/v1705761658/Graceland%20Psychiatry%20web%20design/verified_1_of7boi.png"
                  title={"You can commit to 36 sessions over a 6 week period"}
                  serviceTitle
                />
              </div>
            </div>
            <div className="relative flex w-full">
              <Image
                src="https://res.cloudinary.com/davidleo/image/upload/v1753771569/graceland/Union_1_s1wkhl.png"
                alt="Psychiatric Image One"
                height={440}
                width={393}
                className="h-[750px] w-[612px] rounded-[58px] object-cover"
              />
            </div>
          </div>
          <div className="flex items-center justify-center">
            <h4 className="h3-semibold text-primary-500 max-w-[808px] text-center">
              Educational Videos on TMS (Transcranial Magnetic Stimulation){" "}
            </h4>
          </div>
        </section>
      </MaxWidthContainer>
    </main>
  );
}
