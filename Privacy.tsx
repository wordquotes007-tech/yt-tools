import SEO from '../components/SEO';
import { pageSEO } from '../utils/seo';

export default function Privacy() {
  return (
    <>
      <SEO data={pageSEO.privacy} />

      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-bold mb-8 text-gray-900 dark:text-white">
            Privacy Policy
          </h1>

          <div className="prose dark:prose-invert max-w-none">
            <div className="bg-white dark:bg-gray-900 rounded-xl shadow-lg p-8 mb-6 border border-gray-200 dark:border-gray-800">
              <p className="text-gray-600 dark:text-gray-400 mb-4">
                <strong>Last Updated:</strong> March 16, 2026
              </p>
              <p className="text-gray-600 dark:text-gray-400">
                This Privacy Policy describes how YouTube Timestamp Generator collects, uses, and protects your information
                when you use our website and services.
              </p>
            </div>

            <div className="bg-white dark:bg-gray-900 rounded-xl shadow-lg p-8 mb-6 border border-gray-200 dark:border-gray-800">
              <h2 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">
                Information We Collect
              </h2>
              <p className="text-gray-600 dark:text-gray-400 mb-4">
                We collect minimal information necessary to provide our services:
              </p>
              <ul className="list-disc pl-6 text-gray-600 dark:text-gray-400 space-y-2">
                <li>YouTube video URLs you enter into the tool (processed locally in your browser)</li>
                <li>Basic analytics data (page views, browser type, device type)</li>
                <li>Cookies for user preferences (theme selection, settings)</li>
              </ul>
            </div>

            <div className="bg-white dark:bg-gray-900 rounded-xl shadow-lg p-8 mb-6 border border-gray-200 dark:border-gray-800">
              <h2 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">
                How We Use Your Information
              </h2>
              <p className="text-gray-600 dark:text-gray-400 mb-4">
                We use collected information for:
              </p>
              <ul className="list-disc pl-6 text-gray-600 dark:text-gray-400 space-y-2">
                <li>Providing and improving our timestamp generation service</li>
                <li>Understanding how users interact with our tool</li>
                <li>Maintaining and optimizing website performance</li>
                <li>Remembering user preferences and settings</li>
              </ul>
            </div>

            <div className="bg-white dark:bg-gray-900 rounded-xl shadow-lg p-8 mb-6 border border-gray-200 dark:border-gray-800">
              <h2 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">
                Data Storage and Security
              </h2>
              <p className="text-gray-600 dark:text-gray-400">
                Video URLs and timestamps are processed locally in your browser and are not stored on our servers.
                User preferences are stored in browser local storage. We implement industry-standard security measures
                to protect any data we do collect.
              </p>
            </div>

            <div className="bg-white dark:bg-gray-900 rounded-xl shadow-lg p-8 mb-6 border border-gray-200 dark:border-gray-800">
              <h2 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">
                Third-Party Services
              </h2>
              <p className="text-gray-600 dark:text-gray-400 mb-4">
                Our website may use third-party services including:
              </p>
              <ul className="list-disc pl-6 text-gray-600 dark:text-gray-400 space-y-2">
                <li>Analytics providers to understand website usage</li>
                <li>Advertising networks to display relevant ads</li>
                <li>CDN providers for fast content delivery</li>
              </ul>
              <p className="text-gray-600 dark:text-gray-400 mt-4">
                These services have their own privacy policies and data handling practices.
              </p>
            </div>

            <div className="bg-white dark:bg-gray-900 rounded-xl shadow-lg p-8 mb-6 border border-gray-200 dark:border-gray-800">
              <h2 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">
                Your Rights
              </h2>
              <p className="text-gray-600 dark:text-gray-400 mb-4">
                You have the right to:
              </p>
              <ul className="list-disc pl-6 text-gray-600 dark:text-gray-400 space-y-2">
                <li>Access information we have about you</li>
                <li>Request deletion of your data</li>
                <li>Opt-out of analytics tracking</li>
                <li>Disable cookies in your browser settings</li>
              </ul>
            </div>

            <div className="bg-white dark:bg-gray-900 rounded-xl shadow-lg p-8 mb-6 border border-gray-200 dark:border-gray-800">
              <h2 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">
                Changes to This Policy
              </h2>
              <p className="text-gray-600 dark:text-gray-400">
                We may update this Privacy Policy from time to time. We will notify users of any material changes
                by updating the "Last Updated" date at the top of this policy.
              </p>
            </div>

            <div className="bg-blue-50 dark:bg-blue-900/20 rounded-xl p-8 border border-blue-200 dark:border-blue-800">
              <h2 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">
                Contact Us
              </h2>
              <p className="text-gray-700 dark:text-gray-300">
                If you have questions about this Privacy Policy, please contact us through our{' '}
                <a href="/contact" className="text-blue-600 dark:text-blue-400 hover:underline">
                  Contact page
                </a>
                .
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
