"use client";
import { usePathname, useRouter } from "next/navigation";

const NotFoundPage: React.FC = () => {
  const pathname = usePathname();
  const router = useRouter();
  const getPageName = () => {
    const parts = pathname.split("/").filter(Boolean);
    const lastPart = parts[parts.length - 1];

    // Remove hyphens and capitalize words
    const formattedName = lastPart
      .replace(/-/g, " ")
      .replace(/\b\w/g, (c) => c.toUpperCase());

    return formattedName;
  };

  const goBack = () => {
    router.back();
  };
  return (
    <div
      className="flex flex-col itemc
         justify-center h-screen bg-gray-100"
    >
      <div className="text-center">
        <h1 className="text-4xl font-bold mb-4">
          {getPageName()} - Coming Soon!!
        </h1>
        <p className="text-gray-600">
          We&apos;re working on something awesome. Stay tuned!
        </p>
        <p className="text-red-500 mt-4">
          Page not found: <code>{pathname}</code>
        </p>
        <div className="mt-6 space-x-4">
          <button
            className="px-4 py-2 bg-primary-500 text-white rounded
                    "
            onClick={goBack}
          >
            Go Back
          </button>

          <button
            className="px-4 py-2 bg-green-500 text-white rounded
                    "
            onClick={() => router.push("/")}
          >
            Go Home
          </button>
        </div>
      </div>
    </div>
  );
};

export default NotFoundPage;
