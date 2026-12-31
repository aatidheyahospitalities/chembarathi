import { notFound } from 'next/navigation';

type ContentFulParams = {
  query: string;
  /**
   * Passed straight through to the GraphQL endpoint. Left open because queries
   * need different shapes: the page queries filter on `where`, while the blog
   * listing also pages with `limit` / `skip` / `order`.
   */
  variables?: Record<string, unknown>;
};

export async function contentfulFetch<T>(params: ContentFulParams): Promise<T> {
  const res = await fetch(
    `https://graphql.contentful.com/content/v1/spaces/${process.env.CONTENTFULL_SPACE_ID}/environments/master`,
    {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${process.env.CONTENTFULL_ACCESS_TOKEN}`,
      },
      body: JSON.stringify({
        query: params.query,
        variables: params.variables,
      }),
    }
  );

  if (!res.ok) {
    console.error('Contentful GraphQL Error:', await res.text());
    // No valid key, as on branch previews: there is no content to show.
    if (res.status === 401 || res.status === 403) notFound();
    // Anything else is a passing fault. Throwing keeps the saved copy of the
    // page on the live site, and stops a deploy instead of publishing a 404.
    throw new Error(`Contentful answered ${res.status}`);
  }

  const json = await res.json();
  return json.data as T;
}
