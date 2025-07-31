"use client";
import { motion } from "framer-motion";
import Image from "next/image";
import { useState } from "react";

import MaxWidthContainer from "@/components/layout/max-width-container";
import Navbar from "@/components/shared/navbar/Navbar";
import { Button } from "@/components/ui/button";
import { delayedFadeInUp, fadeInUp } from "@/lib/animations/variants";

interface Clinic {
  id: string;
  name: string;
  location: string;
  address: string;
  phone: string;
  iframeUrl: string;
  description: string;
}

const clinics: Clinic[] = [
  {
    id: "northeast",
    name: "North East Clinic",
    location: "North East",
    address: "2411 NE Loop 410, Suite 114, San Antonio, TX 78217",
    phone: "(210) 555-0123",
    iframeUrl:
      "https://ehr.charmtracker.com/publicCal.sas?method=getCal&digest=7640ec47ce4b24b63af2f38b429d96020ceb307f0671775bada2c3a3c67628782da6cec48e5020f0a2cf5cdb05f39c3adebf17855dc5f624",
    description:
      "Convenient location serving the Northeast San Antonio area with comprehensive mental health services.",
  },
  {
    id: "westoverhills",
    name: "Westover Hills Clinic",
    location: "Westover Hills",
    address: "11212 State Hwy 151, Plaza 2, Suite 120, San Antonio, TX 78251",
    phone: "(210) 555-0456",
    iframeUrl:
      "https://ehr.charmtracker.com/publicCal.sas?method=getCal&digest=7640ec47ce4b24b6fef42d91763e4a031cda16811de569d1ada2c3a3c67628782da6cec48e5020f0a2cf5cdb05f39c3adebf17855dc5f624",
    description:
      "Serving the West Over Hills community with personalized psychiatric care and therapy services.",
  },
  {
    id: "newbraunfels",
    name: "New Braunfels Clinic",
    location: "New Braunfels",
    address: "790 Generations Drive, Suite 210, New Braunfels, TX 78130",
    phone: "(830) 555-0789",
    iframeUrl:
      "https://ehr.charmtracker.com/publicCal.sas?method=getCal&digest=7640ec47ce4b24b6fef42d91763e4a03146e54a35f9503d7ada2c3a3c67628782da6cec48e5020f0a2cf5cdb05f39c3adebf17855dc5f624",
    description:
      "Extended care to the New Braunfels area with a focus on family-centered mental health treatment.",
  },
];

const BookAppointmentPage = () => {
  const [selectedClinic, setSelectedClinic] = useState<Clinic | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleClinicSelect = (clinic: Clinic) => {
    setIsLoading(true);
    setSelectedClinic(clinic);
    // Small delay to show loading state
    setTimeout(() => setIsLoading(false), 500);
  };

  const handleBackToSelection = () => {
    setSelectedClinic(null);
    setIsLoading(false);
  };

  return (
    <main className="2xl:space-y-10">
      <Navbar transparent={false} />

      {/* Hero Section */}
      <section className="mmd:mx-8 mx-0 mt-6 lg:mx-10">
        <section className="mmd:rounded-[20px] relative flex h-[300px] w-full flex-col items-center justify-center overflow-hidden bg-black/45 px-[20px] py-[60px] sm:h-[350px] sm:rounded-[25px] sm:px-[30px] sm:py-[80px] md:h-[400px] md:rounded-[30px] md:px-[40px] md:py-[100px] lg:h-[480px] lg:rounded-[40px] lg:py-[150px] lg:pr-[53px] lg:pl-[129px]">
          <div className="absolute top-0 left-0 z-10 h-full w-full bg-black/45" />
          <div className="absolute bottom-0 left-0 z-0 flex h-[400px] w-full items-center justify-end overflow-hidden sm:h-[450px] md:h-[500px] lg:h-[600px] xl:h-full">
            <Image
              fill
              src="https://res.cloudinary.com/davidleo/image/upload/v1753771560/graceland/947e96ceefa1fbdcbb1dff8a282a716f4bd0f70b_ys6b4t.png"
              priority
              alt="book appointment hero image"
              quality={100}
              className="h-auto w-auto object-cover object-top"
            />
          </div>
          <div className="z-30 mt-2 flex w-full flex-col items-center justify-center gap-[10px] text-white sm:mt-3 sm:gap-[12px] md:mt-6 md:gap-[15px] lg:mt-3 lg:flex-row lg:items-center lg:justify-between lg:gap-[15px] xl:mt-10 xl:gap-[20px]">
            <motion.h1
              variants={fadeInUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="h1-bold text-center text-[28px] leading-tight sm:text-[36px] md:text-[44px] lg:text-left lg:text-[52px] xl:text-[60px]"
            >
              {selectedClinic
                ? `Book at ${selectedClinic.location}`
                : "Book an Appointment"}
            </motion.h1>
            <motion.p
              variants={delayedFadeInUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="body-normal max-w-[90%] text-center text-sm sm:max-w-[400px] sm:text-base md:max-w-[500px] lg:max-w-[535px] lg:text-left"
            >
              {selectedClinic
                ? "Schedule your appointment using our secure booking system below"
                : "Choose your preferred location and schedule your visit with our compassionate mental health professionals"}
            </motion.p>
          </div>
        </section>
      </section>

      <MaxWidthContainer className="!py-0">
        {!selectedClinic ? (
          /* Location Selection */
          <section className="mx-4 py-[20px] sm:mx-6 sm:py-[20px] md:mx-8 md:py-[30px] lg:mx-10 lg:py-[42px]">
            <div className="mb-8 text-center lg:mb-12">
              <motion.h2
                variants={fadeInUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="h2-semibold text-primary-500 mb-4 text-[24px] sm:text-[28px] md:text-[32px] lg:text-[36px]"
              >
                Select Your Preferred Location
              </motion.h2>
              <motion.p
                variants={delayedFadeInUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="body-normal mx-auto max-w-2xl text-gray-600"
              >
                We have multiple convenient locations to serve you better.
                Choose the clinic that works best for your schedule and
                location.
              </motion.p>
            </div>

            <div className="grid gap-6 md:grid-cols-3">
              {clinics.map((clinic) => (
                <motion.div
                  key={clinic.id}
                  variants={delayedFadeInUp}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  // custom={index}
                  className="group cursor-pointer rounded-[20px] border border-gray-100 bg-white p-6 shadow-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
                  onClick={() => handleClinicSelect(clinic)}
                >
                  <div className="mb-4">
                    <h3 className="h3-semibold text-primary-500 group-hover:text-primary-dark-blue mb-2 transition-colors">
                      {clinic.name}
                    </h3>
                    {/* <p className="mb-4 text-sm text-gray-600">
                    {clinic.description}
                  </p> */}
                  </div>

                  <div className="mb-6 space-y-2">
                    <div className="flex items-start gap-2">
                      <svg
                        className="text-primary-500 mt-0.5 h-4 w-4 flex-shrink-0"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path
                          fillRule="evenodd"
                          d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z"
                          clipRule="evenodd"
                        />
                      </svg>
                      <span className="line-clamp-1 text-sm text-ellipsis text-gray-700">
                        {clinic.address}
                      </span>
                    </div>
                    {/* <div className="flex items-center gap-2">
                    <svg
                      className="text-primary-500 h-4 w-4 flex-shrink-0"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
                    </svg>
                    <span className="text-sm text-gray-700">
                      {clinic.phone}
                    </span>
                  </div> */}
                  </div>

                  <Button className="bg-primary-500 hover:bg-primary-dark-blue w-full cursor-pointer rounded-[12px] px-6 py-3 font-semibold text-white transition-all duration-300 group-hover:shadow-md">
                    Book Appointment
                  </Button>
                </motion.div>
              ))}
            </div>
          </section>
        ) : (
          /* Booking Interface */
          <section className="mx-4 py-[40px] sm:mx-6 sm:py-[50px] md:mx-8 md:py-[60px] lg:mx-10 lg:py-[72px]">
            {/* Back Button & Clinic Info */}
            <div className="mb-8">
              <button
                onClick={handleBackToSelection}
                className="text-primary-500 hover:text-primary-600 mb-6 flex items-center gap-2 font-medium transition-colors"
              >
                <svg
                  className="h-4 w-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M15 19l-7-7 7-7"
                  />
                </svg>
                Back to Location Selection
              </button>

              <div className="mb-8 rounded-[20px] border border-gray-100 bg-white p-6 shadow-lg">
                <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
                  <div>
                    <h3 className="h3-semibold text-primary-500 mb-2">
                      {selectedClinic.name}
                    </h3>
                    <div className="space-y-1">
                      <div className="flex items-center gap-2 text-gray-600">
                        <svg
                          className="text-primary-500 h-4 w-4"
                          fill="currentColor"
                          viewBox="0 0 20 20"
                        >
                          <path
                            fillRule="evenodd"
                            d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z"
                            clipRule="evenodd"
                          />
                        </svg>
                        <span className="text-sm">
                          {selectedClinic.address}
                        </span>
                      </div>
                      {/* <div className="flex items-center gap-2 text-gray-600">
                        <svg
                          className="text-primary-500 h-4 w-4"
                          fill="currentColor"
                          viewBox="0 0 20 20"
                        >
                          <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
                        </svg>
                        <span className="text-sm">{selectedClinic.phone}</span>
                      </div> */}
                    </div>
                  </div>
                  {/* <div className="text-right">
                    <div className="text-primary-dark-blue inline-flex items-center gap-2 rounded-full bg-green-100 px-3 py-1 text-sm font-medium">
                      <div className="bg-primary-dark-blue h-2 w-2 rounded-full"></div>
                      Available for Booking
                    </div>
                  </div> */}
                </div>
              </div>
            </div>

            {/* Booking Instructions */}
            {/* <div className="mb-6 rounded-[16px] border border-blue-200 bg-blue-50 p-4">
            <div className="flex items-start gap-3">
              <svg
                className="mt-0.5 h-5 w-5 flex-shrink-0 text-blue-500"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path
                  fillRule="evenodd"
                  d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z"
                  clipRule="evenodd"
                />
              </svg>
              <div>
                <h4 className="mb-1 font-semibold text-blue-900">
                  Booking Instructions
                </h4>
                <p className="text-sm text-blue-800">
                  Use the calendar below to select your preferred appointment
                  time. If you need assistance or have questions about services,
                  please call us at {selectedClinic.phone}.
                </p>
              </div>
            </div>
          </div> */}

            {/* Booking Iframe */}
            <div className="overflow-hidden rounded-[20px] border border-gray-200 bg-white shadow-lg">
              {isLoading ? (
                <div className="flex h-[600px] items-center justify-center">
                  <div className="text-center">
                    <div className="border-primary-500 mx-auto mb-4 h-12 w-12 animate-spin rounded-full border-b-2"></div>
                    <p className="text-gray-600">Loading booking system...</p>
                  </div>
                </div>
              ) : (
                <iframe
                  width="100%"
                  height="1000"
                  src={selectedClinic.iframeUrl}
                  style={{ overflow: "hidden" }}
                  frameBorder="0"
                  title={`Book appointment at ${selectedClinic.name}`}
                  className="w-full"
                />
              )}
            </div>

            {/* Help Section */}
            {/* <div className="mt-8 text-center">
            <p className="mb-4 text-gray-600">
              Having trouble with booking? Need to reschedule or cancel an
              appointment?
            </p>
            <div className="flex flex-col justify-center gap-4 sm:flex-row">
              <a
                href={`tel:${selectedClinic.phone}`}
                className="bg-primary-500 hover:bg-primary-600 inline-flex items-center justify-center gap-2 rounded-[12px] px-6 py-3 font-semibold text-white transition-colors"
              >
                <svg
                  className="h-4 w-4"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
                </svg>
                Call {selectedClinic.phone}
              </a>
              <a
                href="/contact"
                className="border-primary-500 text-primary-500 hover:bg-primary-50 inline-flex items-center justify-center gap-2 rounded-[12px] border-2 px-6 py-3 font-semibold transition-colors"
              >
                <svg
                  className="h-4 w-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                  />
                </svg>
                Contact Us
              </a>
            </div>
          </div> */}
          </section>
        )}
      </MaxWidthContainer>
    </main>
  );
};

export default BookAppointmentPage;
