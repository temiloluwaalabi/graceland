import { Lato } from "next/font/google";
import { Navbar } from "@app/dashboard/Navbar";
import NewsFeed from "@app/dashboard/news-feed/NewsFeed";
import { fetchAssets, fetchGlobalMetrics, fetchMainMarkets } from "@/services/assets";
import { fetchNews } from "@/services/news";
import RightSidebar from "@app/dashboard/right-sidebar/RightSidebar";
import { fetchNewsByIconFilter } from "@/services/search";

// https://blockbeat.slack.com/archives/C044P72JXBR/p1681939782455889
const lato = Lato({
    weight: ["100", "300", "400", "700", "900"],
    subsets: ["latin"],
    display: "swap",
});

export const dynamic = "force-dynamic"; // Opt-out of static rendering for dynamic

export default async function DashboardLayout({ children }) {
    const [staticNews, filteredNews, staticAssets, staticGlobalMetrics, staticMainMarkets] =
        await Promise.all([
            fetchNews(),
            fetchNewsByIconFilter({}),
            fetchAssets(),
            fetchGlobalMetrics(),
            fetchMainMarkets(),
        ]);

    return (
        <>
            {/* @ts-expect-error Async Server Component */}
            <Navbar />
            <div className="mx-auto mt-[52px] p-2">
                <div className="flex items-start justify-between gap-2">
                    <aside className="relative h-[calc(100vh-68px)] w-full rounded-lg border-1 border-[#252932] bg-[#1C1F27] lg:w-[calc((100vw-24px)/2)] 1xl:w-[calc((100vw-32px)/3)]">
                        <NewsFeed
                            assets={staticAssets}
                            handles={{}}
                            staticNews={staticNews}
                            filteredNewsList={filteredNews}
                        />
                    </aside>
                    <div className="relative z-0 mr-auto hidden h-[calc(100vh-68px)] w-[calc((100vw-24px)/2)] lg:block 1xl:w-[calc((100vw-32px)/3)]">
                        {children}
                    </div>
                    <aside className="relative hidden h-[calc(100vh-68px)] w-[calc((100vw-32px)/3)] 1xl:block">
                        <RightSidebar
                            assets={staticAssets}
                            globalMetrics={staticGlobalMetrics}
                            mainMarkets={staticMainMarkets}
                            font={lato}
                        />
                    </aside>
                </div>
            </div>
        </>
    );
}
