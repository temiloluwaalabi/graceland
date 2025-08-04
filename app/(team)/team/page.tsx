"use client";
import { motion } from "framer-motion";
import Image from "next/image";

import TeamCard from "@/components/cards/TeamCard";
import MaxWidthContainer from "@/components/layout/max-width-container";
import Navbar from "@/components/shared/navbar/Navbar";
import Newsletter from "@/components/shared/Newsletter";
import { TeamMembers } from "@/constants";
import { delayedFadeInUp, fadeInUp } from "@/lib/animations/variants";

const TeamPage = () => {
  return (
    <>
      <Navbar transparent={true} />
      <Image
        src="https://res.cloudinary.com/davidleo/image/upload/v1753773393/graceland/Frame_1707479076_2_dryhzy.png"
        alt="drop"
        width={632}
        height={520}
        className="absolute top-0 left-0 -mt-[30%] ml-[10%] w-[1000px] object-cover object-top 2xl:-mt-[20%]"
      />
      <div className="z-20 flex flex-col items-center justify-center gap-[15px] px-4 pt-[200px] pb-14 text-white sm:pt-[220px] md:gap-[20px] md:pt-[200px] lg:pt-[280px] 2xl:pb-20">
        <motion.h1
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="h2-semibold text-primary-dark-blue font-mona-sans text-center"
        >
          MEET <br /> <span className="text-[#00ACEA]">OUR CLINICAL</span> TEAM
        </motion.h1>
        <motion.p
          variants={delayedFadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="body-normal text-primary-dark-blue xs:max-w-[80%] max-w-[90%] text-center sm:max-w-[400px] md:max-w-[500px] lg:max-w-[823px]"
        >
          Our team of dedicated mental health professionals is passionately
          committed to supporting the holistic well-being of every client we
          serve.
        </motion.p>
      </div>

      <MaxWidthContainer className="mb-zero px-4 sm:px-6 lg:px-8">
        <div className="space-y-[50px] md:space-y-[70px]">
          {/* Physicians Section */}
          <div className="flex flex-col gap-6 md:gap-10">
            <h3 className="h2-semibold text-primary-500 text-center">
              Physicians
            </h3>
            <div className="xs:grid-cols-2 grid grid-cols-1 gap-4 sm:gap-6 lg:grid-cols-4 xl:grid-cols-4">
              {TeamMembers.filter((team) =>
                team.categories?.includes("physician")
              ).map((member, index) => (
                <div key={member.name} className="w-full">
                  <TeamCard
                    index={index}
                    name={member.name}
                    image={member.image}
                    slug={member.slug}
                    occu={member.occu}
                    occuTwo={member.occuTwo}
                    position={member.position}
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Nurse Practitioners Section */}
          <div className="flex flex-col items-center gap-6 md:gap-10">
            <h3 className="h2-semibold text-primary-500 max-w-[954px] px-4 text-center">
              Psychiatric Nurse Practitioners/Physician Assistants
            </h3>
            <div className="xs:grid-cols-2 grid w-full grid-cols-1 gap-4 sm:gap-6 lg:grid-cols-4 xl:grid-cols-4">
              {TeamMembers.filter((team) =>
                team.categories?.includes("nurse")
              ).map((member, index) => (
                <div key={member.name} className="w-full">
                  <TeamCard
                    index={index}
                    slug={member.slug}
                    name={member.name}
                    image={member.image}
                    occu={member.occu}
                    occuTwo={member.occuTwo}
                    position={member.position}
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Therapists Section */}
          <div className="flex flex-col gap-6 md:gap-10">
            <h3 className="h2-semibold text-primary-500 text-center">
              Therapist
            </h3>
            <div className="xs:grid-cols-2 grid grid-cols-1 gap-4 sm:gap-6 lg:grid-cols-4 xl:grid-cols-4">
              {TeamMembers.filter((team) =>
                team.categories?.includes("therapist")
              ).map((member, index) => (
                <div key={member.name} className="w-full">
                  <TeamCard
                    index={index}
                    name={member.name}
                    image={member.image}
                    occu={member.occu}
                    occuTwo={member.occuTwo}
                    slug={member.slug}
                    position={member.position}
                  />
                </div>
              ))}
            </div>
          </div>

          {/* IOP Mental Health Specialists Section */}
          <div className="flex flex-col gap-6 md:gap-10">
            <h3 className="h2-semibold text-primary-500 text-center">
              IOP Mental Health Specialists
            </h3>
            <div className="xs:grid-cols-2 grid grid-cols-1 gap-4 sm:gap-6 lg:grid-cols-4 xl:grid-cols-4">
              {TeamMembers.filter((team) =>
                team.categories?.includes("mental")
              ).map((member, index) => (
                <div key={member.name} className="w-full">
                  <TeamCard
                    index={index}
                    name={member.name}
                    image={member.image}
                    occu={member.occu}
                    occuTwo={member.occuTwo}
                    slug={member.slug}
                    position={member.position}
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </MaxWidthContainer>
      <Newsletter />
    </>
  );
};

export default TeamPage;
