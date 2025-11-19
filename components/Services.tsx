export default function Services() {
  return (
    <section className="relative py-20 md:py-32 overflow-hidden bg-gradient-to-br from-purple-50 via-pink-50 to-orange-50">
  {/* Animated background elements */}
  <div className="absolute inset-0 opacity-30">
    <div className="absolute top-20 left-10 w-72 h-72 bg-purple-300 rounded-full mix-blend-multiply filter blur-xl animate-blob"></div>
    <div className="absolute top-40 right-10 w-72 h-72 bg-pink-300 rounded-full mix-blend-multiply filter blur-xl animate-blob animation-delay-2000"></div>
    <div className="absolute bottom-20 left-1/2 w-72 h-72 bg-orange-300 rounded-full mix-blend-multiply filter blur-xl animate-blob animation-delay-4000"></div>
  </div>

  <div className="container mx-auto px-4 relative z-10">
    {/* Section Header */}
    <div className="text-center mb-16 md:mb-24">
      <div className="inline-block">
        <span className="inline-block px-6 py-2 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-full text-sm font-bold mb-4 transform -rotate-1 shadow-lg">
          ⚡ SUPERPOWERS FOR HOMEWORK
        </span>
      </div>
      <h2 className="text-4xl md:text-6xl font-black text-gray-900 mb-6 leading-tight">
        Level Up Your
        <span className="block bg-gradient-to-r from-purple-600 via-pink-600 to-orange-600 bg-clip-text text-transparent">
          Learning Game
        </span>
      </h2>
      <p className="text-xl text-gray-600 max-w-2xl mx-auto">
        Four game-changing features that transform boring homework into epic quests
      </p>
    </div>

    {/* Services Grid - Asymmetric Layout */}
    <div className="grid md:grid-cols-2 gap-6 md:gap-8 max-w-7xl mx-auto">
      
      {/* Service 1 - Large Featured */}
      <div className="md:col-span-2 group relative">
        <div className="bg-white rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-500 overflow-hidden border-4 border-purple-200 hover:border-purple-400 transform hover:-translate-y-2">
          <div className="grid md:grid-cols-2 gap-0">
            <div className="relative h-64 md:h-full bg-gradient-to-br from-purple-600 to-pink-600 p-8 flex items-center justify-center overflow-hidden">
              <div className="absolute inset-0 opacity-20">
                <div className="absolute top-10 left-10 w-32 h-32 border-4 border-white rounded-lg transform rotate-12"></div>
                <div className="absolute bottom-10 right-10 w-24 h-24 border-4 border-white rounded-full"></div>
                <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-40 h-40 border-4 border-white rounded-xl rotate-45"></div>
              </div>
              <div className="relative text-center">
                <div className="text-8xl mb-4 transform group-hover:scale-110 transition-transform duration-500">🎮</div>
                <div className="text-white font-black text-2xl">INSTANT</div>
                <div className="text-white font-black text-2xl">TRANSFORMATION</div>
              </div>
            </div>
            <div className="p-8 md:p-12 flex flex-col justify-center">
              <div className="inline-block mb-4">
                <span className="bg-purple-100 text-purple-700 px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider">
                  🚀 Core Magic
                </span>
              </div>
              <h3 className="text-3xl md:text-4xl font-black text-gray-900 mb-4 leading-tight">
                AI-Powered Assignment Conversion
              </h3>
              <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                Snap a photo, upload a PDF, or paste text. Our AI instantly transforms any homework into an immersive game adventure. Math becomes puzzle quests, history turns into story mode, science transforms into exploration missions.
              </p>
              <div className="flex flex-wrap gap-3">
                <div className="flex items-center gap-2 bg-purple-50 px-4 py-2 rounded-full">
                  <span className="text-purple-600 text-xl">📸</span>
                  <span className="text-sm font-bold text-purple-700">Photo Upload</span>
                </div>
                <div className="flex items-center gap-2 bg-pink-50 px-4 py-2 rounded-full">
                  <span className="text-pink-600 text-xl">📄</span>
                  <span className="text-sm font-bold text-pink-700">PDF Scanning</span>
                </div>
                <div className="flex items-center gap-2 bg-orange-50 px-4 py-2 rounded-full">
                  <span className="text-orange-600 text-xl">🎯</span>
                  <span className="text-sm font-bold text-orange-700">All Subjects</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Service 2 */}
      <div className="group relative">
        <div className="h-full bg-gradient-to-br from-pink-500 to-orange-500 rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-500 p-8 md:p-10 transform hover:-translate-y-2 hover:rotate-1">
          <div className="absolute top-6 right-6 bg-white/20 backdrop-blur-sm rounded-full w-16 h-16 flex items-center justify-center transform group-hover:rotate-12 transition-transform duration-500">
            <span className="text-3xl">🎯</span>
          </div>
          <div className="relative z-10">
            <div className="inline-block mb-4">
              <span className="bg-white/30 backdrop-blur-sm text-white px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider">
                💪 No More Cheating
              </span>
            </div>
            <h3 className="text-3xl md:text-4xl font-black text-white mb-4 leading-tight">
              Real Comprehension Testing
            </h3>
            <p className="text-white/90 text-lg mb-6 leading-relaxed">
              Games aren&apos;t just fun—they prove you actually get it. Every challenge tests understanding, not just memorization. Adaptive questions disguised as gameplay ensure real learning happens.
            </p>
            <div className="space-y-3">
              <div className="flex items-center gap-3 bg-white/20 backdrop-blur-sm rounded-xl p-3">
                <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center flex-shrink-0">
                  <span className="text-xl">✅</span>
                </div>
                <span className="text-white font-bold">Instant feedback on understanding</span>
              </div>
              <div className="flex items-center gap-3 bg-white/20 backdrop-blur-sm rounded-xl p-3">
                <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center flex-shrink-0">
                  <span className="text-xl">🔄</span>
                </div>
                <span className="text-white font-bold">Adaptive difficulty adjustment</span>
              </div>
              <div className="flex items-center gap-3 bg-white/20 backdrop-blur-sm rounded-xl p-3">
                <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center flex-shrink-0">
                  <span className="text-xl">🏆</span>
                </div>
                <span className="text-white font-bold">Mastery verification to progress</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Service 3 */}
      <div className="group relative">
        <div className="h-full bg-white rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-500 overflow-hidden border-4 border-orange-200 hover:border-orange-400 transform hover:-translate-y-2 hover:-rotate-1">
          <div className="relative h-48 bg-gradient-to-br from-orange-400 to-yellow-400 flex items-center justify-center overflow-hidden">
            <div className="absolute inset-0">
              <div className="absolute top-4 left-4 w-12 h-12 bg-white/20 rounded-lg animate-pulse"></div>
              <div className="absolute bottom-4 right-4 w-16 h-16 bg-white/20 rounded-full animate-pulse animation-delay-2000"></div>
              <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-20 h-20 bg-white/20 rounded-xl animate-pulse animation-delay-4000"></div>
            </div>
            <div className="relative text-7xl transform group-hover:scale-110 transition-transform duration-500">⏰</div>
          </div>
          <div className="p-8">
            <div className="inline-block mb-4">
              <span className="bg-orange-100 text-orange-700 px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider">
                ⚡ Beat Procrastination
              </span>
            </div>
            <h3 className="text-3xl font-black text-gray-900 mb-4 leading-tight">
              Smart Time Management
            </h3>
            <p className="text-gray-600 text-lg mb-6 leading-relaxed">
              AI predicts exactly how long homework takes based on your history. Get progress bars, break reminders, and optimal study schedules that actually work for your brain.
            </p>
            <div className="grid grid-cols-3 gap-3">
              <div className="text-center p-3 bg-orange-50 rounded-xl">
                <div className="text-2xl mb-1">📊</div>
                <div className="text-xs font-bold text-orange-700">Time Estimates</div>
              </div>
              <div className="text-center p-3 bg-yellow-50 rounded-xl">
                <div className="text-2xl mb-1">⏸️</div>
                <div className="text-xs font-bold text-yellow-700">Break Alerts</div>
              </div>
              <div className="text-center p-3 bg-orange-50 rounded-xl">
                <div className="text-2xl mb-1">📈</div>
                <div className="text-xs font-bold text-orange-700">Progress Track</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Service 4 - Wide Bottom */}
      <div className="md:col-span-2 group relative">
        <div className="bg-gradient-to-r from-purple-900 via-pink-900 to-purple-900 rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-500 overflow-hidden transform hover:-translate-y-2">
          <div className="grid md:grid-cols-5 gap-0">
            <div className="md:col-span-3 p-8 md:p-12 flex flex-col justify-center">
              <div className="inline-block mb-4">
                <span className="bg-white/20 backdrop-blur-sm text-white px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider">
                  👨‍👩‍👧‍👦 For Parents
                </span>
              </div>
              <h3 className="text-3xl md:text-4xl font-black text-white mb-4 leading-tight">
                Parent Dashboard Command Center
              </h3>
              <p className="text-white/90 text-lg mb-6 leading-relaxed">
                Real-time visibility into your kid&apos;s homework journey. See what they&apos;re working on, how long they&apos;re spending, which concepts they&apos;re mastering, and where they need help—all without nagging.
              </p>
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="flex items-start gap-3">
                  <div className="w-12 h-12 bg-gradient-to-br from-purple-400 to-pink-400 rounded-xl flex items-center justify-center flex-shrink-0 transform group-hover:rotate-6 transition-transform duration-500">
                    <span className="text-2xl">👀</span>
                  </div>
                  <div>
                    <div className="text-white font-bold mb-1">Live Progress Updates</div>
                    <div className="text-white/70 text-sm">Watch completion in real-time</div>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-12 h-12 bg-gradient-to-br from-pink-400 to-orange-400 rounded-xl flex items-center justify-center flex-shrink-0 transform group-hover:rotate-6 transition-transform duration-500">
                    <span className="text-2xl">📊</span>
                  </div>
                  <div>
                    <div className="text-white font-bold mb-1">Mastery Analytics</div>
                    <div className="text-white/70 text-sm">Know exactly what they know</div>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-12 h-12 bg-gradient-to-br from-orange-400 to-yellow-400 rounded-xl flex items-center justify-center flex-shrink-0 transform group-hover:rotate-6 transition-transform duration-500">
                    <span className="text-2xl">⏱️</span>
                  </div>
                  <div>
                    <div className="text-white font-bold mb-1">Time Spent Tracking</div>
                    <div className="text-white/70 text-sm">Accurate homework duration</div>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-12 h-12 bg-gradient-to-br from-yellow-400 to-purple-400 rounded-xl flex items-center justify-center flex-shrink-0 transform group-hover:rotate-6 transition-transform duration-500">
                    <span className="text-2xl">🎯</span>
                  </div>
                  <div>
                    <div className="text-white font-bold mb-1">Knowledge Gap Alerts</div>
                    <div className="text-white/70 text-sm">Catch struggles early</div>
                  </div>
                </div>
              </div>
            </div>
            <div className="md:col-span-2 relative h-64 md:h-auto bg-gradient-to-br from-purple-600 to-pink-600 p-8 flex items-center justify-center overflow-hidden">
              <div className="absolute inset-0 opacity-20">
                <div className="absolute top-10 right-10 w-24 h-24 border-4 border-white rounded-xl rotate-12 animate-pulse"></div>
                <div className="absolute bottom-10 left-10 w-32 h-32 border-4 border-white rounded-full animate-pulse animation-delay-2000"></div>
              </div>
              <div className="relative text-center transform group-hover:scale-105 transition-transform duration-500">
                <div className="text-7xl mb-4">📱</div>
                <div className="text-white font-black text-xl">FULL</div>
                <div className="text-white font-black text-xl">VISIBILITY</div>
                <div className="mt-4 bg-white/20 backdrop-blur-sm text-white px-6 py-2 rounded-full text-sm font-bold">
                  Zero Nagging Required
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

    </div>

    {/* Bottom CTA */}
    <div className="text-center mt-16 md:mt-24">
      <div className="inline-block bg-white rounded-2xl shadow-2xl p-8 md:p-10 transform hover:scale-105 transition-transform duration-300">
        <p className="text-2xl md:text-3xl font-black text-gray-900 mb-4">
          Ready to turn homework into game time? 🎮
        </p>
        <p className="text-gray-600 mb-6 text-lg">
          Join thousands of students who actually look forward to homework
        </p>
        <button className="bg-gradient-to-r from-purple-600 via-pink-600 to-orange-600 text-white px-10 py-4 rounded-full font-black text-lg hover:shadow-2xl transform hover:-translate-y-1 transition-all duration-300 hover:scale-105">
          Start Your Free Trial →
        </button>
      </div>
    </div>
  </div>

  <style jsx>{`
    @keyframes blob {
      0%, 100% {
        transform: translate(0, 0) scale(1);
      }
      25% {
        transform: translate(20px, -50px) scale(1.1);
      }
      50% {
        transform: translate(-20px, 20px) scale(0.9);
      }
      75% {
        transform: translate(50px, 50px) scale(1.05);
      }
    }
    .animate-blob {
      animation: blob 7s infinite;
    }
    .animation-delay-2000 {
      animation-delay: 2s;
    }
    .animation-delay-4000 {
      animation-delay: 4s;
    }
  `}</style>
</section>
  );
}