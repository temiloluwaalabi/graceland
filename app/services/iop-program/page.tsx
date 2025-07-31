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
        title="Dual Diagnosis Intensive Outpatient Program (IOP)"
        extraClass="!px-0 !py-0 !rounded-none !bg-black"
        minExtraClass="!rounded-none !h-[905px] !bg-black"
        btn
        titleClass="max-w-[800px]"
        desc="Comprehensive Care for Mental Health & Addiction All in One Program."
        backgroundImage="https://res.cloudinary.com/davidleo/image/upload/v1753915396/graceland/Rectangle_57_beb9wy.png"
        layoverClass="rounded-none hidden"
      />
      <MaxWidthContainer>
        <section className="space-y-20">
          <div className="grid grid-cols-2 items-center justify-center gap-[36px]">
            <div className="relative flex w-full">
              <Image
                src="https://res.cloudinary.com/davidleo/image/upload/v1753771567/graceland/Union_2_ko8oe3.png"
                alt="Psychiatric Image One"
                height={500}
                width={393}
                className="h-[700px] w-[612px] rounded-[58px] object-cover"
              />
            </div>
            <div>
              <div className="flex w-full max-w-[670px] flex-col gap-5 xl:pl-[40px]">
                <h3 className="h2-semibold text-primary-500">
                  Why Dual Diagnosis?{" "}
                </h3>
                <p className="body-normal">
                  At Graceland Psychiatric and Neuromodulation Center, we
                  recognize that addiction and mental health challenges are
                  often deeply connected. Our Dual Diagnosis Intensive
                  Outpatient Program (IOP) is designed to treat both conditions
                  simultaneously providing the integrated support you need for
                  lasting, whole person healing.
                </p>
              </div>
            </div>
          </div>
          <div className="grid grid-cols-2 items-center justify-center gap-[36px]">
            <div className="space-y-5">
              <div className="flex w-full max-w-[670px] flex-col gap-5">
                <h3 className="h2-semibold text-primary-500">
                  What Is Dual Diagnosis?{" "}
                </h3>
                <p className="body-normal">
                  At Graceland Psychiatry & Neuromodulation Center, we
                  understand that mental health and addiction often go hand in
                  hand. Treating one without the other can lead to relapse or an
                  incomplete recovery.
                  <br />
                  <br />
                  Our Dual Diagnosis IOP is uniquely designed to address both
                  conditions at once, giving you the integrated care needed for
                  deep, lasting healing.
                </p>
              </div>
              <div className="space-y-2">
                <h4 className="h5-semibold">
                  We treat co-occurring diagnoses such as:{" "}
                </h4>
                <BoxIcon
                  titleClass="!text-[22px] !font-bold !text-black !max-w-[600px] !leading-[1.2em]"
                  descClass="text-[22px] font-normal text-black max-w-[600px]"
                  icon="https://res.cloudinary.com/demw7uh0v/image/upload/v1705761658/Graceland%20Psychiatry%20web%20design/verified_1_of7boi.png"
                  title={"Depression"}
                  serviceTitle
                />
                <BoxIcon
                  titleClass="!text-[22px] !font-bold !text-black !max-w-[600px] !leading-[1.2em]"
                  descClass="text-[22px] font-normal text-black max-w-[600px]"
                  icon="https://res.cloudinary.com/demw7uh0v/image/upload/v1705761658/Graceland%20Psychiatry%20web%20design/verified_1_of7boi.png"
                  title={"Anxiety"}
                  serviceTitle
                />
                <BoxIcon
                  titleClass="!text-[22px] !font-bold !text-black !max-w-[600px] !leading-[1.2em]"
                  descClass="text-[22px] font-normal text-black max-w-[600px]"
                  icon="https://res.cloudinary.com/demw7uh0v/image/upload/v1705761658/Graceland%20Psychiatry%20web%20design/verified_1_of7boi.png"
                  title={"PTSD"}
                  serviceTitle
                />
                <BoxIcon
                  titleClass="!text-[22px] !font-bold !text-black !max-w-[600px] !leading-[1.2em]"
                  descClass="text-[22px] font-normal text-black max-w-[600px]"
                  icon="https://res.cloudinary.com/demw7uh0v/image/upload/v1705761658/Graceland%20Psychiatry%20web%20design/verified_1_of7boi.png"
                  title={"Bipolar Disorder"}
                  serviceTitle
                />
                <BoxIcon
                  titleClass="!text-[22px] !font-bold !text-black !max-w-[600px] !leading-[1.2em]"
                  descClass="text-[22px] font-normal text-black max-w-[600px]"
                  icon="https://res.cloudinary.com/demw7uh0v/image/upload/v1705761658/Graceland%20Psychiatry%20web%20design/verified_1_of7boi.png"
                  title={"ADHD"}
                  serviceTitle
                />
                <BoxIcon
                  titleClass="!text-[22px] !font-bold !text-black !max-w-[600px] !leading-[1.2em]"
                  descClass="text-[22px] font-normal text-black max-w-[600px]"
                  icon="https://res.cloudinary.com/demw7uh0v/image/upload/v1705761658/Graceland%20Psychiatry%20web%20design/verified_1_of7boi.png"
                  title={"Schizophrenia"}
                  serviceTitle
                />
              </div>
            </div>
            <div className="relative flex w-full">
              <Image
                src="https://res.cloudinary.com/davidleo/image/upload/v1753771570/graceland/Union_3_hgxahy.png"
                alt="Psychiatric Image One"
                height={440}
                width={393}
                className="h-[750px] w-[612px] rounded-[58px] object-cover"
              />
            </div>
          </div>
          <div className="grid grid-cols-2 items-center justify-center gap-[36px]">
            <div className="relative flex w-full">
              <Image
                src="https://res.cloudinary.com/davidleo/image/upload/v1753771568/graceland/Union_4_sbqmvs.png"
                alt="Psychiatric Image One"
                height={440}
                width={393}
                className="h-[750px] w-[612px] rounded-[58px] object-cover"
              />
            </div>
            <div className="space-y-5">
              <div className="flex w-full max-w-[670px] flex-col gap-5">
                <h3 className="h2-semibold text-primary-500">
                  Program Highlights{" "}
                </h3>
                <p className="body-normal">
                  Our IOP provides evening, in-person care that supports clients
                  in their recovery while allowing them to maintain work,
                  school, or family responsibilities.
                </p>
              </div>
              <div className="space-y-2">
                <h4 className="h5-semibold">Key Features:</h4>
                <BoxIcon
                  titleClass="!text-[22px] !font-bold !text-black !max-w-[600px] !leading-[1.2em]"
                  descClass="text-[22px] font-normal text-black max-w-[600px]"
                  icon="https://res.cloudinary.com/demw7uh0v/image/upload/v1705761658/Graceland%20Psychiatry%20web%20design/verified_1_of7boi.png"
                  title={"In-person only program - no virtual option."}
                  serviceTitle
                />
                <BoxIcon
                  titleClass="!text-[22px] !font-bold !text-black !max-w-[600px] !leading-[1.2em]"
                  descClass="text-[22px] font-normal text-black max-w-[600px]"
                  icon="https://res.cloudinary.com/demw7uh0v/image/upload/v1705761658/Graceland%20Psychiatry%20web%20design/verified_1_of7boi.png"
                  title={"Evening schedule for flexibility and accessibility"}
                  serviceTitle
                />
                <BoxIcon
                  titleClass="!text-[22px] !font-bold !text-black !max-w-[600px] !leading-[1.2em]"
                  descClass="text-[22px] font-normal text-black max-w-[600px]"
                  icon="https://res.cloudinary.com/demw7uh0v/image/upload/v1705761658/Graceland%20Psychiatry%20web%20design/verified_1_of7boi.png"
                  title={
                    "Comprehensive psychiatric evaluation and medication management"
                  }
                  serviceTitle
                />
                <BoxIcon
                  titleClass="!text-[22px] !font-bold !text-black !max-w-[600px] !leading-[1.2em]"
                  descClass="text-[22px] font-normal text-black max-w-[600px]"
                  icon="https://res.cloudinary.com/demw7uh0v/image/upload/v1705761658/Graceland%20Psychiatry%20web%20design/verified_1_of7boi.png"
                  title={
                    "Medication-Assisted Treatment (MAT) with Suboxone for opioid use disorder"
                  }
                  serviceTitle
                />
                <BoxIcon
                  titleClass="!text-[22px] !font-bold !text-black !max-w-[600px] !leading-[1.2em]"
                  descClass="text-[22px] font-normal text-black max-w-[600px]"
                  icon="https://res.cloudinary.com/demw7uh0v/image/upload/v1705761658/Graceland%20Psychiatry%20web%20design/verified_1_of7boi.png"
                  title={
                    "Evidence-based therapies for both mental health and addiction"
                  }
                  serviceTitle
                />
                <BoxIcon
                  titleClass="!text-[22px] !font-bold !text-black !max-w-[600px] !leading-[1.2em]"
                  descClass="text-[22px] font-normal text-black max-w-[600px]"
                  icon="https://res.cloudinary.com/demw7uh0v/image/upload/v1705761658/Graceland%20Psychiatry%20web%20design/verified_1_of7boi.png"
                  title={"Group and individual counseling"}
                  serviceTitle
                />
                <BoxIcon
                  titleClass="!text-[22px] !font-bold !text-black !max-w-[600px] !leading-[1.2em]"
                  descClass="text-[22px] font-normal text-black max-w-[600px]"
                  icon="https://res.cloudinary.com/demw7uh0v/image/upload/v1705761658/Graceland%20Psychiatry%20web%20design/verified_1_of7boi.png"
                  title={
                    "Trauma-informed care, relapse prevention, and life skills training"
                  }
                  serviceTitle
                />
                <BoxIcon
                  titleClass="!text-[22px] !font-bold !text-black !max-w-[600px] !leading-[1.2em]"
                  descClass="text-[22px] font-normal text-black max-w-[600px]"
                  icon="https://res.cloudinary.com/demw7uh0v/image/upload/v1705761658/Graceland%20Psychiatry%20web%20design/verified_1_of7boi.png"
                  title={
                    "Optional Christian faith-based encouragement and support"
                  }
                  serviceTitle
                />
              </div>
            </div>
          </div>
          <div className="grid grid-cols-2 items-center justify-center gap-[36px]">
            <div className="space-y-5">
              <div className="flex w-full max-w-[670px] flex-col gap-5">
                <h3 className="h2-semibold text-primary-500">
                  Who Should Enroll?{" "}
                </h3>
              </div>
              <div className="space-y-2">
                <h4 className="h5-semibold">
                  This program is ideal for adults who:{" "}
                </h4>
                <BoxIcon
                  titleClass="!text-[22px] !font-bold !text-black !max-w-[600px] !leading-[1.2em]"
                  descClass="text-[22px] font-normal text-black max-w-[600px]"
                  icon="https://res.cloudinary.com/demw7uh0v/image/upload/v1705761658/Graceland%20Psychiatry%20web%20design/verified_1_of7boi.png"
                  title={
                    "Are experiencing both addiction and mental health symptoms"
                  }
                  serviceTitle
                />
                <BoxIcon
                  titleClass="!text-[22px] !font-bold !text-black !max-w-[600px] !leading-[1.2em]"
                  descClass="text-[22px] font-normal text-black max-w-[600px]"
                  icon="https://res.cloudinary.com/demw7uh0v/image/upload/v1705761658/Graceland%20Psychiatry%20web%20design/verified_1_of7boi.png"
                  title={
                    "Need more structure than traditional outpatient therapy provides"
                  }
                  serviceTitle
                />
                <BoxIcon
                  titleClass="!text-[22px] !font-bold !text-black !max-w-[600px] !leading-[1.2em]"
                  descClass="text-[22px] font-normal text-black max-w-[600px]"
                  icon="https://res.cloudinary.com/demw7uh0v/image/upload/v1705761658/Graceland%20Psychiatry%20web%20design/verified_1_of7boi.png"
                  title={"Are stepping down from inpatient treatment or detox"}
                  serviceTitle
                />
                <BoxIcon
                  titleClass="!text-[22px] !font-bold !text-black !max-w-[600px] !leading-[1.2em]"
                  descClass="text-[22px] font-normal text-black max-w-[600px]"
                  icon="https://res.cloudinary.com/demw7uh0v/image/upload/v1705761658/Graceland%20Psychiatry%20web%20design/verified_1_of7boi.png"
                  title={
                    "Are ready to pursue recovery in a safe, supportive, and professional setting"
                  }
                  serviceTitle
                />
              </div>
            </div>
            <div className="relative flex w-full">
              <Image
                src="https://res.cloudinary.com/davidleo/image/upload/v1753771569/graceland/Union_5_p6ejjj.png"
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
