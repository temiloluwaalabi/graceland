"use client";
import { motion } from "framer-motion";
import { FooterLinks } from "@/constants";
import FooterWidget from "./FooterWidget";
import Link from "next/link";
import Image from "next/image";
import { Separator } from "@/components/ui/separator";
import { delayedFadeInUp, fadeInUp } from "@/lib/animations/variants";

const Footer = () => {
  return (
    <section className="bg-black padding flex flex-col gap-[55px] md:gap-[127px]">
      <div className="grid grid-cols-1 md:grid-cols-6 lg:grid-cols-12  gap-[35px] md:gap-[40px] xl:gap-[80px]">
        <Link href="/" className="col-span-6 md:col-span-2 lg:col-span-2">
          <Image
            width={225}
            height={73}
            alt="logo"
            className="object-cover w-auto h-auto"
            src={`https://res.cloudinary.com/demw7uh0v/image/upload/v1705423835/Graceland%20Psychiatry%20web%20design/icon%20folder/Graceland_psychiatry_logo_apzdpx.png`}
          />
        </Link>
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-col gap-5 px-2 col-span-6 md:col-span-4 lg:col-span-6 "
        >
          <h4 className="text-primary-500 h6-semibold">Contact</h4>
          <div className="flex flex-col gap-5">
            <p className="link-medium text-white ">
              Call/Text: <Link href="tel:+12108685801">210-868-5801</Link>
            </p>
            <p className="link-medium text-white mr-4">
              Email:{" "}
              <Link href="mailto:contact@gracelandpsychiatry.com">
                contact@graceland
                <br className="sx:hidden" />
                psychiatry.com
              </Link>
            </p>
            <p className="link-medium text-white ">
              Christus Santa Rosa, 11212 State Hwy 151, Plaza 2, Suite 120, San
              Antonio, TX 78251
            </p>
            <p className="link-medium text-white ">
              2411 NE Interstate 410 Loop, Suite 114 San Antonio, TX 78217, USA
            </p>
          </div>
        </motion.div>
        {FooterLinks.map((footerLink, index) => (
          <div
            key={footerLink.title}
            className={`w-full py-4 md:py-0 xxs:col-span-6 sm:col-span-3 lg:col-span-2`}
          >
            <FooterWidget title={footerLink.title} links={footerLink.links} />
          </div>
        ))}
      </div>

      <div className="flex flex-col gap-[41px]">
        <Separator className="bg-white" />
        <div className="text-white flex flex-col md:flex-row gap-y-5 items-center justify-between">
          <motion.p
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="link-medium"
          >
            © 2023 GraceLand Psychiatry. All Rights Reserved.
          </motion.p>
          <motion.div
            variants={delayedFadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="flex gap-[34.5px]"
          >
            <Link href="https://www.facebook/graceland">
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
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Footer;
