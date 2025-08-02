"use client";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";

import MaxWidthContainer from "@/components/layout/max-width-container";
import { FooterLinks } from "@/constants";
import { delayedFadeInUp, fadeInUp } from "@/lib/animations/variants";

import FooterWidget from "./FooterWidget";

const Footer = () => {
  return (
    <MaxWidthContainer
      className="relative !mt-0 !mb-0 flex h-full flex-col"
      innerClass="!mt-0 !pt-0"
    >
      <div className="absolute top-0 left-0 z-10 h-full w-full bg-black/45" />
      <div className="absolute bottom-0 left-0 z-0 flex h-full w-full items-center justify-end overflow-hidden">
        <Image
          fill
          src="https://res.cloudinary.com/davidleo/image/upload/v1753710076/graceland/gradientBg_pgu9p6.png"
          priority
          alt="hero image"
          quality={100}
          className="hidden h-auto w-auto object-cover md:flex"
        />
        <Image
          fill
          src="https://res.cloudinary.com/davidleo/image/upload/v1753710075/graceland/gradientBg_1_abb4ii.png"
          priority
          alt="hero image"
          quality={100}
          className="h-auto w-auto object-cover object-bottom md:hidden"
        />
      </div>

      <div className="relative z-20 grid grid-cols-1 gap-[20px] rounded-[28px] bg-[#000000]/40 px-4 py-[32px] md:grid-cols-6 md:gap-[40px] lg:!grid-cols-12 lg:px-10 xl:gap-[80px]">
        <Link href="/" className="z-20 col-span-6 md:col-span-2 lg:!col-span-3">
          <Image
            width={225}
            height={73}
            alt="logo"
            className="object-coverw-[120px] h-auto lg:w-auto"
            src={`https://res.cloudinary.com/demw7uh0v/image/upload/v1705423835/Graceland%20Psychiatry%20web%20design/icon%20folder/Graceland_psychiatry_logo_apzdpx.png`}
          />
        </Link>
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="base-normal col-span-6 flex flex-col gap-5 px-2 md:col-span-4 lg:!col-span-5"
        >
          <h4 className="text-primary-500 h6-semibold">Contact</h4>

          <div className="flex flex-col gap-5">
            <div className="flex items-center gap-2">
              <span className="text-white">Call/Text:</span>
              <p className="link-medium text-primary-500 cursor-pointer hover:brightness-75">
                <Link className="text-white" href="tel:+12108685801">
                  210-868-5801
                </Link>
              </p>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-white">Email:</span>
              <Link
                className="link-medium cursor-pointer text-white hover:brightness-75"
                href="mailto:contact@gracelandpsychiatry.com"
              >
                <p
                  style={{
                    overflowWrap: "anywhere",
                  }}
                  className="line-clamp-1 text-ellipsis"
                >
                  contact@gracelandpsychiatry.com
                </p>
              </Link>
            </div>
            <p className="base-normal text-white">
              11212 State Hwy 151, Plaza 2, Suite 120, <br /> San Antonio, TX
              78251
            </p>
            <p className="base-normal max-w-[330px] text-white">
              2411 NE Interstate 410 Loop, Suite 114 <br /> San Antonio, TX
              78217
            </p>
            <p className="base-normal text-white">
              790 Generations Drive <br /> Suite 210, New Braunfels, TX 78130
            </p>
            <p className="base-normal text-white">
              619 N Providence Road, Columbia, MO 65203
            </p>
          </div>
        </motion.div>
        {FooterLinks.map((footerLink) => (
          <div
            key={footerLink.title}
            className={`xxs:col-span-6 w-full py-4 sm:col-span-3 md:py-0 lg:!col-span-2`}
          >
            <FooterWidget title={footerLink.title} links={footerLink.links} />
          </div>
        ))}
      </div>

      <div className="relative z-50 mt-[48px] flex flex-col gap-[41px]">
        <div className="flex flex-col items-center justify-between gap-y-5 text-white md:flex-row">
          <motion.p
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="link-medium"
          >
            © 2025 GraceLand Psychiatry. All Rights Reserved.
          </motion.p>
          <motion.div
            variants={delayedFadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="flex gap-[34.5px]"
          >
            <p>Privacy Policy</p>
            {/* <Link href="https://www.facebook/graceland">
              <Image
                src="https://res.cloudinary.com/demw7uh0v/image/upload/v1705762583/Graceland%20Psychiatry%20web%20design/facebook_ngzqpq.png"
                width={42}
                height={42}
                alt="Facebook Icon"
                className="object-cover"
              />
            </Link>
            <Link href="https://www.tiktok/graceland">
              <Image
                src="https://res.cloudinary.com/demw7uh0v/image/upload/v1705761652/Graceland%20Psychiatry%20web%20design/tiktok_1_xlzsgu.png"
                width={42}
                height={42}
                alt="Tiktok Icon"
                className="object-cover"
              />
            </Link>
            <Link href="https://www.youtube/graceland">
              <Image
                src="https://res.cloudinary.com/demw7uh0v/image/upload/v1705762576/Graceland%20Psychiatry%20web%20design/c68c5570f0c09d9d69f3f39695b10fa7_animdv.png"
                width={42}
                height={42}
                alt="Yotube Icon"
                className="object-cover"
              />
            </Link> */}
          </motion.div>
        </div>
      </div>
    </MaxWidthContainer>
  );
};

export default Footer;
