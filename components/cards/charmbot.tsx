import Script from "next/script";

export default function CharmBot() {
  return (
    <>
      <Script id="charmbot-config" strategy="afterInteractive">
        {`
          window.charmbot = window.charmbot || {};
          window.charmbot.domain = "https://ehr.charmtracker.com";
          window.charmbot.theme = "bluetheme";
          window.charmbot.description = "Welcome !";
          window.charmbot.introduction = "I am your virtual appointment bot to assist you in booking appointment.";
          window.charmbot.info = "Hello! To book an appointment, Click here.";
        `}
      </Script>
      <Script
        src="https://ehr.charmtracker.com/charmbot.do?method=startBot&client_id=ad5573370f326a1adfab451f4d9ceca83d77b90858206db7246d78dc412256ddb8e8d84ee70374b9"
        strategy="lazyOnload"
      />
    </>
  );
}

// Usage in your page or layout:
// import CharmBot from './components/CharmBot'
//
// export default function Layout({ children }) {
//   return (
//     <html>
//       <body>
//         {children}
//         <CharmBot />
//       </body>
//     </html>
//   )
// }
