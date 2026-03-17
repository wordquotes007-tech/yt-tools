import { Link } from 'react-router-dom';
import { Clock, ArrowRight } from 'lucide-react';
import SEO from '../components/SEO';
import AdPlacement from '../components/AdPlacement';
import { pageSEO } from '../utils/seo';

interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  date: string;
  readTime: string;
  slug: string;
}

const blogPosts: BlogPost[] = [
  {
    id: '1',
    title: 'How to Add Timestamps to YouTube Videos: Complete Guide 2024',
    excerpt: 'Learn the step-by-step process of adding professional timestamps to your YouTube videos to improve engagement and SEO.',
    date: 'March 15, 2024',
    readTime: '5 min read',
    slug: 'how-to-add-timestamps-youtube',
  },
  {
    id: '2',
    title: 'YouTube Chapters Best Practices: Boost Your Video SEO',
    excerpt: 'Discover the best practices for creating effective YouTube chapters that help your videos rank higher and engage viewers.',
    date: 'March 10, 2024',
    readTime: '7 min read',
    slug: 'youtube-chapters-best-practices',
  },
  {
    id: '3',
    title: 'YouTube SEO Tips: Optimizing Video Descriptions with Timestamps',
    excerpt: 'Master YouTube SEO with our comprehensive guide on optimizing video descriptions using timestamps and chapters.',
    date: 'March 5, 2024',
    readTime: '6 min read',
    slug: 'youtube-seo-tips-timestamps',
  },
  {
    id: '4',
    title: 'Why Video Timestamps Matter for Content Creators',
    excerpt: 'Understand the importance of video timestamps and how they can significantly improve viewer retention and engagement.',
    date: 'March 1, 2024',
    readTime: '4 min read',
    slug: 'why-timestamps-matter',
  },
];

export default function Blog() {
  return (
    <>
      <SEO data={pageSEO.blog} />

      <div className="container mx-auto px-4 py-8">
        <AdPlacement position="top" className="mb-8" />

        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold mb-4 text-gray-900 dark:text-white">
              YouTube Tips & Guides
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-400">
              Learn how to optimize your YouTube videos with timestamps, chapters, and SEO best practices
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="md:col-span-2">
              <div className="space-y-6">
                {blogPosts.map((post) => (
                  <article
                    key={post.id}
                    className="bg-white dark:bg-gray-900 rounded-xl shadow-lg p-6 border border-gray-200 dark:border-gray-800 hover:shadow-xl transition-shadow"
                  >
                    <div className="flex items-center gap-4 text-sm text-gray-500 dark:text-gray-400 mb-3">
                      <span>{post.date}</span>
                      <span>•</span>
                      <span className="flex items-center gap-1">
                        <Clock className="w-4 h-4" />
                        {post.readTime}
                      </span>
                    </div>
                    <h2 className="text-2xl font-bold mb-3 text-gray-900 dark:text-white">
                      {post.title}
                    </h2>
                    <p className="text-gray-600 dark:text-gray-400 mb-4">
                      {post.excerpt}
                    </p>
                    <Link
                      to={`/blog/${post.slug}`}
                      className="inline-flex items-center gap-2 text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 font-semibold"
                    >
                      Read More
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </article>
                ))}
              </div>

              <AdPlacement position="middle" className="my-8" />
            </div>

            <div className="md:col-span-1">
              <AdPlacement position="sidebar" className="sticky top-24" />
            </div>
          </div>

          <div className="mt-12 bg-blue-50 dark:bg-blue-900/20 rounded-xl p-8 border border-blue-200 dark:border-blue-800">
            <h2 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">
              Popular Topics
            </h2>
            <div className="flex flex-wrap gap-2">
              {['YouTube SEO', 'Video Timestamps', 'Chapters Guide', 'Content Creation', 'Video Optimization', 'Viewer Engagement'].map((topic) => (
                <span
                  key={topic}
                  className="px-4 py-2 bg-white dark:bg-gray-800 rounded-full text-sm text-gray-700 dark:text-gray-300 border border-gray-200 dark:border-gray-700"
                >
                  {topic}
                </span>
              ))}
            </div>
          </div>
        </div>

        <AdPlacement position="bottom" className="mt-8" />
      </div>
    </>
  );
}
