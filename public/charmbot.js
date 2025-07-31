// public/charmbot.js
window.charmbot = window.charmbot || {};
window.charmbot.domain = "https://ehr.charmtracker.com";
window.charmbot.theme = "bluetheme";
window.charmbot.description = "Welcome !";
window.charmbot.introduction = "I am your virtual appointment bot to assist you in booking appointment.";
window.charmbot.info = "Hello! To book an appointment, Click here.";

const d = document;
const s = d.createElement("script");
s.type = "text/javascript";
s.defer = true;
s.src = "https://ehr.charmtracker.com/charmbot.do?method=startBot&client_id=ad5573370f326a1adfab451f4d9ceca88dabd11bf8a9c52a246d78dc412256ddda337ce9f6d67fbd8924bd4bfe94cbfe2bdfa19c5df20a87debf17855dc5f624";
d.getElementsByTagName("head")[0].appendChild(s);