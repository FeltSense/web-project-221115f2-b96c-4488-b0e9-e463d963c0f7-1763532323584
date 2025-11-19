import Image from 'next/image';

export default function Testimonials() {
  return (
    <section className="relative py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-purple-50 via-pink-50 to-yellow-50 overflow-hidden">
  {/* Playful background elements */}
  <div className="absolute top-10 left-10 w-32 h-32 bg-yellow-300 rounded-full opacity-20 blur-3xl animate-pulse"></div>
  <div className="absolute bottom-20 right-10 w-40 h-40 bg-purple-300 rounded-full opacity-20 blur-3xl animate-pulse delay-1000"></div>
  <div className="absolute top-1/2 left-1/4 w-24 h-24 bg-pink-300 rounded-full opacity-20 blur-2xl animate-bounce"></div>

  <div className="max-w-7xl mx-auto relative z-10">
    {/* Header */}
    <div className="text-center mb-16">
      <div className="inline-block mb-4">
        <span className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-yellow-400 to-orange-400 rounded-full text-sm font-bold text-purple-900 shadow-lg transform -rotate-2">
          <span className="text-2xl">⭐</span>
          Real Success Stories
        </span>
      </div>
      <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black text-transparent bg-clip-text bg-gradient-to-r from-purple-600 via-pink-600 to-orange-500 mb-4">
        Level Up Their Learning
      </h2>
      <p className="text-xl text-gray-700 max-w-2xl mx-auto font-medium">
        Students are crushing their homework and actually having fun 🎮
      </p>
    </div>

    {/* Testimonials Grid */}
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 mb-12">
      {/* Testimonial 1 - Student */}
      <div className="group relative">
        <div className="absolute inset-0 bg-gradient-to-br from-purple-400 to-pink-400 rounded-3xl transform rotate-3 group-hover:rotate-6 transition-transform duration-300"></div>
        <div className="relative bg-white rounded-3xl p-8 shadow-xl transform -rotate-1 group-hover:rotate-0 transition-transform duration-300">
          <div className="flex items-start gap-4 mb-4">
            <div className="relative">
              <Image 
                src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=200&h=200&fit=crop" 
                width={64} 
                height={64} 
                alt="Marcus Chen profile photo"
                className="rounded-2xl border-4 border-yellow-400 shadow-lg"
              />
              <div className="absolute -bottom-2 -right-2 w-8 h-8 bg-yellow-400 rounded-full flex items-center justify-center text-lg shadow-md">
                🎮
              </div>
            </div>
            <div className="flex-1">
              <h3 className="font-black text-lg text-gray-900">Marcus Chen</h3>
              <p className="text-sm text-purple-600 font-semibold">7th Grade Student</p>
              <div className="flex gap-1 mt-1">
                {[...Array(5)].map((_, i) => (
                  <span key={i} className="text-yellow-400 text-lg">★</span>
                ))}
              </div>
            </div>
          </div>
          <p className="text-gray-700 leading-relaxed font-medium mb-4">
            "I went from <span className="bg-yellow-200 px-2 py-1 rounded font-bold text-gray-900">barely finishing 3 math problems</span> to completing full assignments in 25 minutes! My math grade jumped from C to A- in just 6 weeks. The boss battles at the end of each section are lowkey addictive 😅"
          </p>
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-purple-100 rounded-full text-xs font-bold text-purple-700">
            <span>📈</span> Math: C → A-
          </div>
        </div>
      </div>

      {/* Testimonial 2 - Parent */}
      <div className="group relative">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-400 to-cyan-400 rounded-3xl transform -rotate-2 group-hover:-rotate-4 transition-transform duration-300"></div>
        <div className="relative bg-white rounded-3xl p-8 shadow-xl transform rotate-1 group-hover:rotate-0 transition-transform duration-300">
          <div className="flex items-start gap-4 mb-4">
            <div className="relative">
              <Image 
                src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&h=200&fit=crop" 
                width={64} 
                height={64} 
                alt="Sarah Martinez profile photo"
                className="rounded-2xl border-4 border-pink-400 shadow-lg"
              />
              <div className="absolute -bottom-2 -right-2 w-8 h-8 bg-pink-400 rounded-full flex items-center justify-center text-lg shadow-md">
                💖
              </div>
            </div>
            <div className="flex-1">
              <h3 className="font-black text-lg text-gray-900">Sarah Martinez</h3>
              <p className="text-sm text-blue-600 font-semibold">Mom of 2 (Ages 9 & 12)</p>
              <div className="flex gap-1 mt-1">
                {[...Array(5)].map((_, i) => (
                  <span key={i} className="text-yellow-400 text-lg">★</span>
                ))}
              </div>
            </div>
          </div>
          <p className="text-gray-700 leading-relaxed font-medium mb-4">
            "Homework time used to be a 2-hour battle every night. Now my kids actually <span className="bg-pink-200 px-2 py-1 rounded font-bold text-gray-900">ASK to do their assignments!</span> We saved about $300/month on tutoring because they&apos;re finally understanding concepts instead of just copying answers. The parent dashboard shows me exactly where they&apos;re struggling."
          </p>
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-blue-100 rounded-full text-xs font-bold text-blue-700">
            <span>💰</span> Saved $300/mo on tutoring
          </div>
        </div>
      </div>

      {/* Testimonial 3 - Teacher */}
      <div className="group relative">
        <div className="absolute inset-0 bg-gradient-to-br from-green-400 to-emerald-400 rounded-3xl transform rotate-2 group-hover:rotate-4 transition-transform duration-300"></div>
        <div className="relative bg-white rounded-3xl p-8 shadow-xl transform -rotate-2 group-hover:rotate-0 transition-transform duration-300">
          <div className="flex items-start gap-4 mb-4">
            <div className="relative">
              <Image 
                src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop" 
                width={64} 
                height={64} 
                alt="Mr. James Thompson profile photo"
                className="rounded-2xl border-4 border-green-400 shadow-lg"
              />
              <div className="absolute -bottom-2 -right-2 w-8 h-8 bg-green-400 rounded-full flex items-center justify-center text-lg shadow-md">
                🍎
              </div>
            </div>
            <div className="flex-1">
              <h3 className="font-black text-lg text-gray-900">Mr. James Thompson</h3>
              <p className="text-sm text-green-600 font-semibold">5th Grade Teacher, 8 Years</p>
              <div className="flex gap-1 mt-1">
                {[...Array(5)].map((_, i) => (
                  <span key={i} className="text-yellow-400 text-lg">★</span>
                ))}
              </div>
            </div>
          </div>
          <p className="text-gray-700 leading-relaxed font-medium mb-4">
            "My homework completion rate went from <span className="bg-green-200 px-2 py-1 rounded font-bold text-gray-900">58% to 94% in one semester.</span> The comprehension analytics showed me exactly which students needed extra help with fractions before the unit test. Best part? Kids who usually give up are now persisting through challenges because it feels like beating a game level."
          </p>
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-green-100 rounded-full text-xs font-bold text-green-700">
            <span>📊</span> 94% completion rate
          </div>
        </div>
      </div>

      {/* Testimonial 4 - Student (Struggling Learner) */}
      <div className="group relative md:col-span-2 lg:col-span-1">
        <div className="absolute inset-0 bg-gradient-to-br from-orange-400 to-red-400 rounded-3xl transform -rotate-3 group-hover:-rotate-5 transition-transform duration-300"></div>
        <div className="relative bg-white rounded-3xl p-8 shadow-xl transform rotate-2 group-hover:rotate-0 transition-transform duration-300">
          <div className="flex items-start gap-4 mb-4">
            <div className="relative">
              <Image 
                src="https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=200&h=200&fit=crop" 
                width={64} 
                height={64} 
                alt="Tyler Rodriguez profile photo"
                className="rounded-2xl border-4 border-orange-400 shadow-lg"
              />
              <div className="absolute -bottom-2 -right-2 w-8 h-8 bg-orange-400 rounded-full flex items-center justify-center text-lg shadow-md">
                🔥
              </div>
            </div>
            <div className="flex-1">
              <h3 className="font-black text-lg text-gray-900">Tyler Rodriguez</h3>
              <p className="text-sm text-orange-600 font-semibold">10th Grade, ADHD</p>
              <div className="flex gap-1 mt-1">
                {[...Array(5)].map((_, i) => (
                  <span key={i} className="text-yellow-400 text-lg">★</span>
                ))}
              </div>
            </div>
          </div>
          <p className="text-gray-700 leading-relaxed font-medium mb-4">
            "I have ADHD and regular homework was literally impossible to focus on. With Homework Gamifier, I can actually <span className="bg-orange-200 px-2 py-1 rounded font-bold text-gray-900">stay focused for 45+ minutes</span> because it feels like I&apos;m playing Minecraft but learning chemistry. The break reminders are clutch too. Got my first B+ in science this year!"
          </p>
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-orange-100 rounded-full text-xs font-bold text-orange-700">
            <span>⏱️</span> 45+ min focus sessions
          </div>
        </div>
      </div>

      {/* Stats Card */}
      <div className="group relative md:col-span-2 lg:col-span-2">
        <div className="absolute inset-0 bg-gradient-to-br from-indigo-400 via-purple-400 to-pink-400 rounded-3xl transform rotate-1 group-hover:rotate-2 transition-transform duration-300"></div>
        <div className="relative bg-white rounded-3xl p-10 shadow-xl transform -rotate-1 group-hover:rotate-0 transition-transform duration-300">
          <div className="text-center mb-6">
            <h3 className="text-2xl font-black text-gray-900 mb-2">
              The Numbers Don&apos;t Lie 📊
            </h3>
            <p className="text-gray-600 font-medium">Real results from our student community</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-pink-600 mb-1">
                87%
              </div>
              <p className="text-sm font-bold text-gray-700">Higher completion rate</p>
            </div>
            <div className="text-center">
              <div className="text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-600 mb-1">
                42min
              </div>
              <p className="text-sm font-bold text-gray-700">Avg. daily engagement</p>
            </div>
            <div className="text-center">
              <div className="text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-green-600 to-emerald-600 mb-1">
                2.3x
              </div>
              <p className="text-sm font-bold text-gray-700">Faster learning pace</p>
            </div>
            <div className="text-center">
              <div className="text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-orange-600 to-red-600 mb-1">
                96%
              </div>
              <p className="text-sm font-bold text-gray-700">Parents recommend us</p>
            </div>
          </div>
        </div>
      </div>
    </div>

    {/* CTA Section */}
    <div className="text-center">
      <div className="inline-block relative">
        <div className="absolute inset-0 bg-gradient-to-r from-yellow-400 via-pink-400 to-purple-400 rounded-2xl blur-xl opacity-50 animate-pulse"></div>
        <div className="relative bg-gradient-to-r from-purple-600 via-pink-600 to-orange-500 rounded-2xl p-8 shadow-2xl transform hover:scale-105 transition-transform duration-300">
          <p className="text-white text-lg font-bold mb-4">
            Join 50,000+ students who turned homework into an adventure! 🚀
          </p>
          <button className="bg-white text-purple-600 px-8 py-4 rounded-xl font-black text-lg shadow-xl hover:shadow-2xl transform hover:-translate-y-1 transition-all duration-300">
            Start Your Free Trial →
          </button>
          <p className="text-white text-sm mt-3 opacity-90">
            No credit card required • 5 free assignments to try
          </p>
        </div>
      </div>
    </div>
  </div>
</section>
  );
}