'use client'

import { useState } from 'react'
import { Upload, FileText, Loader2, CheckCircle2, AlertCircle, TrendingUp, TrendingDown } from 'lucide-react'

interface ScanResult {
  score: number
  strengths: string[]
  improvements: string[]
}

export default function ScannerPage() {
  const [file, setFile] = useState<File | null>(null)
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState<ScanResult | null>(null)
  const [error, setError] = useState<string | null>(null)

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0])
      setResult(null)
      setError(null)
    }
  }

  const handleUpload = async () => {
    if (!file) {
      setError('Please select a PDF file')
      return
    }

    if (file.type !== 'application/pdf') {
      setError('Please upload a PDF file')
      return
    }

    setLoading(true)
    setError(null)
    setResult(null)

    try {
      const formData = new FormData()
      formData.append('file', file)

      const response = await fetch('/api/scan-resume', {
        method: 'POST',
        body: formData,
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || 'Failed to scan resume')
      }

      setResult({
        score: data.score,
        strengths: data.strengths,
        improvements: data.improvements,
      })
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred')
    } finally {
      setLoading(false)
    }
  }

  const getScoreColor = (score: number) => {
    if (score >= 80) return 'text-green-400'
    if (score >= 60) return 'text-yellow-400'
    return 'text-red-400'
  }

  const getScoreBgColor = (score: number) => {
    if (score >= 80) return 'bg-green-500/20 border-green-500/50'
    if (score >= 60) return 'bg-yellow-500/20 border-yellow-500/50'
    return 'bg-red-500/20 border-red-500/50'
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-900 to-gray-800 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl sm:text-5xl font-bold mb-4 bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
            Resume Scanner
          </h1>
          <p className="text-gray-400 text-lg">
            Upload your resume to get an AI-powered analysis and improvement suggestions
          </p>
        </div>

        {/* Upload Section */}
        <div className="bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-xl p-8 mb-8">
          <div className="space-y-6">
            {/* File Input */}
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Select PDF Resume
              </label>
              <div className="flex items-center gap-4">
                <label className="flex-1 cursor-pointer">
                  <input
                    type="file"
                    accept=".pdf,application/pdf"
                    onChange={handleFileChange}
                    className="hidden"
                    disabled={loading}
                  />
                  <div className="flex items-center gap-3 px-4 py-3 bg-gray-700/50 border border-gray-600 rounded-lg hover:bg-gray-700 transition-colors">
                    <FileText className="w-5 h-5 text-gray-400" />
                    <span className="text-gray-300">
                      {file ? file.name : 'Choose PDF file'}
                    </span>
                  </div>
                </label>
                <button
                  onClick={handleUpload}
                  disabled={!file || loading}
                  className="px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 disabled:from-gray-600 disabled:to-gray-600 disabled:cursor-not-allowed text-white font-semibold rounded-lg transition-all duration-300 flex items-center gap-2"
                >
                  {loading ? (
                    <>
                      <Loader2 className="w-5 h-5 animate-spin" />
                      Scanning...
                    </>
                  ) : (
                    <>
                      <Upload className="w-5 h-5" />
                      Upload & Scan
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Error Message */}
        {error && (
          <div className="bg-red-500/20 border border-red-500/50 rounded-xl p-6 mb-8">
            <div className="flex items-start gap-3">
              <AlertCircle className="w-6 h-6 text-red-400 flex-shrink-0 mt-0.5" />
              <div>
                <h3 className="text-red-400 font-semibold mb-1">Error</h3>
                <p className="text-red-300">{error}</p>
              </div>
            </div>
          </div>
        )}

        {/* Results Section */}
        {result && (
          <div className="space-y-6">
            {/* Score Card */}
            <div
              className={`${getScoreBgColor(
                result.score
              )} border rounded-xl p-8 text-center`}
            >
              <div className="flex items-center justify-center gap-3 mb-4">
                <CheckCircle2 className="w-8 h-8 text-green-400" />
                <h2 className="text-2xl font-bold text-white">Analysis Complete</h2>
              </div>
              <div className="mb-2">
                <span className="text-gray-400 text-lg">Your Score</span>
              </div>
              <div
                className={`text-6xl font-bold ${getScoreColor(result.score)} mb-2`}
              >
                {result.score}
                <span className="text-4xl text-gray-400">/100</span>
              </div>
              <p className="text-gray-400">
                {result.score >= 80
                  ? 'Excellent resume! Keep up the great work.'
                  : result.score >= 60
                  ? 'Good resume with room for improvement.'
                  : 'Your resume needs significant improvements.'}
              </p>
            </div>

            {/* Strengths Card */}
            <div className="bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-xl p-8">
              <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
                <TrendingUp className="w-6 h-6 text-green-400" />
                Strengths
              </h3>
              <ul className="space-y-4">
                {result.strengths.map((point, index) => (
                  <li
                    key={index}
                    className="flex items-start gap-3 text-gray-300"
                  >
                    <span className="flex-shrink-0 w-6 h-6 rounded-full bg-green-600/20 border border-green-500/50 flex items-center justify-center text-green-400 font-semibold text-sm mt-0.5">
                      {index + 1}
                    </span>
                    <span className="flex-1 leading-relaxed">{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Improvements Card */}
            <div className="bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-xl p-8">
              <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
                <TrendingDown className="w-6 h-6 text-yellow-400" />
                Areas for Improvement
              </h3>
              <ul className="space-y-4">
                {result.improvements.map((point, index) => (
                  <li
                    key={index}
                    className="flex items-start gap-3 text-gray-300"
                  >
                    <span className="flex-shrink-0 w-6 h-6 rounded-full bg-yellow-600/20 border border-yellow-500/50 flex items-center justify-center text-yellow-400 font-semibold text-sm mt-0.5">
                      {index + 1}
                    </span>
                    <span className="flex-1 leading-relaxed">{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

