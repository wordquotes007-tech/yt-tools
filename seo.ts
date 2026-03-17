export interface SEOData {
  title: string;
  description: string;
  keywords?: string;
  ogImage?: string;
  canonical?: string;
}

export const defaultSEO: SEOData = {
  title: 'YouTube Timestamp Generator - Free YouTube Chapters Tool',
  description: 'Generate professional YouTube timestamps and chapters instantly. Free tool to create formatted timestamps for your YouTube video descriptions. Improve video SEO and viewer engagement.',
  keywords: 'youtube timestamp generator, youtube chapters generator, youtube timestamps tool, youtube chapters tool, video timestamps, youtube seo',
  ogImage: 'https://bolt.new/static/og_default.png',
};

export const pageSEO: Record<string, SEOData> = {
  home: {
    title: 'YouTube Timestamp Generator - Free YouTube Chapters Tool',
    description: 'Generate professional YouTube timestamps and chapters instantly. Free tool to create formatted timestamps for your YouTube video descriptions. Improve video SEO and viewer engagement.',
    keywords: 'youtube timestamp generator, youtube chapters generator, youtube timestamps tool, youtube chapters, video timestamps',
  },
  blog: {
    title: 'YouTube Tips & Guides - Timestamp Generator Blog',
    description: 'Learn how to add timestamps to YouTube videos, optimize your video SEO, and grow your channel with our comprehensive guides and tutorials.',
    keywords: 'youtube tips, youtube timestamps guide, youtube seo, video optimization, youtube chapters tutorial',
  },
  about: {
    title: 'About YouTube Timestamp Generator - Our Mission',
    description: 'Learn more about our free YouTube timestamp generator tool and how we help content creators improve their videos with professional chapters.',
    keywords: 'about timestamp generator, youtube tools, content creator tools',
  },
  privacy: {
    title: 'Privacy Policy - YouTube Timestamp Generator',
    description: 'Read our privacy policy to understand how we protect your data when using the YouTube Timestamp Generator tool.',
    keywords: 'privacy policy, data protection, user privacy',
  },
  terms: {
    title: 'Terms of Service - YouTube Timestamp Generator',
    description: 'Review the terms of service for using the YouTube Timestamp Generator tool and our website.',
    keywords: 'terms of service, user agreement, terms and conditions',
  },
  contact: {
    title: 'Contact Us - YouTube Timestamp Generator',
    description: 'Get in touch with our team for questions, feedback, or support regarding the YouTube Timestamp Generator tool.',
    keywords: 'contact, support, feedback, help',
  },
};
