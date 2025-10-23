'use client';

import Link from 'next/link';

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-600 via-blue-600 to-cyan-500">
      {/* Navigation */}
      <nav className="bg-white/10 backdrop-blur-md border-b border-white/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <h1 className="text-2xl font-bold text-white">NetWeave Pro</h1>
            </div>
            <div className="flex space-x-4">
              <Link
                href="/login"
                className="text-white hover:text-gray-200 px-3 py-2 rounded-md text-sm font-medium"
              >
                Login
              </Link>
              <Link
                href="/register"
                className="bg-white text-purple-600 hover:bg-gray-100 px-4 py-2 rounded-md text-sm font-medium"
              >
                Sign Up
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center">
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6">
            Build Your Network,
            <br />
            <span className="text-cyan-300">Grow Your Income</span>
          </h1>
          <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
            Join thousands of entrepreneurs building successful businesses through our
            powerful MLM platform. Sell products, recruit affiliates, and earn unlimited
            commissions.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/register"
              className="bg-white text-purple-600 hover:bg-gray-100 px-8 py-4 rounded-lg text-lg font-semibold shadow-xl transform hover:scale-105 transition"
            >
              Start For Free
            </Link>
            <Link
              href="/products"
              className="bg-purple-700/50 backdrop-blur-sm text-white hover:bg-purple-700/70 px-8 py-4 rounded-lg text-lg font-semibold border-2 border-white/30"
            >
              View Products
            </Link>
          </div>
        </div>

        {/* Features */}
        <div className="mt-24 grid md:grid-cols-3 gap-8">
          <div className="bg-white/10 backdrop-blur-md rounded-xl p-8 border border-white/20">
            <div className="w-12 h-12 bg-cyan-400 rounded-lg flex items-center justify-center mb-4">
              <svg
                className="w-6 h-6 text-purple-900"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
                />
              </svg>
            </div>
            <h3 className="text-xl font-bold text-white mb-2">Multi-Level Network</h3>
            <p className="text-white/80">
              Build your downline and earn commissions up to 3 levels deep. Your network is
              your net worth.
            </p>
          </div>

          <div className="bg-white/10 backdrop-blur-md rounded-xl p-8 border border-white/20">
            <div className="w-12 h-12 bg-cyan-400 rounded-lg flex items-center justify-center mb-4">
              <svg
                className="w-6 h-6 text-purple-900"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"
                />
              </svg>
            </div>
            <h3 className="text-xl font-bold text-white mb-2">Premium Products</h3>
            <p className="text-white/80">
              Access digital and physical products with high commission rates. Start selling
              immediately.
            </p>
          </div>

          <div className="bg-white/10 backdrop-blur-md rounded-xl p-8 border border-white/20">
            <div className="w-12 h-12 bg-cyan-400 rounded-lg flex items-center justify-center mb-4">
              <svg
                className="w-6 h-6 text-purple-900"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
            </div>
            <h3 className="text-xl font-bold text-white mb-2">Real-Time Earnings</h3>
            <p className="text-white/80">
              Track your earnings, commissions, and team performance in real-time with our
              advanced dashboard.
            </p>
          </div>
        </div>

        {/* Stats */}
        <div className="mt-24 bg-white/10 backdrop-blur-md rounded-xl p-12 border border-white/20">
          <div className="grid md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold text-cyan-300 mb-2">10K+</div>
              <div className="text-white/80">Active Affiliates</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-cyan-300 mb-2">$2M+</div>
              <div className="text-white/80">Commissions Paid</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-cyan-300 mb-2">500+</div>
              <div className="text-white/80">Products</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-cyan-300 mb-2">25%</div>
              <div className="text-white/80">Avg Commission</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
