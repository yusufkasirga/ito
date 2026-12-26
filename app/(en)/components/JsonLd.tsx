// Renders schema.org structured data. Build the objects with lib/seo/schema.ts.
// "<" is escaped so text taken from content can never close the script tag.
export default function JsonLd({ data }: { data: object | ReadonlyArray<object> }) {
  const items = Array.isArray(data) ? data : [data];
  return <>
    {items.map((item, index) => (
      <script key={index} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(item).replace(/</g, '\\u003c') }} />
    ))}
  </>;
}
