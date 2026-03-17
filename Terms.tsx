import SEO from '../components/SEO';
import { pageSEO } from '../utils/seo';

export default function Terms() {
  return (
    <>
      <SEO data={pageSEO.terms} />

      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-bold mb-8 text-gray-900 dark:text-white">
            Terms of Service
          </h1>

          <div className="prose dark:prose-invert max-w-none">
            <div className="bg-white dark:bg-gray-900 rounded-xl shadow-lg p-8 mb-6 border border-gray-200 dark:border-gray-800">
              <p className="text-gray-600 dark:text-gray-400 mb-4">
                <strong>Last Updated:</strong> March 16, 2026
              </p>
              <p className="text-gray-600 dark:text-gray-400">
                By accessing and using YouTube Timestamp Generator, you agree to be bound by these Terms of Service.
                Please read them carefully.
              </p>
            </div>

            <div className="bg-white dark:bg-gray-900 rounded-xl shadow-lg p-8 mb-6 border border-gray-200 dark:border-gray-800">
              <h2 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">
                1. Acceptance of Terms
              </h2>
              <p className="text-gray-600 dark:text-gray-400">
                By using our website and services, you agree to comply with and be bound by these Terms of Service.
                If you do not agree with any part of these terms, you may not use our services.
              </p>
            </div>

            <div className="bg-white dark:bg-gray-900 rounded-xl shadow-lg p-8 mb-6 border border-gray-200 dark:border-gray-800">
              <h2 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">
                2. Use of Service
              </h2>
              <p className="text-gray-600 dark:text-gray-400 mb-4">
                You agree to use our timestamp generator tool for lawful purposes only. You may not:
              </p>
              <ul className="list-disc pl-6 text-gray-600 dark:text-gray-400 space-y-2">
                <li>Use the service to violate any laws or regulations</li>
                <li>Attempt to gain unauthorized access to our systems</li>
                <li>Interfere with or disrupt the service</li>
                <li>Use automated tools to scrape or abuse the service</li>
                <li>Misrepresent your identity or affiliation</li>
              </ul>
            </div>

            <div className="bg-white dark:bg-gray-900 rounded-xl shadow-lg p-8 mb-6 border border-gray-200 dark:border-gray-800">
              <h2 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">
                3. Service Availability
              </h2>
              <p className="text-gray-600 dark:text-gray-400">
                We strive to provide reliable service but do not guarantee uninterrupted access. We reserve the right
                to modify, suspend, or discontinue any aspect of the service at any time without notice.
              </p>
            </div>

            <div className="bg-white dark:bg-gray-900 rounded-xl shadow-lg p-8 mb-6 border border-gray-200 dark:border-gray-800">
              <h2 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">
                4. User-Generated Content
              </h2>
              <p className="text-gray-600 dark:text-gray-400">
                You retain all rights to the timestamps and content you generate using our tool. We do not claim
                ownership of your content. However, you grant us a limited license to process your content to
                provide the service.
              </p>
            </div>

            <div className="bg-white dark:bg-gray-900 rounded-xl shadow-lg p-8 mb-6 border border-gray-200 dark:border-gray-800">
              <h2 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">
                5. Intellectual Property
              </h2>
              <p className="text-gray-600 dark:text-gray-400">
                The YouTube Timestamp Generator website, including its design, features, and content, is protected
                by copyright and other intellectual property laws. You may not copy, modify, or distribute our
                content without permission.
              </p>
            </div>

            <div className="bg-white dark:bg-gray-900 rounded-xl shadow-lg p-8 mb-6 border border-gray-200 dark:border-gray-800">
              <h2 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">
                6. Disclaimer of Warranties
              </h2>
              <p className="text-gray-600 dark:text-gray-400">
                Our service is provided "as is" without warranties of any kind, either express or implied. We do
                not guarantee that the service will meet your requirements or be error-free. Use the service at
                your own risk.
              </p>
            </div>

            <div className="bg-white dark:bg-gray-900 rounded-xl shadow-lg p-8 mb-6 border border-gray-200 dark:border-gray-800">
              <h2 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">
                7. Limitation of Liability
              </h2>
              <p className="text-gray-600 dark:text-gray-400">
                We shall not be liable for any indirect, incidental, special, consequential, or punitive damages
                resulting from your use of or inability to use the service. Our total liability shall not exceed
                the amount you paid us (if any) in the past 12 months.
              </p>
            </div>

            <div className="bg-white dark:bg-gray-900 rounded-xl shadow-lg p-8 mb-6 border border-gray-200 dark:border-gray-800">
              <h2 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">
                8. Third-Party Links
              </h2>
              <p className="text-gray-600 dark:text-gray-400">
                Our service may contain links to third-party websites. We are not responsible for the content,
                privacy policies, or practices of these external sites.
              </p>
            </div>

            <div className="bg-white dark:bg-gray-900 rounded-xl shadow-lg p-8 mb-6 border border-gray-200 dark:border-gray-800">
              <h2 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">
                9. Changes to Terms
              </h2>
              <p className="text-gray-600 dark:text-gray-400">
                We reserve the right to modify these Terms of Service at any time. Changes will be effective
                immediately upon posting. Your continued use of the service constitutes acceptance of modified terms.
              </p>
            </div>

            <div className="bg-white dark:bg-gray-900 rounded-xl shadow-lg p-8 mb-6 border border-gray-200 dark:border-gray-800">
              <h2 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">
                10. Governing Law
              </h2>
              <p className="text-gray-600 dark:text-gray-400">
                These Terms of Service shall be governed by and construed in accordance with applicable laws.
                Any disputes shall be resolved in the appropriate courts.
              </p>
            </div>

            <div className="bg-blue-50 dark:bg-blue-900/20 rounded-xl p-8 border border-blue-200 dark:border-blue-800">
              <h2 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">
                Contact Us
              </h2>
              <p className="text-gray-700 dark:text-gray-300">
                If you have questions about these Terms of Service, please contact us through our{' '}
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
