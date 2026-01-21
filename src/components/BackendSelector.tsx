import { useState, useEffect } from 'react';

interface BackendSelectorProps {
  onSelectBackend: (url: string) => void;
}

export const BackendSelector = ({ onSelectBackend }: BackendSelectorProps) => {
  const [selectedOption, setSelectedOption] = useState<'localhost' | 'custom'>('localhost');
  const [customUrl, setCustomUrl] = useState('');
  const [error, setError] = useState('');

  // Load the previous custom URL if it exists
  useEffect(() => {
    const storedUrl = localStorage.getItem('backendUrl');
    const lastCustomUrl = localStorage.getItem('lastCustomUrl');
    
    if (storedUrl && storedUrl !== 'http://localhost:7860/start') {
      setSelectedOption('custom');
      setCustomUrl(storedUrl.replace('/start', ''));
    } else if (lastCustomUrl) {
      setCustomUrl(lastCustomUrl);
    }
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    let backendUrl = '';
    
    if (selectedOption === 'localhost') {
      backendUrl = 'http://localhost:7860/start';
    } else {
      if (!customUrl.trim()) {
        setError('Please enter a backend URL');
        return;
      }
      
      // Validate URL format
      try {
        new URL(customUrl);
        // Ensure the URL ends with /start
        backendUrl = customUrl.endsWith('/start') ? customUrl : `${customUrl}/start`;
        // Save the custom URL without /start for future reference
        localStorage.setItem('lastCustomUrl', customUrl.replace('/start', ''));
      } catch {
        setError('Please enter a valid URL (e.g., https://your-backend.onrender.com)');
        return;
      }
    }
    
    // Save to localStorage for future sessions
    localStorage.setItem('backendUrl', backendUrl);
    onSelectBackend(backendUrl);
  };

  return (
    <div className="fixed inset-0 bg-black flex items-center justify-center z-50 animate-fadeIn">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-cyan-500 rounded-full mix-blend-screen filter blur-3xl opacity-20 animate-blob"></div>
        <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-emerald-500 rounded-full mix-blend-screen filter blur-3xl opacity-15 animate-blob animation-delay-2000"></div>
        <div className="absolute bottom-1/4 left-1/3 w-96 h-96 bg-teal-500 rounded-full mix-blend-screen filter blur-3xl opacity-15 animate-blob animation-delay-4000"></div>
      </div>

      <div className="relative bg-gray-950 border-2 border-gray-800 rounded-2xl p-8 max-w-md w-full mx-4 shadow-2xl animate-slideUp">
        {/* Gradient border effect */}
        <div className="absolute -inset-0.5 bg-linear-to-r from-cyan-500 via-emerald-500 to-teal-500 rounded-2xl opacity-30 blur-sm"></div>
        
        <div className="relative">
          {/* Icon and Header */}
          <div className="flex items-center justify-center mb-6">
            <div className="relative">
              <div className="absolute inset-0 bg-linear-to-r from-cyan-500 via-emerald-500 to-teal-500 rounded-full blur-xl opacity-60"></div>
              <div className="relative bg-linear-to-br from-cyan-600 via-emerald-600 to-teal-600 p-4 rounded-2xl shadow-lg">
                <svg 
                  className="w-8 h-8 text-white" 
                  fill="none" 
                  stroke="currentColor" 
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 12h14M12 5l7 7-7 7" />
                  <circle cx="12" cy="12" r="3" strokeWidth={2} />
                </svg>
              </div>
            </div>
          </div>

          <h2 className="text-3xl font-bold text-center bg-linear-to-r from-cyan-400 via-emerald-400 to-teal-400 bg-clip-text text-transparent mb-3">
            Connect to Backend
          </h2>
          <p className="text-gray-400 mb-8 text-center text-sm">
            Choose your backend server to start the voice bot experience
          </p>
          
          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Localhost Option */}
            <label className={`
              relative flex items-start gap-4 cursor-pointer p-5 rounded-xl border-2 
              transition-all duration-300 group overflow-hidden backdrop-blur-sm
              ${selectedOption === 'localhost' 
                ? 'border-cyan-500 bg-linear-to-br from-cyan-950 to-emerald-950 shadow-lg shadow-cyan-500/30' 
                : 'border-gray-700 hover:border-gray-600 bg-gray-900/80'
              }
            `}>
              {selectedOption === 'localhost' && (
                <div className="absolute inset-0 bg-linear-to-r from-cyan-500/20 via-emerald-500/20 to-teal-500/20"></div>
              )}
              <input
                type="radio"
                name="backend"
                value="localhost"
                checked={selectedOption === 'localhost'}
                onChange={() => {
                  setSelectedOption('localhost');
                  setError('');
                }}
                className="mt-1.5 w-5 h-5 text-cyan-500 focus:ring-2 focus:ring-cyan-500 bg-gray-800 border-gray-600"
              />
              <div className="flex-1 relative z-10">
                <div className="flex items-center gap-2 mb-2">
                  <svg className={`w-5 h-5 ${selectedOption === 'localhost' ? 'text-cyan-400' : 'text-gray-500'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z" />
                  </svg>
                  <div className={`font-semibold text-lg ${selectedOption === 'localhost' ? 'text-white' : 'text-gray-300'}`}>Local Development</div>
                </div>
                <div className={`text-sm font-mono px-3 py-1.5 rounded-lg inline-block mb-2 ${selectedOption === 'localhost' ? 'bg-cyan-950 text-cyan-300 border border-cyan-700' : 'bg-gray-800 text-gray-400'}`}>
                  localhost:7860
                </div>
                <div className={`text-xs ${selectedOption === 'localhost' ? 'text-gray-300' : 'text-gray-500'}`}>
                  Perfect for testing on your local machine
                </div>
              </div>
              {selectedOption === 'localhost' && (
                <div className="absolute top-4 right-4">
                  <div className="relative">
                    <div className="absolute inset-0 bg-cyan-500 rounded-full blur-md opacity-50"></div>
                    <svg className="relative w-6 h-6 text-cyan-400" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                  </div>
                </div>
              )}
            </label>

            {/* Custom URL Option */}
            <label className={`
              relative flex items-start gap-4 cursor-pointer p-5 rounded-xl border-2 
              transition-all duration-300 group overflow-hidden backdrop-blur-sm
              ${selectedOption === 'custom' 
                ? 'border-emerald-500 bg-linear-to-br from-emerald-950 to-teal-950 shadow-lg shadow-emerald-500/30' 
                : 'border-gray-700 hover:border-gray-600 bg-gray-900/80'
              }
            `}>
              {selectedOption === 'custom' && (
                <div className="absolute inset-0 bg-linear-to-r from-emerald-500/20 via-teal-500/20 to-cyan-500/20"></div>
              )}
              <input
                type="radio"
                name="backend"
                value="custom"
                checked={selectedOption === 'custom'}
                onChange={() => {
                  setSelectedOption('custom');
                  setError('');
                }}
                className="mt-1.5 w-5 h-5 text-emerald-500 focus:ring-2 focus:ring-emerald-500 bg-gray-800 border-gray-600"
              />
              <div className="flex-1 relative z-10">
                <div className="flex items-center gap-2 mb-2">
                  <svg className={`w-5 h-5 ${selectedOption === 'custom' ? 'text-emerald-400' : 'text-gray-500'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
                  </svg>
                  <div className={`font-semibold text-lg ${selectedOption === 'custom' ? 'text-white' : 'text-gray-300'}`}>Custom Backend</div>
                </div>
                <div className={`text-sm ${selectedOption === 'custom' ? 'text-gray-300' : 'text-gray-500'}`}>
                  Connect to your deployed backend server
                </div>
              </div>
              {selectedOption === 'custom' && (
                <div className="absolute top-4 right-4">
                  <div className="relative">
                    <div className="absolute inset-0 bg-emerald-500 rounded-full blur-md opacity-50"></div>
                    <svg className="relative w-6 h-6 text-emerald-400" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                  </div>
                </div>
              )}
            </label>

            {/* Custom URL Input with animation */}
            {selectedOption === 'custom' && (
              <div className="space-y-2 animate-slideDown">
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <svg className="w-5 h-5 text-emerald-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
                    </svg>
                  </div>
                  <input
                    type="text"
                    placeholder="https://your-backend.onrender.com"
                    value={customUrl}
                    onChange={(e) => {
                      setCustomUrl(e.target.value);
                      setError('');
                    }}
                    className="w-full pl-12 pr-4 py-3 bg-gray-950 border-2 border-emerald-700 rounded-xl text-white placeholder-gray-600 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-all duration-300"
                    autoFocus
                  />
                </div>
                <div className="flex items-start gap-2 text-xs text-gray-500 pl-1">
                  <svg className="w-4 h-4 mt-0.5 shrink-0 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <span>Example: https://my-backend.onrender.com</span>
                </div>
              </div>
            )}

            {/* Error Message with animation */}
            {error && (
              <div className="text-red-200 text-sm bg-red-950 border-2 border-red-800 p-4 rounded-xl flex items-start gap-3 animate-shake">
                <svg className="w-5 h-5 mt-0.5 shrink-0 text-red-400" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                </svg>
                <span>{error}</span>
              </div>
            )}

            {/* Submit Button with gradient */}
            <button
              type="submit"
              className="relative w-full bg-linear-to-r from-cyan-600 via-emerald-600 to-teal-600 hover:from-cyan-500 hover:via-emerald-500 hover:to-teal-500 text-white font-bold py-4 px-4 rounded-xl transition-all duration-300 transform hover:scale-[1.02] active:scale-[0.98] focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:ring-offset-2 focus:ring-offset-black shadow-lg shadow-emerald-900/50 hover:shadow-xl hover:shadow-emerald-800/50 overflow-hidden group"
            >
              <span className="relative z-10 flex items-center justify-center gap-2">
                <svg className="w-5 h-5 group-hover:scale-110 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
                Connect to Backend
                <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </span>
              <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-10 transition-opacity"></div>
            </button>
          </form>

          <div className="mt-6 pt-6 border-t border-gray-800">
            <div className="flex items-center justify-center gap-2 text-xs text-gray-600">
              <svg className="w-4 h-4 text-emerald-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
              </svg>
              <span>Your selection is saved securely in your browser</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
