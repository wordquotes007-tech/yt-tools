import { Clock, Users, Target, Heart } from 'lucide-react';
import SEO from '../components/SEO';
import { pageSEO } from '../utils/seo';

export default function About() {
  return (
    <>
      <SEO data={pageSEO.about} />

      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold mb-4 text-gray-900 dark:text-white">
              About YouTube Timestamp Generator
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-400">
              Helping content creators improve their YouTube videos with professional timestamps
            </p>
          </div>

          <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-lg p-8 mb-8 border border-gray-200 dark:border-gray-800">
            <h2 className="text-3xl font-bold mb-6 text-gray-900 dark:text-white">
              Our Mission
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-400 mb-4">
              We created the YouTube Timestamp Generator to help content creators of all sizes improve their video accessibility
              and viewer engagement. Our free tool makes it easy to add professional timestamps to any YouTube video, helping
              viewers navigate content and improving video SEO.
            </p>
            <p className="text-lg text-gray-600 dark:text-gray-400">
              Whether you're a beginner YouTuber or an experienced content creator, our tool streamlines the process of creating
              formatted timestamps that enhance the viewing experience.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6 mb-8">
            <div className="bg-white dark:bg-gray-900 rounded-xl shadow-lg p-6 border border-gray-200 dark:border-gray-800">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-3 bg-blue-100 dark:bg-blue-900/30 rounded-lg">
                  <Target className="w-6 h-6 text-blue-600 dark:text-blue-400" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white">
                  Our Goal
                </h3>
              </div>
              <p className="text-gray-600 dark:text-gray-400">
                To provide the best free timestamp generation tool that helps creators improve video accessibility,
                engagement, and SEO performance.
              </p>
            </div>

            <div className="bg-white dark:bg-gray-900 rounded-xl shadow-lg p-6 border border-gray-200 dark:border-gray-800">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-3 bg-green-100 dark:bg-green-900/30 rounded-lg">
                  <Users className="w-6 h-6 text-green-600 dark:text-green-400" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white">
                  Who We Serve
                </h3>
              </div>
              <p className="text-gray-600 dark:text-gray-400">
                YouTubers, educators, businesses, and content creators who want to make their videos more
                accessible and engaging for viewers.
              </p>
            </div>

            <div className="bg-white dark:bg-gray-900 rounded-xl shadow-lg p-6 border border-gray-200 dark:border-gray-800">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-3 bg-purple-100 dark:bg-purple-900/30 rounded-lg">
                  <Clock className="w-6 h-6 text-purple-600 dark:text-purple-400" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white">
                  Always Free
                </h3>
              </div>
              <p className="text-gray-600 dark:text-gray-400">
                Our core timestamp generation features will always remain free. We believe every creator
                should have access to tools that improve their content.
              </p>
            </div>

            <div className="bg-white dark:bg-gray-900 rounded-xl shadow-lg p-6 border border-gray-200 dark:border-gray-800">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-3 bg-red-100 dark:bg-red-900/30 rounded-lg">
                  <Heart className="w-6 h-6 text-red-600 dark:text-red-400" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white">
                  Built with Care
                </h3>
              </div>
              <p className="text-gray-600 dark:text-gray-400">
                We're passionate about helping creators succeed. Every feature is designed with user
                experience and efficiency in mind.
              </p>
            </div>
          </div>

          <div className="bg-blue-50 dark:bg-blue-900/20 rounded-xl p-8 border border-blue-200 dark:border-blue-800">
            <h2 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">
              Why Timestamps Matter
            </h2>
            <p className="text-gray-700 dark:text-gray-300 mb-4">
              Video timestamps aren't just a nice-to-have feature—they're essential for modern content creation:
            </p>
            <ul className="space-y-2 text-gray-700 dark:text-gray-300">
              <li>• <strong>Improved Accessibility:</strong> Viewers can quickly find the content they need</li>
              <li>• <strong>Better SEO:</strong> YouTube's algorithm understands your content structure better</li>
              <li>• <strong>Higher Engagement:</strong> Viewers watch longer when they can navigate easily</li>
              <li>• <strong>Professional Appearance:</strong> Shows attention to detail and viewer consideration</li>
            </ul>
          </div>
        </div>
      </div>
    </>
  );
}
