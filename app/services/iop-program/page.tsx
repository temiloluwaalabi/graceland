import Image from "next/image";
import React from "react";

import MaxWidthContainer from "@/components/layout/max-width-container";
import BoxIcon from "@/components/shared/IconBox";
import Navbar from "@/components/shared/navbar/Navbar";
import Newsletter from "@/components/shared/Newsletter";
import SSServiceHeader from "@/components/shared/SSServiceHeader";

export default function SpravatoPage() {
  return (
    <main>
      <Navbar transparent={true} />
      <SSServiceHeader
        title="Dual Diagnosis Intensive Outpatient Program (IOP)"
        extraClass="!px-0 !py-0 !rounded-none !bg-black"
        minExtraClass="!rounded-none !h-[70vh] lg:!h-[790px] xl:!h-[875px] 2xl:!h-[905px] !bg-black"
        btn
        showDescD
        titleClass="max-w-[90%] font-mona-sans sm:max-w-[600px] md:max-w-[700px] lg:max-w-[800px] text-[24px] sm:text-[28px] md:text-[32px] lg:text-[36px] xl:text-[40px]"
        desc="Comprehensive Care for Mental Health & Addiction All in One Program."
        backgroundImage="https://res.cloudinary.com/davidleo/image/upload/v1753915396/graceland/Rectangle_57_beb9wy.png"
        layoverClass="rounded-none hidden"
      />
      <MaxWidthContainer>
        <section className="space-y-10 px-4 py-8 sm:space-y-12 sm:px-6 sm:py-10 md:space-y-15 md:px-8 lg:space-y-20 lg:px-0">
          {/* Section 1: Why Dual Diagnosis */}
          <div className="grid grid-cols-1 items-center justify-center gap-[20px] sm:gap-[25px] md:gap-[30px] lg:grid-cols-2 lg:gap-[36px]">
            <div className="relative order-2 flex w-full justify-center lg:order-1">
              <Image
                src="https://res.cloudinary.com/davidleo/image/upload/v1753771567/graceland/Union_2_ko8oe3.png"
                alt="Psychiatric Image One"
                height={500}
                width={393}
                className="h-[300px] w-full max-w-[400px] rounded-[20px] object-cover sm:h-[400px] sm:max-w-[450px] sm:rounded-[30px] md:h-[500px] md:max-w-[500px] md:rounded-[40px] lg:h-[600px] lg:max-w-[550px] lg:rounded-[50px] xl:h-[700px] xl:w-[612px] xl:rounded-[58px]"
              />
            </div>
            <div className="order-1 lg:order-2">
              <div className="flex w-full flex-col gap-3 sm:gap-4 md:gap-5 lg:max-w-[670px] xl:pl-[40px]">
                <h3 className="h2-semibold text-primary-500 text-[20px] sm:text-[24px] md:text-[28px] lg:text-[32px] xl:text-[36px]">
                  Why Dual Diagnosis?
                </h3>
                <p className="body-normal text-sm leading-relaxed sm:text-base md:text-lg lg:text-base">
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

          {/* Section 2: What Is Dual Diagnosis */}
          <div className="grid grid-cols-1 items-center justify-center gap-[20px] sm:gap-[25px] md:gap-[30px] lg:grid-cols-2 lg:gap-[36px]">
            <div className="space-y-3 sm:space-y-4 md:space-y-5">
              <div className="flex w-full flex-col gap-3 sm:gap-4 md:gap-5 lg:max-w-[670px]">
                <h3 className="h2-semibold text-primary-500 text-[20px] sm:text-[24px] md:text-[28px] lg:text-[32px] xl:text-[36px]">
                  What Is Dual Diagnosis?
                </h3>
                <p className="body-normal text-sm leading-relaxed sm:text-base md:text-lg lg:text-base">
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
                <h4 className="h5-semibold text-[16px] sm:text-[18px] md:text-[20px] lg:text-[22px]">
                  We treat co-occurring diagnoses such as:
                </h4>
                <div className="space-y-1 sm:space-y-2">
                  {[
                    "Depression",
                    "Anxiety",
                    "PTSD",
                    "Bipolar Disorder",
                    "ADHD",
                    "Schizophrenia",
                  ].map((condition) => (
                    <BoxIcon
                      key={condition}
                      titleClass="!text-[16px] sm:!text-[18px] md:!text-[20px] lg:!text-[22px] !font-bold !text-black !max-w-[90%] sm:!max-w-[500px] md:!max-w-[550px] lg:!max-w-[600px] !leading-[1.2em]"
                      descClass="text-[16px] sm:text-[18px] md:text-[20px] lg:text-[22px] font-normal text-black max-w-[90%] sm:max-w-[500px] md:max-w-[550px] lg:max-w-[600px]"
                      icon="https://res.cloudinary.com/demw7uh0v/image/upload/v1705761658/Graceland%20Psychiatry%20web%20design/verified_1_of7boi.png"
                      title={condition}
                      serviceTitle
                    />
                  ))}
                </div>
              </div>
            </div>
            <div className="relative order-first flex w-full justify-center lg:order-last">
              <Image
                src="https://res.cloudinary.com/davidleo/image/upload/v1753771570/graceland/Union_3_hgxahy.png"
                alt="Psychiatric Image One"
                height={440}
                width={393}
                className="h-[300px] w-full max-w-[400px] rounded-[20px] object-cover sm:h-[400px] sm:max-w-[450px] sm:rounded-[30px] md:h-[500px] md:max-w-[500px] md:rounded-[40px] lg:h-[650px] lg:max-w-[550px] lg:rounded-[50px] xl:h-[750px] xl:w-[612px] xl:rounded-[58px]"
              />
            </div>
          </div>

          {/* Section 3: Program Highlights */}
          <div className="grid grid-cols-1 items-center justify-center gap-[20px] sm:gap-[25px] md:gap-[30px] lg:grid-cols-2 lg:gap-[36px]">
            <div className="relative order-2 flex w-full justify-center lg:order-1">
              <Image
                src="https://res.cloudinary.com/davidleo/image/upload/v1753771568/graceland/Union_4_sbqmvs.png"
                alt="Psychiatric Image One"
                height={440}
                width={393}
                className="h-[300px] w-full max-w-[400px] rounded-[20px] object-cover sm:h-[400px] sm:max-w-[450px] sm:rounded-[30px] md:h-[500px] md:max-w-[500px] md:rounded-[40px] lg:h-[650px] lg:max-w-[550px] lg:rounded-[50px] xl:h-[750px] xl:w-[612px] xl:rounded-[58px]"
              />
            </div>
            <div className="order-1 space-y-3 sm:space-y-4 md:space-y-5 lg:order-2">
              <div className="flex w-full flex-col gap-3 sm:gap-4 md:gap-5 lg:max-w-[670px]">
                <h3 className="h2-semibold text-primary-500 text-[20px] sm:text-[24px] md:text-[28px] lg:text-[32px] xl:text-[36px]">
                  Program Highlights
                </h3>
                <p className="body-normal text-sm leading-relaxed sm:text-base md:text-lg lg:text-base">
                  Our IOP provides evening, in-person care that supports clients
                  in their recovery while allowing them to maintain work,
                  school, or family responsibilities.
                </p>
              </div>
              <div className="space-y-2">
                <h4 className="h5-semibold text-[16px] sm:text-[18px] md:text-[20px] lg:text-[22px]">
                  Key Features:
                </h4>
                <div className="space-y-1 sm:space-y-2">
                  {[
                    "In-person only program - no virtual option.",
                    "Evening schedule for flexibility and accessibility",
                    "Comprehensive psychiatric evaluation and medication management",
                    "Medication-Assisted Treatment (MAT) with Suboxone for opioid use disorder",
                    "Evidence-based therapies for both mental health and addiction",
                    "Group and individual counseling",
                    "Trauma-informed care, relapse prevention, and life skills training",
                    "Optional Christian faith-based encouragement and support",
                  ].map((feature, index) => (
                    <BoxIcon
                      key={index}
                      titleClass="!text-[16px] text-left sm:!text-[18px] md:!text-[20px] lg:!text-[22px] !font-bold !text-black !max-w-[90%] sm:!max-w-[500px] md:!max-w-[550px] lg:!max-w-[600px] !leading-[1.2em]"
                      descClass="text-[16px] sm:text-[18px] md:text-[20px] lg:text-[22px] font-normal text-black max-w-[90%] sm:max-w-[500px] md:max-w-[550px] lg:max-w-[600px]"
                      icon="https://res.cloudinary.com/demw7uh0v/image/upload/v1705761658/Graceland%20Psychiatry%20web%20design/verified_1_of7boi.png"
                      title={feature}
                      serviceTitle
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Section 4: Who Should Enroll */}
          <div className="grid grid-cols-1 items-center justify-center gap-[20px] sm:gap-[25px] md:gap-[30px] lg:grid-cols-2 lg:gap-[36px]">
            <div className="space-y-3 sm:space-y-4 md:space-y-5">
              <div className="flex w-full flex-col gap-3 sm:gap-4 md:gap-5 lg:max-w-[670px]">
                <h3 className="h2-semibold text-primary-500 text-[20px] sm:text-[24px] md:text-[28px] lg:text-[32px] xl:text-[36px]">
                  Who Should Enroll?
                </h3>
              </div>
              <div className="space-y-2">
                <h4 className="h5-semibold text-[16px] sm:text-[18px] md:text-[20px] lg:text-[22px]">
                  This program is ideal for adults who:
                </h4>
                <div className="space-y-1 sm:space-y-2">
                  {[
                    "Are experiencing both addiction and mental health symptoms",
                    "Need more structure than traditional outpatient therapy provides",
                    "Are stepping down from inpatient treatment or detox",
                    "Are ready to pursue recovery in a safe, supportive, and professional setting",
                  ].map((criteria, index) => (
                    <BoxIcon
                      key={index}
                      titleClass="!text-[16px] sm:!text-[18px] md:!text-[20px] lg:!text-[22px] !font-bold !text-black !max-w-[90%] sm:!max-w-[500px] md:!max-w-[550px] lg:!max-w-[600px] !leading-[1.2em]"
                      descClass="text-[16px] sm:text-[18px] md:text-[20px] lg:text-[22px] font-normal text-black max-w-[90%] sm:max-w-[500px] md:max-w-[550px] lg:max-w-[600px]"
                      icon="https://res.cloudinary.com/demw7uh0v/image/upload/v1705761658/Graceland%20Psychiatry%20web%20design/verified_1_of7boi.png"
                      title={criteria}
                      serviceTitle
                    />
                  ))}
                </div>
              </div>
            </div>
            <div className="relative order-first flex w-full justify-center lg:order-last">
              <Image
                src="https://res.cloudinary.com/davidleo/image/upload/v1753771569/graceland/Union_5_p6ejjj.png"
                alt="Psychiatric Image One"
                height={440}
                width={393}
                className="h-[300px] w-full max-w-[400px] rounded-[20px] object-cover sm:h-[400px] sm:max-w-[450px] sm:rounded-[30px] md:h-[500px] md:max-w-[500px] md:rounded-[40px] lg:h-[650px] lg:max-w-[550px] lg:rounded-[50px] xl:h-[750px] xl:w-[612px] xl:rounded-[58px]"
              />
            </div>
          </div>

          {/* Final Section */}
          <div className="flex items-center justify-center px-4 sm:px-6 md:px-8 lg:px-0">
            <h4 className="h3-semibold text-primary-500 max-w-[90%] text-center text-[20px] leading-tight sm:max-w-[600px] sm:text-[24px] md:max-w-[700px] md:text-[28px] lg:max-w-[808px] lg:text-[32px] xl:text-[36px]">
              Educational Videos on TMS (Transcranial Magnetic Stimulation)
            </h4>
          </div>
        </section>
      </MaxWidthContainer>
      <Newsletter />
    </main>
  );
}
