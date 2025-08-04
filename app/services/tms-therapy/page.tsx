"use client";
import Image from "next/image";
import React, { useEffect, useState } from "react";
import ReactPlayer from "react-player";

import ClientOnly from "@/components/client-only";
import MaxWidthContainer from "@/components/layout/max-width-container";
import BoxIcon from "@/components/shared/IconBox";
import Navbar from "@/components/shared/navbar/Navbar";
import Newsletter from "@/components/shared/Newsletter";
import SSServiceHeader from "@/components/shared/SSServiceHeader";

import { VideoDataState, VideoMetadata } from "../spravato/page";

export default function SpravatoPage() {
  const [videoData, setVideoData] = useState<VideoDataState>({});
  const [loading, setLoading] = useState(true);

  const videos = React.useMemo(
    () => [
      {
        id: 1,
        url: "https://youtu.be/s6XducpvCU4",
        videoId: "s6XducpvCU4",
      },
      {
        id: 2,
        url: "https://youtu.be/gW3kPC36fSU",
        videoId: "gW3kPC36fSU",
      },
      {
        id: 3,
        url: "https://youtu.be/937QadE0j1U",
        videoId: "937QadE0j1U",
      },
      {
        id: 4,
        url: "https://youtu.be/fDBGD1jUN-U",
        videoId: "fDBGD1jUN-U",
      },
      {
        id: 5,
        url: "https://youtu.be/bJxgh5K_Mo0",
        videoId: "bJxgh5K_Mo0",
      },
    ],
    []
  );

  // Function to extract video ID from URL
  const extractVideoId = (url: string) => {
    const match = url.match(
      /(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/)([^&\n?#]+)/
    );
    return match ? match[1] : null;
  };

  // Fetch video metadata using YouTube oEmbed API (no API key required)
  const fetchVideoData = async (videoId: string): Promise<VideoMetadata> => {
    try {
      const response = await fetch(
        `https://www.youtube.com/oembed?url=https://www.youtube.com/watch?v=${videoId}&format=json`
      );
      const data = await response.json();
      return {
        title: data.title,
        author: data.author_name,
        thumbnail: data.thumbnail_url,
      };
    } catch (error) {
      console.error("Error fetching video data:", error);
      return { title: "Video Title", author: "Channel Name", thumbnail: "" };
    }
  };

  useEffect(() => {
    const loadVideoData = async () => {
      const dataPromises = videos.map(async (video) => {
        const videoId = extractVideoId(video.url) || video.videoId;
        const data = await fetchVideoData(videoId);
        return { [video.id]: data };
      });

      const results = await Promise.all(dataPromises);
      const combinedData = results.reduce(
        (acc, curr) => ({ ...acc, ...curr }),
        {}
      );
      setVideoData(combinedData);
      setLoading(false);
    };

    loadVideoData();
  }, [videos]);

  const handlePlayerReady = (playerId: number) => {
    console.log(`Player ${playerId} is ready`);
  };

  return (
    <main>
      <Navbar transparent={true} />
      <SSServiceHeader
        title="About TMS Therapy at Graceland Psychiatry"
        extraClass="!px-0 !py-0 !rounded-none !bg-black"
        minExtraClass="!rounded-none !h-[90vh] lg:!h-[790px] xl:!h-[875px] 2xl:!h-[905px] !bg-black"
        btn
        titleClass="max-w-[90%] font-mona-sans sm:max-w-[500px] md:max-w-[600px] text-[24px] sm:text-[28px] md:text-[32px] lg:text-[36px] xl:text-[40px]"
        desc="At Graceland Psychiatry, we offer Transcranial Magnetic Stimulation (TMS) an FDA-approved neuromodulation treatment for patients suffering from treatment-resistant depression, anxiety and OCD, especially when traditional medications have not provided sufficient relief. TMS uses magnetic fields to stimulate nerve cells in the brain, targeting areas involved in mood regulation."
        desc2="This advanced therapy is especially effective for Treatment-Resistant Depression (TRD) and offers hope to those who are seeking an alternative to medication. Our TMS program is conducted in a safe, comfortable, and outpatient setting, allowing you to continue your daily routine with minimal interruption."
        backgroundImage="https://res.cloudinary.com/davidleo/image/upload/v1754174049/graceland/Frame_1707479034_1_pleuvp.png"
        layoverClass="rounded-none hidden"
      />
      <MaxWidthContainer className="!py-0">
        <section className="space-y-6 px-4 py-8 sm:space-y-8 sm:px-6 sm:py-10 md:space-y-10 md:px-8 lg:px-0 lg:!py-20">
          <div className="grid grid-cols-1 items-center justify-center gap-[20px] sm:gap-[25px] md:gap-[30px] lg:grid-cols-2 lg:gap-[36px]">
            <div className="relative order-2 flex w-full justify-center lg:order-1">
              <Image
                src="https://res.cloudinary.com/davidleo/image/upload/v1753771569/graceland/Union_u8dgx6.png"
                alt="Psychiatric Image One"
                height={500}
                width={393}
                className="h-[300px] w-full max-w-[400px] rounded-[20px] object-cover sm:h-[400px] sm:max-w-[450px] sm:rounded-[30px] md:h-[500px] md:max-w-[500px] md:rounded-[40px] lg:!h-[700px] lg:max-w-[550px] lg:rounded-[50px] xl:w-[612px] xl:rounded-[58px]"
              />
            </div>
            <div className="order-1 lg:order-2">
              <div className="flex w-full flex-col gap-3 sm:gap-4 md:gap-5 lg:max-w-[670px] xl:pl-[40px]">
                <h3 className="h2-semibold text-primary-500 text-[20px] sm:text-[24px] md:text-[28px] lg:text-[32px] xl:text-[36px]">
                  How TMS Works
                </h3>
                <p className="body-normal text-sm leading-relaxed sm:text-base md:text-lg lg:text-base">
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
                  individuals battling depression. By jumpstarting the
                  brain&apos;s natural healing processes, TMS offers a
                  medication-free alternative to improving mental health. TMS is
                  safe, well-tolerated, and doesn&apos;t involve sedation or
                  systemic side effects. Each session typically lasts 20–30
                  minutes, five days a week for several weeks, and is fully
                  supervised by our compassionate clinical team who tailor the
                  treatment to your unique brain pattern and monitor your
                  progress every step of the way.
                </p>
              </div>
            </div>
          </div>
          <div className="!mt-10 grid grid-cols-1 items-center justify-center gap-[20px] sm:gap-[25px] md:gap-[30px] lg:grid-cols-2 lg:gap-[36px]">
            <div className="space-y-3 sm:space-y-4 md:space-y-5">
              <div className="flex w-full flex-col gap-3 sm:gap-4 md:gap-5 lg:max-w-[670px]">
                <h3 className="h2-semibold text-primary-500 text-[20px] sm:text-[24px] md:text-[28px] lg:text-[32px] xl:text-[36px]">
                  Is TMS Therapy Right for You?
                </h3>
                <p className="body-normal text-sm leading-relaxed sm:text-base md:text-lg lg:text-base">
                  TMS (Transcranial Magnetic Stimulation) is an FDA-cleared,
                  non-invasive treatment option for adults struggling with Major
                  Depressive Disorder, especially when traditional medications
                  haven&apos;t provided lasting results. It&apos;s also showing
                  promise for conditions like anxiety, OCD, and PTSD.
                </p>
              </div>
              <div className="space-y-2 sm:space-y-3">
                <h4 className="h5-semibold text-[16px] sm:text-[18px] md:text-[20px] lg:text-[22px]">
                  You may be a good candidate for TMS if:
                </h4>
                <BoxIcon
                  titleClass="!text-[18px] sm:!text-[20px] md:!text-[24px] lg:!text-[26px] xl:!text-[28px] !font-bold !text-black !max-w-[90%] sm:!max-w-[450px] md:!max-w-[500px] lg:!max-w-[512px] !leading-[1.2em]"
                  descClass="text-[16px] sm:text-[18px] md:text-[20px] lg:text-[22px] font-normal text-black max-w-[90%] sm:max-w-[400px] md:max-w-[450px] lg:max-w-[463px]"
                  icon="https://res.cloudinary.com/demw7uh0v/image/upload/v1705761658/Graceland%20Psychiatry%20web%20design/verified_1_of7boi.png"
                  title={
                    "You've tried two or more anti-depressants without consistent relief"
                  }
                  serviceTitle
                />
                <BoxIcon
                  titleClass="!text-[18px] sm:!text-[20px] md:!text-[24px] lg:!text-[26px] xl:!text-[28px] !font-bold !text-black !max-w-[90%] sm:!max-w-[450px] md:!max-w-[500px] lg:!max-w-[512px] !leading-[1.2em]"
                  descClass="text-[16px] sm:text-[18px] md:text-[20px] lg:text-[22px] font-normal text-black max-w-[90%] sm:max-w-[400px] md:max-w-[450px] lg:max-w-[463px]"
                  icon="https://res.cloudinary.com/demw7uh0v/image/upload/v1705761658/Graceland%20Psychiatry%20web%20design/verified_1_of7boi.png"
                  title={
                    "You experience intolerable side effects from medications"
                  }
                  serviceTitle
                />
                <BoxIcon
                  titleClass="!text-[18px] sm:!text-[20px] md:!text-[24px] lg:!text-[26px] xl:!text-[28px] !font-bold !text-black !max-w-[90%] sm:!max-w-[450px] md:!max-w-[500px] lg:!max-w-[512px] !leading-[1.2em]"
                  descClass="text-[16px] sm:text-[18px] md:text-[20px] lg:text-[22px] font-normal text-black max-w-[90%] sm:max-w-[400px] md:max-w-[450px] lg:max-w-[463px]"
                  icon="https://res.cloudinary.com/demw7uh0v/image/upload/v1705761658/Graceland%20Psychiatry%20web%20design/verified_1_of7boi.png"
                  title={
                    "You can commit to 36 sessions over 6 to 7 week period"
                  }
                  serviceTitle
                />
              </div>
            </div>
            <div className="relative order-first flex w-full justify-center lg:order-last">
              <Image
                src="https://res.cloudinary.com/davidleo/image/upload/v1753771569/graceland/Union_1_s1wkhl.png"
                alt="Psychiatric Image One"
                height={440}
                width={393}
                className="h-[300px] w-full max-w-[400px] rounded-[20px] object-cover sm:h-[400px] sm:max-w-[450px] sm:rounded-[30px] md:h-[500px] md:max-w-[500px] md:rounded-[40px] lg:!h-[700px] lg:max-w-[550px] lg:rounded-[50px] xl:w-[612px] xl:rounded-[58px]"
              />
            </div>
          </div>
          <div className="flex flex-col items-center justify-center gap-10 px-4 sm:px-6 md:px-8 lg:px-0">
            <h4 className="h3-semibold text-primary-500 mt-10 max-w-[90%] text-center text-[20px] leading-tight sm:max-w-[600px] sm:text-[24px] md:max-w-[700px] md:text-[28px] lg:max-w-[808px] lg:text-[32px] xl:text-[36px]">
              Educational Videos on TMS (Transcranial Magnetic Stimulation)
            </h4>
            {loading ? (
              <div className="grid grid-cols-1 gap-24 px-4 lg:grid-cols-2 lg:px-20">
                {[1, 2].map((i) => (
                  <div key={i} className="animate-pulse space-y-4">
                    <div className="mb-2 h-8 rounded bg-gray-300"></div>
                    <div className="mb-4 h-4 w-3/4 rounded bg-gray-200"></div>
                    <div className="relative h-[300px] rounded-xl bg-gray-300 lg:h-[615px]"></div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="grid w-full grid-cols-1 gap-12 px-4 lg:grid-cols-2">
                {/* First Video */}
                {videos.map((vid) => (
                  <div key={vid.id} className="space-y-4">
                    <div className="relative w-full space-y-4 overflow-hidden rounded-xl bg-white p-4 shadow">
                      <ClientOnly>
                        <ReactPlayer
                          // ref={playerRef1}
                          src={vid.url}
                          controls={true}
                          height="400px"
                          width="100%"
                          className="rounded-xl"
                          onReady={() => handlePlayerReady(vid.id)}
                        />
                        <div className="space-y-2">
                          <h2 className="line-clamp-2 text-xl font-bold text-gray-900">
                            {videoData[1]?.title || "Loading..."}
                          </h2>
                          <p className="flex items-center gap-2 text-sm text-gray-600">
                            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-red-600 text-xs font-bold text-white">
                              ▶
                            </span>
                            {videoData[1]?.author || "Loading..."}
                          </p>
                        </div>
                      </ClientOnly>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>
      </MaxWidthContainer>
      <Newsletter />
    </main>
  );
}
