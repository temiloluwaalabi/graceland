"use client";
import Image from "next/image";
import React, { useEffect, useState } from "react";
import ReactPlayer from "react-player";

import ClientOnly from "@/components/client-only";
import MaxWidthContainer from "@/components/layout/max-width-container";
import Container from "@/components/shared/Container";
import BoxIcon from "@/components/shared/IconBox";
import Navbar from "@/components/shared/navbar/Navbar";
import Newsletter from "@/components/shared/Newsletter";
import SSServiceHeader from "@/components/shared/SSServiceHeader";

export interface VideoMetadata {
  title: string;
  author: string;
  thumbnail: string;
}

export interface VideoDataState {
  [key: number]: VideoMetadata;
}

export default function SpravatoPage() {
  const [videoData, setVideoData] = useState<VideoDataState>({});
  const [loading, setLoading] = useState(true);
  // const playerRef1 = useRef(null);
  // const playerRef2 = useRef(null);

  const videos = React.useMemo(
    () => [
      {
        id: 1,
        url: "https://youtu.be/28B6Ass2iq8?si=WRWEdVpFu1w92ZbB",
        videoId: "28B6Ass2iq8",
      },
      {
        id: 2,
        url: "https://youtu.be/OK8sdYgDiao",
        videoId: "OK8sdYgDiao",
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
        title="Spravato® (Esketamine) Therapy for Depression"
        extraClass="!px-0 !py-0 !rounded-none !bg-black"
        minExtraClass="!rounded-none !h-[80vh] lg:!h-[790px] xl:!h-[875px] 2xl:!h-[905px] !bg-black"
        btn
        titleClass="max-w-[90%] font-mona-sans sm:max-w-[600px] md:max-w-[700px] lg:max-w-[800px] text-[24px] sm:text-[28px] md:text-[32px] lg:text-[36px] xl:text-[40px]"
        desc="Spravato® at Graceland Psychiatry is an FDA-approved breakthrough treatment for adults battling Treatment-Resistant Depression. Administered as a nasal spray alongside an oral antidepressant, Spravato® works differently from traditional medications by targeting the brain's glutamate system offering rapid relief where other treatments have failed."
        desc2="Clinical studies show over 60% of patients experience significant improvement, with 52% achieving full remission, all with minimal side effects."
        backgroundImage="https://res.cloudinary.com/davidleo/image/upload/v1753875174/graceland/Frame_1707479034_lijcgk.png"
        layoverClass="rounded-none hidden"
        highlightColor="text-primary-500"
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

      <MaxWidthContainer>
        <div className="grid grid-cols-1 items-center justify-center gap-[20px] sm:gap-[25px] md:gap-[30px] lg:grid-cols-2 lg:gap-[36px]">
          <BoxIcon
            titleClass="!text-[32px] !font-bold !text-black !max-w-[450px] !leading-[1.2em]"
            descClass="text-[22px] font-normal text-black max-w-[463px]"
            icon="https://res.cloudinary.com/demw7uh0v/image/upload/v1705761658/Graceland%20Psychiatry%20web%20design/verified_1_of7boi.png"
            title={"Treatment-Resistant Depression (TRD)"}
            desc={
              "If you've tried two or more antidepressants at the right dose and duration without noticeable improvement, you may be experiencing treatment-resistant depression. Spravato® offers a new path forward by working differently from standard medications, often producing results within days."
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
        </div>
      </MaxWidthContainer>

      <MaxWidthContainer>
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
          <div className="grid grid-cols-1 gap-12 px-4 lg:grid-cols-2 2xl:px-20">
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
      </MaxWidthContainer>

      <Newsletter />
    </main>
  );
}
