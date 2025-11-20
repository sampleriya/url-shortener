import { useState } from 'react';
import { Copy, Check } from 'lucide-react';
import axios from 'axios';

const API_URL = 'http://localhost:5000';

function App() {
  const [url, setUrl] = useState('');
  const [shortUrl, setShortUrl] = useState('');
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);

  const shortenUrl = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await axios.post(`${API_URL}/api/shorten`, { url });
      setShortUrl(`${API_URL}/${res.data.short_code}`);
    } catch (error) {
      console.error('Error shortening URL:', error);
      alert('Failed to shorten URL');
    }
    setLoading(false);
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(shortUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className=" bg-gray-100 pt-[10vh] px-4">
      <div className="w-[60%] mx-auto">
        {/* White Card Container */}
        <div className="bg-white rounded-2xl shadow-lg p-16">
          {/* Header */}
          <h1 className="text-5xl font-bold text-gray-900 text-center mb-12">
            URL Shortener
          </h1>

          {/* Input Form */}
          <form onSubmit={shortenUrl} className="m-10">
            {/* URL Input */}
            <div>
              <input
                type="url"
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                placeholder="https://www.google.com/"
                required
                className="w-full h-20 px-6 py-6 text-lg border border-gray-300 rounded-lg "
              />
            </div>

            {/* Shorten Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full py-5 bg-blue-600 hover:bg-blue-700 text-white text-xl font-semibold rounded-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? 'Shortening...' : 'Shorten URL'}
            </button>
          </form>

          {/* Shortened URL Result */}
          {shortUrl && (
            <div className="mt-10 animate-fadeIn">
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <span className="text-gray-700 font-medium text-lg">Shortened URL:</span>
                  <a
                    href={shortUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-600 hover:text-blue-700 font-medium hover:underline text-lg"
                  >
                    {shortUrl}
                  </a>
                </div>
                <button
                  onClick={copyToClipboard}
                  className="p-3 hover:bg-gray-100 rounded-lg transition-all flex-shrink-0"
                  title="Copy to clipboard"
                >
                  {copied ? (
                    <Check className="w-6 h-6 text-green-600" />
                  ) : (
                    <Copy className="w-6 h-6 text-blue-600" />
                  )}
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      <style jsx>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(-10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fadeIn {
          animation: fadeIn 0.3s ease-out forwards;
        }
      `}</style>
    </div>
  );
}

export default App;