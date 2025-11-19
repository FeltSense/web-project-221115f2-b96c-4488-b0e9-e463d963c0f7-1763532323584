export default function Hero() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-gradient-to-br from-purple-600 via-pink-500 to-orange-400">
  {/* Animated background elements */}
  <div className="absolute inset-0 overflow-hidden">
    <div className="absolute -top-24 -left-24 w-96 h-96 bg-yellow-300 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob"></div>
    <div className="absolute -top-24 -right-24 w-96 h-96 bg-pink-300 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-2000"></div>
    <div className="absolute -bottom-24 left-1/2 w-96 h-96 bg-purple-300 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-4000"></div>
  </div>

  {/* Floating game icons */}
  <div className="absolute top-20 left-10 text-6xl animate-float hidden md:block">🎮</div>
  <div className="absolute top-40 right-16 text-5xl animate-float animation-delay-1000 hidden md:block">⭐</div>
  <div className="absolute bottom-32 left-20 text-5xl animate-float animation-delay-2000 hidden md:block">🚀</div>
  <div className="absolute top-1/3 right-10 text-4xl animate-float animation-delay-3000 hidden md:block">✨</div>

  <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-24 md:pt-32 md:pb-32">
    <div className="grid lg:grid-cols-2 gap-12 items-center">
      {/* Left content */}
      <div className="text-white space-y-8 z-10">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full border border-white/30 animate-bounce-slow">
          <span className="text-2xl">🎯</span>
          <span className="text-sm font-semibold">Trusted by 50K+ Students</span>
        </div>

        {/* Main headline */}
        <h1 className="text-5xl sm:text-6xl lg:text-7xl font-black leading-tight">
          Homework That
          <span className="block bg-gradient-to-r from-yellow-300 via-pink-300 to-white bg-clip-text text-transparent animate-gradient">
            Feels Like Gaming
          </span>
        </h1>

        {/* Subheadline */}
        <p className="text-xl sm:text-2xl text-white/90 font-medium leading-relaxed max-w-xl">
          Turn any boring assignment into an epic adventure. 
          <span className="font-bold text-yellow-300"> Level up your grades</span> while actually having fun.
        </p>

        {/* Feature pills */}
        <div className="flex flex-wrap gap-3">
          <div className="bg-white/10 backdrop-blur-md px-4 py-2 rounded-full border border-white/20 flex items-center gap-2">
            <span className="text-xl">📸</span>
            <span className="text-sm font-semibold">Snap Any Homework</span>
          </div>
          <div className="bg-white/10 backdrop-blur-md px-4 py-2 rounded-full border border-white/20 flex items-center gap-2">
            <span className="text-xl">🎲</span>
            <span className="text-sm font-semibold">AI Turns It Into Games</span>
          </div>
          <div className="bg-white/10 backdrop-blur-md px-4 py-2 rounded-full border border-white/20 flex items-center gap-2">
            <span className="text-xl">🧠</span>
            <span className="text-sm font-semibold">Actually Learn It</span>
          </div>
        </div>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row gap-4 pt-4">
          <button 
            className="group relative bg-white text-purple-600 px-8 py-4 rounded-2xl font-bold text-lg shadow-2xl hover:shadow-3xl transform hover:scale-105 transition-all duration-300 overflow-hidden"
            onClick={() => {}}
          >
            <span className="relative z-10 flex items-center justify-center gap-2">
              Start Playing Free
              <span className="text-2xl group-hover:translate-x-1 transition-transform">→</span>
            </span>
            <div className="absolute inset-0 bg-gradient-to-r from-yellow-300 to-pink-300 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
          </button>
          
          <button 
            className="group bg-white/10 backdrop-blur-md text-white px-8 py-4 rounded-2xl font-bold text-lg border-2 border-white/30 hover:bg-white/20 hover:border-white/50 transition-all duration-300 flex items-center justify-center gap-2"
            onClick={() => {}}
          >
            <span className="text-2xl">▶️</span>
            Watch Demo
          </button>
        </div>

        {/* Social proof */}
        <div className="flex items-center gap-6 pt-4">
          <div className="flex -space-x-3">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-400 to-blue-600 border-2 border-white flex items-center justify-center text-white font-bold">A</div>
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-green-400 to-green-600 border-2 border-white flex items-center justify-center text-white font-bold">B</div>
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-orange-400 to-orange-600 border-2 border-white flex items-center justify-center text-white font-bold">C</div>
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-pink-400 to-pink-600 border-2 border-white flex items-center justify-center text-white font-bold text-xs">+50K</div>
          </div>
          <div className="text-sm">
            <div className="flex gap-1 mb-1">
              {[...Array(5)].map((_, i) => (
                <span key={i} className="text-yellow-300 text-lg">★</span>
              ))}
            </div>
            <p className="text-white/80 font-medium">4.9/5 from students & parents</p>
          </div>
        </div>
      </div>

      {/* Right content - Interactive preview */}
      <div className="relative lg:h-[600px] flex items-center justify-center">
        {/* Phone mockup with game preview */}
        <div className="relative w-full max-w-sm mx-auto transform hover:scale-105 transition-transform duration-500">
          {/* Phone frame */}
          <div className="relative bg-gradient-to-br from-gray-900 to-gray-800 rounded-[3rem] p-3 shadow-2xl border-4 border-gray-700">
            <div className="bg-white rounded-[2.5rem] overflow-hidden shadow-inner">
              {/* Notch */}
              <div className="bg-gray-900 h-8 rounded-b-3xl mx-auto w-40 relative z-10"></div>
              
              {/* Screen content */}
              <div className="bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 p-6 h-[500px] -mt-8 pt-12 relative overflow-hidden">
                {/* Game UI mockup */}
                <div className="space-y-4">
                  {/* Score header */}
                  <div className="bg-white/20 backdrop-blur-md rounded-2xl p-4 flex items-center justify-between border border-white/30">
                    <div className="flex items-center gap-2">
                      <span className="text-3xl">🎯</span>
                      <div>
                        <p className="text-white text-xs font-semibold">Level 7</p>
                        <p className="text-white/80 text-xs">Math Quest</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-yellow-300 text-2xl font-black">850</p>
                      <p className="text-white/80 text-xs">XP Points</p>
                    </div>
                  </div>

                  {/* Question card */}
                  <div className="bg-white rounded-3xl p-6 shadow-2xl transform rotate-1 hover:rotate-0 transition-transform">
                    <p className="text-purple-600 font-bold text-sm mb-3">PUZZLE CHALLENGE</p>
                    <p className="text-gray-800 text-lg font-semibold mb-4">
                      Solve to unlock the treasure chest! 🏆
                    </p>
                    <div className="bg-gradient-to-r from-purple-100 to-pink-100 rounded-2xl p-4 mb-4">
                      <p className="text-center text-2xl font-black text-purple-600">
                        12 × 8 = ?
                      </p>
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      <button className="bg-gradient-to-r from-blue-500 to-blue-600 text-white py-3 rounded-xl font-bold text-lg hover:scale-105 transition-transform shadow-lg">
                        84
                      </button>
                      <button className="bg-gradient-to-r from-green-500 to-green-600 text-white py-3 rounded-xl font-bold text-lg hover:scale-105 transition-transform shadow-lg">
                        96
                      </button>
                    </div>
                  </div>

                  {/* Progress indicator */}
                  <div className="bg-white/20 backdrop-blur-md rounded-2xl p-4 border border-white/30">
                    <div className="flex items-center justify-between mb-2">
                      <p className="text-white text-sm font-semibold">Progress</p>
                      <p className="text-yellow-300 text-sm font-bold">7/10 Problems</p>
                    </div>
                    <div className="bg-white/30 rounded-full h-3 overflow-hidden">
                      <div className="bg-gradient-to-r from-yellow-300 to-orange-400 h-full rounded-full" style={{width: '70%'}}></div>
                    </div>
                  </div>
                </div>

                {/* Floating achievement badges */}
                <div className="absolute bottom-4 right-4 flex gap-2">
                  <div className="w-12 h-12 bg-yellow-400 rounded-full flex items-center justify-center text-2xl shadow-lg animate-bounce-slow">
                    ⚡
                  </div>
                  <div className="w-12 h-12 bg-pink-400 rounded-full flex items-center justify-center text-2xl shadow-lg animate-bounce-slow animation-delay-500">
                    🔥
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Floating stats */}
          <div className="absolute -left-8 top-1/4 bg-white rounded-2xl p-4 shadow-2xl transform -rotate-6 hover:rotate-0 transition-transform hidden lg:block">
            <p className="text-3xl mb-1">📈</p>
            <p className="text-gray-600 text-xs font-semibold">Grades Up</p>
            <p className="text-purple-600 text-2xl font-black">40%</p>
          </div>

          <div className="absolute -right-8 top-1/3 bg-white rounded-2xl p-4 shadow-2xl transform rotate-6 hover:rotate-0 transition-transform hidden lg:block">
            <p className="text-3xl mb-1">⏱️</p>
            <p className="text-gray-600 text-xs font-semibold">Time Saved</p>
            <p className="text-pink-600 text-2xl font-black">2hrs</p>
          </div>
        </div>
      </div>
    </div>
  </div>

  <style jsx>{`
    @keyframes blob {
      0%, 100% { transform: translate(0, 0) scale(1); }
      33% { transform: translate(30px, -50px) scale(1.1); }
      66% { transform: translate(-20px, 20px) scale(0.9); }
    }
    @keyframes float {
      0%, 100% { transform: translateY(0px); }
      50% { transform: translateY(-20px); }
    }
    @keyframes gradient {
      0%, 100% { background-position: 0% 50%; }
      50% { background-position: 100% 50%; }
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
    .animate-float {
      animation: float 3s ease-in-out infinite;
    }
    .animation-delay-1000 {
      animation-delay: 1s;
    }
    .animation-delay-3000 {
      animation-delay: 3s;
    }
    .animate-gradient {
      background-size: 200% 200%;
      animation: gradient 3s ease infinite;
    }
    .animate-bounce-slow {
      animation: bounce 2s infinite;
    }
    .animation-delay-500 {
      animation-delay: 0.5s;
    }
  `}</style>
</div>
  );
}