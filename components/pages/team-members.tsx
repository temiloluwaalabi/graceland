"use client";
import { motion } from "framer-motion";
import { CircleChevronLeft } from "lucide-react";
import Image from "next/image";
import { useRouter } from "next/navigation";

import Navbar from "@/components/shared/navbar/Navbar";
import { TeamMember } from "@/constants";
import { delayedFadeInUp, fadeInUp } from "@/lib/animations/variants";

import Newsletter from "../shared/Newsletter";
import { Button } from "../ui/button";

type TeamMemberProps = {
  member: TeamMember;
};

const TeamMembersPage = ({ member }: TeamMemberProps) => {
  const router = useRouter();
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
      <div className="z-20 flex flex-col items-center justify-center gap-[15px] px-4 pt-[200px] pb-20 text-white sm:pt-[220px] md:gap-[20px] md:pt-[200px] lg:pt-[280px]">
        <motion.h1
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="h1-bold text-primary-dark-blue text-center"
        >
          {member.name},{member.position}
        </motion.h1>
        <motion.p
          variants={delayedFadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="body-normal text-primary-dark-blue xs:max-w-[80%] max-w-[90%] text-center sm:max-w-[400px] md:max-w-[500px] lg:max-w-[823px]"
        >
          {member.occu}
          {member.occuTwo}
        </motion.p>
      </div>

      <section className="grid grid-cols-1 items-center gap-6 px-4 pb-8 sm:gap-8 sm:px-6 sm:pb-12 md:px-8 md:pb-16 lg:grid-cols-2 lg:gap-10 lg:!px-0 lg:pb-20">
        <div className="relative flex h-[450px] items-center justify-center sm:h-[500px] md:h-[600px] lg:!h-[850px]">
          <Button onClick={() => router.push("/team")}>
            <CircleChevronLeft className="absolute top-0 left-0 z-40 mt-[20px] ml-[20px] size-[60px] cursor-pointer text-white sm:mt-[40px] sm:ml-[40px] sm:size-[80px] md:mt-[60px] md:ml-[50px] md:size-[100px] lg:mt-[82px] lg:ml-[67px] lg:size-[133px]" />
          </Button>

          <Image
            src={member.image}
            fill
            alt="team"
            className="size-full object-cover object-top"
          />
        </div>
        <div className="pr-20">
          <p className="body-normal">{member.content}</p>
        </div>
      </section>
      <Newsletter />
    </>
  );
};

export default TeamMembersPage;
