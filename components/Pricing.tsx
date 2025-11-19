export default function Pricing() {
  return (
    <section className="flex items-center justify-center min-h-screen bg-gray-50 p-4">
  <div className="bg-white rounded-lg shadow-lg p-8 max-w-md w-full">
    <h2 className="text-3xl font-bold text-center mb-2">Retail Business</h2>
    <p className="text-center text-gray-600 mb-8">General</p>
    
    <div className="text-center mb-8">
      <div className="text-5xl font-bold text-blue-600 mb-2">$29</div>
      <p className="text-gray-600">one-time payment</p>
    </div>

    <ul className="space-y-4 mb-8">
      <li className="flex items-start">
        <span className="text-blue-600 font-bold mr-3">✓</span>
        <span className="text-gray-700">AI-Powered Assignment Conversion: Upload any homework, get an engaging game</span>
      </li>
      <li className="flex items-start">
        <span className="text-blue-600 font-bold mr-3">✓</span>
        <span className="text-gray-700">Real Comprehension Testing: Games verify understanding, not just completion</span>
      </li>
      <li className="flex items-start">
        <span className="text-blue-600 font-bold mr-3">✓</span>
        <span className="text-gray-700">Smart Time Management: AI estimates duration, tracks progress, suggests breaks</span>
      </li>
      <li className="flex items-start">
        <span className="text-blue-600 font-bold mr-3">✓</span>
        <span className="text-gray-700">Parent Dashboard: See progress, time spent, and mastery analytics</span>
      </li>
      <li className="flex items-start">
        <span className="text-blue-600 font-bold mr-3">✓</span>
        <span className="text-gray-700">Multi-Subject Support: Math, science, history, language arts all gamified</span>
      </li>
      <li className="flex items-start">
        <span className="text-blue-600 font-bold mr-3">✓</span>
        <span className="text-gray-700">Adaptive Learning: Difficulty adjusts to student&apos;s pace and learning style</span>
      </li>
    </ul>

    <button onClick={() => window.location.href = 'https://buy.stripe.com/test_cNicN778gcvQ2NZ3gV6Ri00?client_reference_id=221115f2-b96c-4488-b0e9-e463d963c0f7'} className="w-full bg-blue-600 text-white px-8 py-4 rounded-lg font-bold hover:bg-blue-700">
      Get Your Website - $29
    </button>
  </div>
</section>
  );
}