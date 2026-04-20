import React, { useState } from 'react';
import axios from 'axios';
import { Copy, Check, Lock, Unlock, Hash, RefreshCw } from 'lucide-react';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000';

function App() {
  const [text, setText] = useState('');
  const [result, setResult] = useState('');
  const [algorithm, setAlgorithm] = useState('');
  const [key, setKey] = useState('');
  const [mode, setMode] = useState('encrypt');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [copied, setCopied] = useState(false);

  const algorithms = [
    { value: '', label: 'Select an algorithm', icon: null },
    { value: 'caesar', label: 'Caesar Cipher', icon: Lock },
    { value: 'vigenere', label: 'Vigenere Cipher', icon: Lock },
    { value: 'aes', label: 'AES Encryption', icon: Lock },
    { value: 'des', label: 'DES Encryption', icon: Lock },
    { value: 'base64', label: 'Base64 Encoding', icon: Lock },
    { value: 'sha256', label: 'SHA-256 Hash', icon: Hash },
  ];

  const requiresKey = ['vigenere', 'aes', 'des'].includes(algorithm);
  const isHashing = algorithm === 'sha256';

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setResult('');

    if (!text.trim()) {
      setError('Please enter text to process');
      return;
    }

    if (!algorithm) {
      setError('Please select an encryption algorithm');
      return;
    }

    if (isHashing && mode === 'decrypt') {
      setError('SHA-256 is a one-way hashing algorithm and cannot be decrypted');
      return;
    }

    setLoading(true);

    try {
      const endpoint = mode === 'encrypt' ? '/api/encrypt' : '/api/decrypt';
      const response = await axios.post(`${API_URL}${endpoint}`, {
        text,
        algorithm,
        key: key || undefined,
      });

      setResult(response.data.result);
    } catch (err) {
      setError(err.response?.data?.error || 'An error occurred');
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(result);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleClear = () => {
    setText('');
    setResult('');
    setAlgorithm('');
    setKey('');
    setError('');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-8 px-4">
      <div className="max-w-2xl mx-auto">
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
          {/* Header */}
          <div className="bg-gradient-to-r from-blue-600 to-indigo-600 px-6 py-8 text-center">
            <h1 className="text-3xl font-bold text-white mb-2">
              Text Encryption Tool
            </h1>
            <p className="text-blue-100">
              Secure your messages with multiple encryption algorithms
            </p>
          </div>

          {/* Main Content */}
          <div className="p-6">
            {/* Mode Toggle */}
            <div className="flex justify-center mb-6">
              <div className="inline-flex bg-gray-100 rounded-lg p-1">
                <button
                  onClick={() => setMode('encrypt')}
                  className={`flex items-center gap-2 px-4 py-2 rounded-md font-medium transition-all ${
                    mode === 'encrypt'
                      ? 'bg-blue-600 text-white shadow'
                      : 'text-gray-600 hover:text-gray-800'
                  }`}
                >
                  <Lock size={18} />
                  Encrypt
                </button>
                <button
                  onClick={() => setMode('decrypt')}
                  className={`flex items-center gap-2 px-4 py-2 rounded-md font-medium transition-all ${
                    mode === 'decrypt'
                      ? 'bg-blue-600 text-white shadow'
                      : 'text-gray-600 hover:text-gray-800'
                  }`}
                  disabled={isHashing}
                >
                  <Unlock size={18} />
                  Decrypt
                </button>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Algorithm Selection */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Encryption Algorithm *
                </label>
                <select
                  value={algorithm}
                  onChange={(e) => setAlgorithm(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition"
                >
                  {algorithms.map((algo) => (
                    <option key={algo.value} value={algo.value}>
                      {algo.label}
                    </option>
                  ))}
                </select>
              </div>

              {/* Key Input (for algorithms that need it) */}
              {requiresKey && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Encryption Key {mode === 'decrypt' && '*'}
                  </label>
                  <input
                    type="text"
                    value={key}
                    onChange={(e) => setKey(e.target.value)}
                    placeholder={
                      mode === 'encrypt'
                        ? 'Enter key (optional - default will be used)'
                        : 'Enter key used for encryption'
                    }
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition"
                  />
                  {mode === 'decrypt' && !key && (
                    <p className="text-amber-600 text-xs mt-1">
                      Key is required for decryption
                    </p>
                  )}
                </div>
              )}

              {/* Text Input */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  {mode === 'encrypt' ? 'Plain Text' : 'Cipher Text'} *
                </label>
                <textarea
                  value={text}
                  onChange={(e) => setText(e.target.value)}
                  placeholder={
                    mode === 'encrypt'
                      ? 'Enter text to encrypt...'
                      : 'Enter text to decrypt...'
                  }
                  rows={4}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition resize-none"
                />
              </div>

              {/* Error Message */}
              {error && (
                <div className="bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-lg text-sm">
                  {error}
                </div>
              )}

              {/* Action Buttons */}
              <div className="flex gap-3">
                <button
                  type="submit"
                  disabled={loading}
                  className="flex-1 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white font-semibold py-3 px-6 rounded-lg transition flex items-center justify-center gap-2"
                >
                  {loading ? (
                    <RefreshCw className="animate-spin" size={20} />
                  ) : mode === 'encrypt' ? (
                    <>
                      <Lock size={20} />
                      Encrypt
                    </>
                  ) : (
                    <>
                      <Unlock size={20} />
                      Decrypt
                    </>
                  )}
                </button>
                <button
                  type="button"
                  onClick={handleClear}
                  className="px-6 py-3 border border-gray-300 text-gray-700 font-semibold rounded-lg hover:bg-gray-50 transition"
                >
                  Clear
                </button>
              </div>
            </form>

            {/* Result Section */}
            {result && (
              <div className="mt-6">
                <div className="flex items-center justify-between mb-2">
                  <label className="block text-sm font-medium text-gray-700">
                    {mode === 'encrypt' ? 'Cipher Text' : 'Plain Text'}
                  </label>
                  <button
                    onClick={handleCopy}
                    className="flex items-center gap-1 text-sm text-blue-600 hover:text-blue-700 transition"
                  >
                    {copied ? (
                      <>
                        <Check size={16} />
                        Copied!
                      </>
                    ) : (
                      <>
                        <Copy size={16} />
                        Copy
                      </>
                    )}
                  </button>
                </div>
                <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
                  <p className="text-gray-800 break-all font-mono text-sm">
                    {result}
                  </p>
                </div>
              </div>
            )}

            {/* Algorithm Info */}
            {algorithm && (
              <div className="mt-6 bg-blue-50 border border-blue-100 rounded-lg p-4">
                <h3 className="font-semibold text-blue-800 mb-2">
                  About {algorithms.find((a) => a.value === algorithm)?.label}
                </h3>
                <p className="text-sm text-blue-700">
                  {algorithm === 'caesar' &&
                    'A simple substitution cipher where each letter is shifted by 3 positions in the alphabet.'}
                  {algorithm === 'vigenere' &&
                    'A polyalphabetic substitution cipher using a keyword to shift letters by varying amounts.'}
                  {algorithm === 'aes' &&
                    'Advanced Encryption Standard - a symmetric encryption algorithm widely used for secure data transmission.'}
                  {algorithm === 'des' &&
                    'Data Encryption Standard - an older symmetric-key algorithm using 56-bit keys.'}
                  {algorithm === 'base64' &&
                    'A binary-to-text encoding scheme representing binary data in ASCII string format.'}
                  {algorithm === 'sha256' &&
                    'Secure Hash Algorithm 256-bit - a cryptographic hash function producing a fixed-size output. One-way only!'}
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Footer */}
        <p className="text-center text-gray-500 text-sm mt-6">
          Built with React, Node.js, and CryptoJS
        </p>
      </div>
    </div>
  );
}

export default App;
