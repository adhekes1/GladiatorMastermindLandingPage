export default function GladiatorMastermindLandingPage() {
  const photoSet = [
    {
      src: "/images/gladiator-hero.jpg",
      alt: "Gladiator Mastermind portrait",
      label: "Brand Portrait",
    },
    {
      src: "/images/gladiator-founder.jpg",
      alt: "Gladiator Mastermind founder photo",
      label: "Founder Presence",
    },
    {
      src: "/images/gladiator-arena.jpg",
      alt: "Gladiator Mastermind training photo",
      label: "Arena Energy",
    },
  ];
  const benefits = [
    {
      title: "Forge Unshakable Identity",
      text: "Build a self-concept that holds under pressure so you stop living from confusion, contradiction, and emotional drift.",
    },
    {
      title: "Regulate the Inner Arena",
      text: "Strengthen emotional control, internal steadiness, and self-awareness so your inner world stops sabotaging your outer life.",
    },
    {
      title: "Rebuild From Within",
      text: "Replace hidden patterns with disciplined beliefs, standards, and habits that match the life you are meant to hold.",
    },
  ];

  const steps = [
    {
      step: "01",
      title: "Reveal",
      text: "Expose the identity patterns, emotional triggers, and inner contradictions shaping your life behind the scenes.",
    },
    {
      step: "02",
      title: "Regulate",
      text: "Strengthen your inner world through emotional control, steadiness, and awareness so you stop being ruled by instability.",
    },
    {
      step: "03",
      title: "Reconstruct",
      text: "Rebuild your identity with stronger beliefs, higher standards, and practices that align with who you are becoming.",
    },
  ];

  const packages = [
    {
      name: "Inner World Assessment",
      price: "$97",
      subtitle: "30-minute 1 on 1 entry session",
      features: [
        "30-minute private assessment call",
        "Identity and emotional regulation snapshot",
        "Recommended next-step coaching path",
      ],
      featured: false,
    },
    {
      name: "Identity Reconstruction",
      price: "$997",
      subtitle: "4-week coaching and training container",
      features: [
        "4 weekly 1 on 1 coaching sessions",
        "Identity reconstruction process",
        "Fitness training structure included",
      ],
      featured: true,
    },
    {
      name: "Inner Dominion",
      price: "$2500",
      subtitle: "12-week premium transformation container",
      features: [
        "12 private coaching sessions",
        "Advanced identity and emotional mastery work",
        "Priority support and accountability",
      ],
      featured: false,
    },
  ];

  const credentials = [
    "Former Division I athlete",
    "2-time NCAA Division 1 conference champion",
    "NJCAA Region 8 conference champion",
    "National Vice President, NCAA Student-Athlete Advisory Committee",
    "NJCAA All-Academic All-American",
    "Applied Mathematics background",
    "Leadership and coaching experience",
    "Built for high-performance identity transformation",
  ];

  const faqs = [
    {
      q: "Who is this for?",
      a: "For people who feel called to something greater but know their inner world is not yet strong enough to hold it.",
    },
    {
      q: "Is this therapy?",
      a: "No. This is private coaching focused on identity, inner order, emotional mastery, and practical transformation.",
    },
    {
      q: "What happens after I apply?",
      a: "You can start with the 30-minute assessment, or apply for a deeper coaching container if you are ready for a stronger commitment.",
    },
  ];

  return (
    <div className="min-h-screen bg-black text-white">
      <section className="border-b border-white/10 bg-neutral-950">
        <div className="mx-auto max-w-7xl px-6 py-20 md:px-10 md:py-24">
          <div className="max-w-4xl">
            <div className="inline-flex rounded-full border border-yellow-600/40 bg-yellow-500/10 px-4 py-2 text-sm font-medium uppercase tracking-widest text-yellow-400">
              Gladiator's Mastermind
            </div>
            <h1 className="mt-6 text-5xl font-semibold leading-tight md:text-7xl">
              Gladiator's Mastermind
            </h1>
            <p className="mt-5 max-w-3xl text-xl leading-8 text-yellow-400 md:text-2xl">
              Fortify your mind, forge your body, conquer your arena.
            </p>
            <p className="mt-8 max-w-3xl text-lg leading-8 text-white/70 md:text-xl">
              Private identity coaching and fitness-based discipline for individuals ready to strengthen self-concept, regulate the inner world, and build a life that matches who they are meant to become.
            </p>
          </div>

          <div className="mt-16 grid gap-12 lg:grid-cols-2 lg:items-center">
            <div>
              <div className="inline-flex rounded-full border border-yellow-600/40 bg-yellow-500/10 px-4 py-2 text-sm font-medium uppercase tracking-widest text-yellow-400">
                Welcome to the Arena
              </div>
              <h2 className="mt-6 text-4xl font-semibold leading-tight md:text-6xl">
                Book your 30-minute 1 on 1 Inner World Assessment.
              </h2>
              <p className="mt-6 max-w-3xl text-lg leading-8 text-white/70 md:text-xl">
                A focused private entry session designed to help you identify the patterns shaping your identity, emotional state, and internal stability, then map your next step with precision.
              </p>
              <div className="mt-8 flex flex-col gap-4 sm:flex-row">
                <a href="#apply" className="rounded-2xl bg-yellow-500 px-7 py-4 text-center font-semibold text-black">
                  Book Your 30-Minute Assessment
                </a>
                <a href="#pricing" className="rounded-2xl border border-white/15 px-7 py-4 text-center font-medium text-white">
                  Take a Seat in the Arena
                </a>
              </div>
              <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                  <div className="text-xs uppercase tracking-widest text-white/50">Focus</div>
                  <div className="mt-1 font-medium">Identity</div>
                </div>
                <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                  <div className="text-xs uppercase tracking-widest text-white/50">Focus</div>
                  <div className="mt-1 font-medium">Inner Regulation</div>
                </div>
                <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                  <div className="text-xs uppercase tracking-widest text-white/50">Bonus</div>
                  <div className="mt-1 font-medium">Fitness Training</div>
                </div>
                <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                  <div className="text-xs uppercase tracking-widest text-white/50">Entry</div>
                  <div className="mt-1 font-medium">30 Min Assessment</div>
                </div>
              </div>
            </div>

            <div>
              <div className="rounded-3xl border border-yellow-600/30 bg-neutral-900 p-6 shadow-2xl">
                <img
                  src={photoSet[0].src}
                  alt={photoSet[0].alt}
                  className="h-[520px] w-full rounded-3xl object-cover"
                />
                <div className="mt-5 rounded-2xl border border-yellow-600/30 bg-yellow-500/10 p-5 text-sm leading-7 text-white/90">
                  This is where serious inner work begins. One clear session. One honest diagnosis. One next step into a stronger identity.
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-20 md:px-10">
        <div className="max-w-3xl">
          <p className="text-sm font-medium uppercase tracking-widest text-yellow-400">What this does</p>
          <h2 className="mt-4 text-4xl font-semibold md:text-5xl">Build a self that can hold pressure, purpose, and power.</h2>
          <p className="mt-5 text-lg leading-8 text-white/70">
            This is private identity coaching paired with fitness-based discipline for people who want more self-trust, emotional control, internal alignment, and embodiment.
          </p>
        </div>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {benefits.map((item) => (
            <div key={item.title} className="rounded-3xl border border-white/10 bg-white/5 p-8">
              <h3 className="text-2xl font-semibold">{item.title}</h3>
              <p className="mt-4 leading-7 text-white/70">{item.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="about" className="border-y border-white/10 bg-neutral-950">
        <div className="mx-auto max-w-7xl px-6 py-20 md:px-10">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
            <div>
              <p className="text-sm font-medium uppercase tracking-widest text-yellow-400">About Gladiator's Mastermind</p>
              <h2 className="mt-4 text-4xl font-semibold md:text-5xl">
                Built from discipline, adversity, leadership, and the standard of self-mastery.
              </h2>
              <p className="mt-5 text-lg leading-8 text-white/72">
                Gladiator's Mastermind was built for people who know they are capable of more, but need stronger internal order to hold it. This work blends identity coaching, emotional regulation, mental discipline, and physical embodiment so the mind and body begin moving in the same direction.
              </p>
              <p className="mt-5 text-lg leading-8 text-white/72">
                Guided by lived competitive pressure, coaching experience, leadership responsibility, and personal reconstruction, this brand exists to help people fortify the mind, forge the body, and conquer the arena within.
              </p>
              <div className="mt-6 rounded-2xl border border-yellow-600/30 bg-yellow-500/10 p-5 text-sm leading-7 text-white/85">
                Signature framework: <span className="font-semibold text-yellow-400">The R3 Identity Method</span> — Reveal, Regulate, Reconstruct.
              </div>
            </div>
            <div className="grid gap-6">
              <img
                src={photoSet[1].src}
                alt={photoSet[1].alt}
                className="h-[360px] w-full rounded-3xl object-cover"
              />
              <div className="grid gap-3 sm:grid-cols-2">
                {credentials.map((item) => (
                  <div key={item} className="rounded-2xl border border-white/10 bg-white/5 px-4 py-4 text-sm leading-6 text-white/82">
                    {item}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="process" className="mx-auto max-w-7xl px-6 py-20 md:px-10">
        <div className="max-w-3xl">
          <p className="text-sm font-medium uppercase tracking-widest text-yellow-400">The process</p>
          <h2 className="mt-4 text-4xl font-semibold md:text-5xl">The R3 Identity Method</h2>
        </div>
        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {steps.map((item) => (
            <div key={item.step} className="rounded-3xl border border-white/10 bg-white/5 p-8">
              <div className="text-sm font-medium tracking-widest text-yellow-400">{item.step}</div>
              <h3 className="mt-4 text-2xl font-semibold">{item.title}</h3>
              <p className="mt-4 leading-7 text-white/70">{item.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="pricing" className="border-y border-white/10 bg-neutral-950">
        <div className="mx-auto max-w-7xl px-6 py-20 md:px-10">
          <div className="max-w-4xl">
            <p className="text-sm font-medium uppercase tracking-widest text-yellow-400">Take a Seat in the Arena</p>
            <h2 className="mt-4 text-4xl font-semibold md:text-5xl">Choose your coaching path.</h2>
            <p className="mt-5 text-lg leading-8 text-white/70">
              Start with the 30-minute assessment to enter the arena, then choose the deeper coaching and training path that matches your goals, commitment, and budget.
            </p>
          </div>
          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {packages.map((pkg) => (
              <div key={pkg.name} className={`rounded-3xl border p-8 ${pkg.featured ? "border-yellow-600/40 bg-yellow-500/10" : "border-white/10 bg-white/5"}`}>
                {pkg.featured && <div className="inline-flex rounded-full bg-yellow-500 px-3 py-1 text-xs font-medium uppercase tracking-widest text-black">Most popular</div>}
                <h3 className="mt-4 text-2xl font-semibold">{pkg.name}</h3>
                <p className="mt-2 text-sm uppercase tracking-widest text-white/45">{pkg.subtitle}</p>
                <div className="mt-6 text-4xl font-semibold">{pkg.price}</div>
                <div className="mt-6 space-y-3">
                  {pkg.features.map((feature) => (
                    <div key={feature} className="rounded-xl border border-white/10 bg-black/25 px-4 py-3 text-sm leading-6 text-white/80">
                      {feature}
                    </div>
                  ))}
                </div>
                <a href="#apply" className={`mt-8 inline-block w-full rounded-2xl px-6 py-4 text-center font-semibold ${pkg.featured ? "bg-yellow-500 text-black" : "border border-white/15 text-white"}`}>
                  {pkg.name === "Inner World Assessment" ? "Welcome to the Arena" : "Take Your Seat"}
                </a>
              </div>
            ))}
          </div>
          <div className="mt-12 rounded-3xl border border-yellow-600/30 bg-neutral-900 p-6 shadow-2xl">
            <img
              src={photoSet[2].src}
              alt={photoSet[2].alt}
              className="h-[420px] w-full rounded-3xl object-cover"
            />
            <p className="mt-5 max-w-3xl text-lg leading-8 text-white/75">
              The arena is not only physical. It is mental, emotional, and spiritual. The body becomes part of the discipline because embodiment matters.
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-20 md:px-10">
        <div className="max-w-3xl">
          <p className="text-sm font-medium uppercase tracking-widest text-yellow-400">Frequently asked</p>
          <h2 className="mt-4 text-4xl font-semibold md:text-5xl">Before you apply.</h2>
        </div>
        <div className="mt-10 grid gap-4">
          {faqs.map((item) => (
            <div key={item.q} className="rounded-2xl border border-white/10 bg-white/5 p-6">
              <h3 className="text-lg font-semibold">{item.q}</h3>
              <p className="mt-3 leading-7 text-white/70">{item.a}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="apply" className="mx-auto max-w-7xl px-6 pb-20 md:px-10">
        <div className="rounded-3xl border border-yellow-600/30 bg-neutral-950 p-8 md:p-10">
          <div className="grid gap-10 lg:grid-cols-2 lg:items-start">
            <div>
              <p className="text-sm font-medium uppercase tracking-widest text-yellow-400">Apply now</p>
              <h2 className="mt-4 text-4xl font-semibold md:text-5xl">Claim your place in the arena.</h2>
              <p className="mt-5 text-lg leading-8 text-white/70">
                Book the 30-minute Inner World Assessment for a fast entry point, or apply for a deeper coaching container if you are ready for a more committed transformation path.
              </p>
            </div>
            <form className="space-y-4">
              <input type="text" placeholder="Full name" className="w-full rounded-2xl border border-white/10 bg-black px-4 py-4 text-white outline-none placeholder:text-white/30" />
              <input type="email" placeholder="Email address" className="w-full rounded-2xl border border-white/10 bg-black px-4 py-4 text-white outline-none placeholder:text-white/30" />
              <select className="w-full rounded-2xl border border-white/10 bg-black px-4 py-4 text-white outline-none">
                <option>Select desired coaching path</option>
                <option>Inner World Assessment - $97</option>
                <option>Identity Reconstruction - $997</option>
                <option>Inner Dominion - $2500</option>
              </select>
              <textarea rows={5} placeholder="What inner battle are you facing, and what kind of transformation are you ready for?" className="w-full rounded-2xl border border-white/10 bg-black px-4 py-4 text-white outline-none placeholder:text-white/30" />
              <button type="button" className="w-full rounded-2xl bg-yellow-500 px-6 py-4 font-semibold text-black">
                Book Your 30-Minute Assessment
              </button>
              <p className="text-sm leading-6 text-white/50">
                Use Calendly and Stripe for the 30-minute assessment as the Welcome to the Arena entry point, and use the application flow for clients ready to take a seat in the arena through the deeper coaching packages.
              </p>
            </form>
          </div>
        </div>
      </section>
          <footer className="border-t border-white/10 bg-black">
        <div className="mx-auto max-w-7xl px-6 py-8 md:px-10">
          <div className="text-center text-sm uppercase tracking-[0.25em] text-yellow-400">
            Gladiator's Mastermind
          </div>
          <div className="mt-3 text-center text-base text-white/70 md:text-lg">
            Fortify your mind, forge your body, conquer your arena.
          </div>
        </div>
      </footer>
    </div>
  );
}
