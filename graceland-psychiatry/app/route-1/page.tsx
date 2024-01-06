import { fetchNews } from "@/services/news";
import type { Metadata } from "next";
import { Dashboard } from "@app/dashboard/Dashboard";
import { News } from "@/types/api";
import { isEmpty } from "lodash";

// https://blockbeat.slack.com/archives/C044P72JXBR/p1681939782455889
export const dynamic = "force-dynamic"; // Opt-out of static rendering for dynamic

export const metadata: Metadata = {
    twitter: {
        card: "summary_large_image",
    },
    metadataBase:
        process.env.VERCEL_ENV === "production" || process.env.NEXT_PUBLIC_VERCEL_ENV === "production"
            ? new URL("https://app.blockbeat.io")
            : new URL("https://dev.blockbeat.io"),
    openGraph: {
        title: "BlockBeat Dashboard",
        description: "BlockBeat Dashboard",
        url:
            process.env.VERCEL_ENV === "production" || process.env.NEXT_PUBLIC_VERCEL_ENV === "production"
                ? "https://app.blockbeat.io"
                : "https://dev.blockbeat.io",
        siteName: "BlockBeat App",
        images: [
            {
                url:
                    process.env.VERCEL_ENV === "production" ||
                    process.env.NEXT_PUBLIC_VERCEL_ENV === "production"
                        ? `https://app.blockbeat.io/api/og?title=BlockBeat%20Dashboard`
                        : `https://dev.blockbeat.io/api/og?title=BlockBeat%20Dashboard`,
            },
        ],
        locale: "en-US",
        type: "website",
    },
};

export default async function DashboardPage() {
    const data = await fetchNews();

    // defensive code
    const allNewsWithContent = data.filter((news: News) => !isEmpty(news.content));
    const viralNews = allNewsWithContent.sort((a, b) => b.ai?.virality - a.ai?.virality);

    return <Dashboard viralNews={viralNews} />;
}
