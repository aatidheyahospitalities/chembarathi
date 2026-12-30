import type { Metadata } from 'next';

import { getBlogPage } from './data';
import BlogList from './components/BlogList';
import BlogMasthead from './components/BlogMasthead';
import { BLOG_BASE_URL } from './utils';
import { buildMetadata } from '../lib/metadata';
import JsonLd from '../components/JsonLd';
import { PAGE_SEO } from '../lib/pageSeo';
import { breadcrumbNode, pageNode, RESORT_ID, resortNode } from '../lib/schema';

export const revalidate = 600;

/* Masthead copy is intentionally not CMS-driven: it changes rarely, and the
   listing has no page entry of its own (unlike /about or /policy) because the
   list is built by querying posts. Edit here to change it. The search title and
   description are in `lib/pageSeo.ts`. */
const MASTHEAD_TITLE = 'Stories From The Hills';
const MASTHEAD_INTRO =
  'Notes on slow mornings, monsoon light, and the people and produce of Wayanad — written from the estate, at the pace the place keeps.';

export const metadata: Metadata = buildMetadata(PAGE_SEO.blog);

export default async function BlogPage() {
  const { posts, total } = await getBlogPage(0);

  const blog = {
    '@type': 'Blog',
    '@id': `${BLOG_BASE_URL}#blog`,
    name: MASTHEAD_TITLE,
    description: MASTHEAD_INTRO,
    url: BLOG_BASE_URL,
    publisher: { '@id': RESORT_ID },
    blogPost: posts.map(post => ({
      '@type': 'BlogPosting',
      headline: post.title,
      datePublished: post.date,
      url: `${BLOG_BASE_URL}/${post.slug}`,
    })),
  };

  return (
    <main className="pt-20!">
      <JsonLd
        graph={[
          resortNode,
          pageNode({
            path: PAGE_SEO.blog.path,
            name: PAGE_SEO.blog.title,
            description: PAGE_SEO.blog.description,
            type: 'CollectionPage',
          }),
          blog,
          breadcrumbNode(PAGE_SEO.blog.path, 'Journal'),
        ]}
      />

      <div className="section-wrapper">
        <BlogMasthead title={MASTHEAD_TITLE} intro={MASTHEAD_INTRO} />
        <BlogList initialPosts={posts} total={total} />
      </div>
    </main>
  );
}
