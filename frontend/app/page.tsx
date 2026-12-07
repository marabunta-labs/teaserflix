import TeaserflixFeed from "@/app/components/TeaserflixFeed";
import { HomeSplash } from "@/app/components/HomeSplash";
import { ImagePreconnect } from "@/app/components/ImagePreconnect";
import { HUB_URL, SITE_DESCRIPTION, SITE_NAME, SITE_URL } from "@/lib/seo";

const publisher = { "@type": "Organization", name: "Marabunta Labs", url: HUB_URL };

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      name: SITE_NAME,
      url: SITE_URL,
      inLanguage: ["es", "en"],
      publisher,
    },
    {
      "@type": "WebApplication",
      "@id": `${SITE_URL}/#webapp`,
      name: SITE_NAME,
      url: SITE_URL,
      description: SITE_DESCRIPTION,
      applicationCategory: "EntertainmentApplication",
      operatingSystem: "Web",
      inLanguage: ["es", "en"],
      isAccessibleForFree: true,
      offers: { "@type": "Offer", price: "0", priceCurrency: "EUR" },
      publisher,
      author: publisher,
    },
  ],
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <ImagePreconnect />
      <TeaserflixFeed splash={<HomeSplash />} />
    </>
  );
}
