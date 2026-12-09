import type { Metadata } from "next";
import Script from "next/script";
import "./globals.css";

export const metadata: Metadata = {
  title: "Diego | Web Designer — Criação de Sites e Landing Pages",
  description:
    "Criação de sites profissionais e landing pages de alta conversão para empresas e autônomos. Design moderno, rápido, mobile-first e otimizado para o Google.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  const gtmId = process.env.NEXT_PUBLIC_GTM_ID?.trim();

  return (
    <html lang="pt-BR" className="scroll-smooth motion-reduce:scroll-auto">
      <head>
        {gtmId ? (
          <Script id="gtm-head" strategy="beforeInteractive">
            {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','${gtmId.replace(/'/g, "")}');`}
          </Script>
        ) : null}
      </head>
      <body className="bg-background font-sans text-foreground antialiased">
        {gtmId ? (
          <noscript>
            <iframe
              src={`https://www.googletagmanager.com/ns.html?id=${gtmId}`}
              height="0"
              width="0"
              style={{ display: "none", visibility: "hidden" }}
            />
          </noscript>
        ) : null}
        {children}
        <Script id="cta-analytics" strategy="afterInteractive">
          {`window.dataLayer=window.dataLayer||[];
document.addEventListener('click',function(event){
  var target=event.target;
  if(!(target instanceof Element)) return;
  var cta=target.closest('[data-cta]');
  if(!cta) return;
  window.dataLayer.push({
    event:'cta_click',
    cta_name:cta.getAttribute('data-cta')||'unknown',
    cta_href:cta.getAttribute('href')||''
  });
});`}
        </Script>
      </body>
    </html>
  );
}
