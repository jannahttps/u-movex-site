export const companyId = "https://umovex.com/#movingcompany";

export function JsonLd({ id, data }: { id: string; data: object }) {
  return <script id={id} type="application/ld+json"
    dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}

export function OrlandoService({ path, name }: { path: string; name: string }) {
  const url = new URL(path, "https://umovex.com").href;
  return <JsonLd id="schema-service" data={{
    "@context": "https://schema.org", "@type": "Service", "@id": url + "#service",
    name, url, areaServed: { "@type": "City", name: "Orlando, FL" },
    provider: { "@id": companyId },
  }} />;
}

export function BreadcrumbData({ path, name }: { path: string; name: string }) {
  return <JsonLd id="schema-breadcrumb" data={{
    "@context": "https://schema.org", "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://umovex.com/" },
      { "@type": "ListItem", position: 2, name, item: new URL(path, "https://umovex.com").href },
    ],
  }} />;
}
