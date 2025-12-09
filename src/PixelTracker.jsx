import { useEffect } from "react";
import { useLocation } from "react-router-dom";

const PixelTracker = () => {
  const location = useLocation();

  useEffect(() => {
    // Injeta o Pixel UTMify no <head> (se ainda não estiver lá)
    if (!document.querySelector("#utmify-pixel")) {
      window.pixelId = "691a5e3a5942b5f58d9b5d5f";
      const pixelScript = document.createElement("script");
      pixelScript.id = "utmify-pixel";
      pixelScript.async = true;
      pixelScript.defer = true;
      pixelScript.src = "https://cdn.utmify.com.br/scripts/pixel/pixel.js";
      document.head.appendChild(pixelScript);
    }

    // Injeta o script de UTMs no <body> (footer)
    if (!document.querySelector("#utmify-utms")) {
      const utmScript = document.createElement("script");
      utmScript.id = "utmify-utms";
      utmScript.src = "https://cdn.utmify.com.br/scripts/utms/latest.js";
      utmScript.setAttribute("data-utmify-prevent-xcod-sck", "");
      utmScript.setAttribute("data-utmify-prevent-subids", "");
      utmScript.async = true;
      utmScript.defer = true;
      document.body.appendChild(utmScript);
    }

    // Dispara PageView em cada troca de rota
    if (window.fbq) {
      window.fbq("track", "PageView");
    }
  }, [location.pathname]);

  return null;
};

export default PixelTracker;
