/** Prints a schema.org graph. Empty entries are dropped. */
export default function JsonLd({
  graph,
}: Readonly<{ graph: (Record<string, unknown> | null)[] }>) {
  const json = JSON.stringify({
    '@context': 'https://schema.org',
    '@graph': graph.filter(Boolean),
  });

  return (
    <script
      type="application/ld+json"
      /* CMS text ends up in here, so `<` is escaped to keep it inside the tag. */
      dangerouslySetInnerHTML={{ __html: json.replace(/</g, '\\u003c') }}
    />
  );
}
