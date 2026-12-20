// Google Analytics. Runs only on the live site, so opening the files on a computer is never counted.
if (location.protocol === "https:") {
  window.dataLayer = window.dataLayer || [];
  window.gtag = function () { dataLayer.push(arguments); };
  gtag("js", new Date());
  gtag("config", "G-PCGPW3275N");
  const s = document.createElement("script");
  s.async = true;
  s.src = "https://www.googletagmanager.com/gtag/js?id=G-PCGPW3275N";
  document.head.append(s);
}
