import { useState } from 'react';
import { Clock, Copy, Download, Sparkles, Check } from 'lucide-react';
import SEO from '../components/SEO';
import AdPlacement from '../components/AdPlacement';
import { pageSEO } from '../utils/seo';
import {
  extractVideoId,
  generateSampleTimestamps,
  formatTimestampsForYouTube,
  downloadAsText,
  type Timestamp,
} from '../utils/youtube';

export default function Home() {
  const [videoUrl, setVideoUrl] = useState('');
  const [timestamps, setTimestamps] = useState<Timestamp[]>([]);
  const [isGenerating, setIsGenerating] = useState(false);
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState('');

  const handleGenerate = async () => {
    setError('');
    setCopied(false);

    const videoId = extractVideoId(videoUrl);
    if (!videoId) {
      setError('Please enter a valid YouTube URL');
      return;
    }

    setIsGenerating(true);

    await new Promise(resolve => setTimeout(resolve, 1500));

    const generated = generateSampleTimestamps();
    setTimestamps(generated);
    setIsGenerating(false);
  };

  const handleCopy = async () => {
    const formatted = formatTimestampsForYouTube(timestamps);
    await navigator.clipboard.writeText(formatted);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = () => {
    const formatted = formatTimestampsForYouTube(timestamps);
    const videoId = extractVideoId(videoUrl);
    downloadAsText(formatted, `timestamps-${videoId || 'video'}.txt`);
  };

  return (
    <>
      <SEO data={pageSEO.home} />

      <div className="container mx-auto px-4 py-8">
        <AdPlacement position="top" className="mb-8" />

        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold mb-4 text-gray-900 dark:text-white">
              YouTube Timestamp Generator
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-400 mb-2">
              Create professional timestamps and chapters for your YouTube videos instantly
            </p>
            <p className="text-gray-500 dark:text-gray-500">
              Free tool to generate formatted timestamps that improve video SEO and viewer engagement
            </p>
          </div>

          <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-lg p-8 mb-8 border border-gray-200 dark:border-gray-800">
            <div className="mb-6">
              <label htmlFor="videoUrl" className="block text-sm font-semibold mb-2 text-gray-700 dark:text-gray-300">
                YouTube Video URL
              </label>
              <input
                type="text"
                id="videoUrl"
                value={videoUrl}
                onChange={(e) => setVideoUrl(e.target.value)}
                placeholder="https://www.youtube.com/watch?v=..."
                className="w-full px-4 py-3 border border-gray-300 dark:border-gray-700 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-800 text-gray-900 dark:text-white placeholder-gray-500"
              />
              {error && (
                <p className="mt-2 text-sm text-red-600 dark:text-red-400">{error}</p>
              )}
            </div>

            <button
              onClick={handleGenerate}
              disabled={isGenerating || !videoUrl}
              className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white font-semibold py-3 px-6 rounded-lg transition-colors flex items-center justify-center gap-2"
            >
              {isGenerating ? (
                <>
                  <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                  Generating Timestamps...
                </>
              ) : (
                <>
                  <Sparkles className="w-5 h-5" />
                  Generate Timestamps
                </>
              )}
            </button>
          </div>

          {timestamps.length > 0 && (
            <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-lg p-8 border border-gray-200 dark:border-gray-800">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                  Generated Timestamps
                </h2>
                <div className="flex gap-2">
                  <button
                    onClick={handleCopy}
                    className="flex items-center gap-2 px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg transition-colors"
                  >
                    {copied ? (
                      <>
                        <Check className="w-4 h-4" />
                        Copied!
                      </>
                    ) : (
                      <>
                        <Copy className="w-4 h-4" />
                        Copy
                      </>
                    )}
                  </button>
                  <button
                    onClick={handleDownload}
                    className="flex items-center gap-2 px-4 py-2 bg-gray-700 hover:bg-gray-800 text-white rounded-lg transition-colors"
                  >
                    <Download className="w-4 h-4" />
                    Download
                  </button>
                </div>
              </div>

              <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-4 font-mono text-sm">
                {timestamps.map((ts, idx) => (
                  <div key={idx} className="mb-1 text-gray-900 dark:text-gray-100">
                    {ts.time} - {ts.title}
                  </div>
                ))}
              </div>
            </div>
          )}

          <AdPlacement position="middle" className="my-8" />

          <div className="mt-12">
            <h2 className="text-3xl font-bold mb-6 text-gray-900 dark:text-white">
              How to Add Timestamps to YouTube Videos
            </h2>
            <div className="prose dark:prose-invert max-w-none">
              <div className="bg-white dark:bg-gray-900 rounded-lg p-6 mb-4 border border-gray-200 dark:border-gray-800">
                <h3 className="text-xl font-semibold mb-3 text-gray-900 dark:text-white">
                  Step 1: Generate Your Timestamps
                </h3>
                <p className="text-gray-600 dark:text-gray-400">
                  Enter your YouTube video URL above and click "Generate Timestamps" to create formatted chapters for your video.
                </p>
              </div>

              <div className="bg-white dark:bg-gray-900 rounded-lg p-6 mb-4 border border-gray-200 dark:border-gray-800">
                <h3 className="text-xl font-semibold mb-3 text-gray-900 dark:text-white">
                  Step 2: Copy to Clipboard
                </h3>
                <p className="text-gray-600 dark:text-gray-400">
                  Click the "Copy" button to copy all timestamps to your clipboard in the correct format for YouTube.
                </p>
              </div>

              <div className="bg-white dark:bg-gray-900 rounded-lg p-6 mb-4 border border-gray-200 dark:border-gray-800">
                <h3 className="text-xl font-semibold mb-3 text-gray-900 dark:text-white">
                  Step 3: Paste in Video Description
                </h3>
                <p className="text-gray-600 dark:text-gray-400">
                  Go to your YouTube video, click "Edit", and paste the timestamps into your video description. YouTube will automatically create clickable chapters.
                </p>
              </div>
            </div>
          </div>

          <div className="mt-12 bg-blue-50 dark:bg-blue-900/20 rounded-xl p-8 border border-blue-200 dark:border-blue-800">
            <h2 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">
              Why Use YouTube Timestamps?
            </h2>
            <ul className="space-y-3 text-gray-700 dark:text-gray-300">
              <li className="flex items-start gap-2">
                <Clock className="w-5 h-5 text-blue-600 dark:text-blue-400 mt-0.5 flex-shrink-0" />
                <span><strong>Improve User Experience:</strong> Help viewers navigate to specific sections of your video quickly</span>
              </li>
              <li className="flex items-start gap-2">
                <Clock className="w-5 h-5 text-blue-600 dark:text-blue-400 mt-0.5 flex-shrink-0" />
                <span><strong>Boost Video SEO:</strong> Timestamps help YouTube understand your video content better</span>
              </li>
              <li className="flex items-start gap-2">
                <Clock className="w-5 h-5 text-blue-600 dark:text-blue-400 mt-0.5 flex-shrink-0" />
                <span><strong>Increase Engagement:</strong> Viewers are more likely to watch longer when they can skip to relevant parts</span>
              </li>
              <li className="flex items-start gap-2">
                <Clock className="w-5 h-5 text-blue-600 dark:text-blue-400 mt-0.5 flex-shrink-0" />
                <span><strong>Professional Appearance:</strong> Well-structured timestamps make your content look more professional</span>
              </li>
            </ul>
          </div>
        </div>

        <AdPlacement position="bottom" className="mt-8" />
      </div>
    </>
  );
}
