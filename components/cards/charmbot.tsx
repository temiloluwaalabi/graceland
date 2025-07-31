// components/CharmBot.tsx
"use client";

import Script from "next/script";

export default function CharmBot() {
  return (
    <>
      <Script id="charbot-init" strategy="afterInteractive">
        {`
          window.charmbot = window.charmbot || {};
          window.charmbot.domain = "https://ehr.charmtracker.com";
          window.charmbot.theme = "bluetheme";
          window.charmbot.description = "Welcome!";
          window.charmbot.introduction = "I am your virtual appointment bot to assist you in booking appointment.";
          window.charmbot.info = "Hello! To book an appointment, Click here.";
          var d = document;
          var s = d.createElement("script");
          s.type = "text/javascript";
          s.defer = true;
          s.src = "https://ehr.charmtracker.com/charmbot.do?method=startBot&client_id=ad5573370f326a1adfab451f4d9ceca83d77b90858206db7246d78dc412256ddb8e8d84ee70374b9";
          d.getElementsByTagName("head")[0].appendChild(s);
        `}
      </Script>
    </>
  );
}
