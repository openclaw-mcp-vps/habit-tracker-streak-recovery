export default function Page() {
  const checkoutUrl = process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#";
  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9] flex flex-col items-center px-4 py-16">
      {/* Hero */}
      <section className="max-w-2xl w-full text-center mb-20">
        <span className="inline-block bg-[#58a6ff]/10 text-[#58a6ff] text-xs font-semibold px-3 py-1 rounded-full mb-4 uppercase tracking-widest">
          Streak Recovery
        </span>
        <h1 className="text-4xl sm:text-5xl font-bold text-white mb-5 leading-tight">
          Don&apos;t Let a Missed Day Kill Your Habit
        </h1>
        <p className="text-lg text-[#8b949e] mb-8">
          StreakBack detects broken streaks and instantly sends you a personalized AI recovery plan and motivational message — so one bad day never becomes two.
        </p>
        <a
          href={checkoutUrl}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-8 py-3 rounded-lg text-lg transition-colors"
        >
          Start Recovering — $7/mo
        </a>
        <p className="mt-3 text-sm text-[#8b949e]">Cancel anytime. No credit card required to try.</p>
      </section>

      {/* Features strip */}
      <section className="max-w-2xl w-full grid grid-cols-1 sm:grid-cols-3 gap-6 mb-20">
        {[
          { icon: "🔔", title: "Instant Alerts", desc: "Get notified the moment a streak breaks via email or SMS." },
          { icon: "🤖", title: "AI Recovery Plans", desc: "Personalized plans generated from your habit history." },
          { icon: "📈", title: "Streak Analytics", desc: "See patterns and prevent future breaks before they happen." }
        ].map((f) => (
          <div key={f.title} className="bg-[#161b22] border border-[#30363d] rounded-xl p-5">
            <div className="text-3xl mb-2">{f.icon}</div>
            <h3 className="font-semibold text-white mb-1">{f.title}</h3>
            <p className="text-sm text-[#8b949e]">{f.desc}</p>
          </div>
        ))}
      </section>

      {/* Pricing */}
      <section className="max-w-sm w-full mb-20">
        <h2 className="text-2xl font-bold text-white text-center mb-6">Simple Pricing</h2>
        <div className="bg-[#161b22] border border-[#58a6ff] rounded-2xl p-8 text-center">
          <p className="text-[#58a6ff] font-semibold uppercase tracking-widest text-xs mb-2">Pro</p>
          <p className="text-5xl font-bold text-white mb-1">$7</p>
          <p className="text-[#8b949e] mb-6">per month</p>
          <ul className="text-left space-y-2 mb-8 text-sm">
            {[
              "Unlimited habit tracking",
              "AI-generated recovery messages",
              "Email & SMS notifications",
              "Streak history & analytics",
              "Priority support"
            ].map((item) => (
              <li key={item} className="flex items-center gap-2">
                <span className="text-[#58a6ff]">✓</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <a
            href={checkoutUrl}
            className="block w-full bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold py-3 rounded-lg transition-colors"
          >
            Get Started
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-2xl w-full mb-16">
        <h2 className="text-2xl font-bold text-white text-center mb-8">FAQ</h2>
        <div className="space-y-4">
          {[
            {
              q: "How does StreakBack detect broken streaks?",
              a: "StreakBack connects to popular habit tracking APIs. When a streak breaks, we detect it within minutes and trigger your personalized recovery flow."
            },
            {
              q: "What habit apps do you support?",
              a: "We currently support Habitica, Streaks, and custom webhook integrations. More integrations are added monthly."
            },
            {
              q: "Can I cancel my subscription anytime?",
              a: "Yes. Cancel with one click from your dashboard. You keep access until the end of your billing period."
            }
          ].map((item) => (
            <div key={item.q} className="bg-[#161b22] border border-[#30363d] rounded-xl p-5">
              <h3 className="font-semibold text-white mb-2">{item.q}</h3>
              <p className="text-sm text-[#8b949e]">{item.a}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="text-center text-xs text-[#8b949e]">
        &copy; {new Date().getFullYear()} StreakBack. All rights reserved.
      </footer>
    </main>
  );
}
