import { useState, type FormEvent } from 'react';

export function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail('');
  };

  return (
    <footer className="bg-[#111113] py-14 text-zinc-300">
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-10 border-b border-zinc-800 pb-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <span className="font-display text-2xl font-medium text-white">
              Maybelline New York
            </span>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-zinc-400">
              High-pigment color cosmetics developed in New York since 1915. Dermatologist and
              ophthalmologist verified across inclusive shade ranges.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8 text-sm lg:col-span-3">
            <div>
              <h3 className="text-xs font-semibold tracking-wider text-zinc-400">Navigation</h3>
              <ul className="mt-3 space-y-2">
                <li>
                  <a href="#collection" className="transition-colors hover:text-white">
                    Collection
                  </a>
                </li>
                <li>
                  <a href="#shade-studio" className="transition-colors hover:text-white">
                    Shade Studio
                  </a>
                </li>
                <li>
                  <a href="#formulation" className="transition-colors hover:text-white">
                    Formulation
                  </a>
                </li>
                <li>
                  <a href="#artistry" className="transition-colors hover:text-white">
                    Artistry
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-semibold tracking-wider text-zinc-400">Standards</h3>
              <ul className="mt-3 space-y-2 text-zinc-400">
                <li>Cruelty-Free Verified</li>
                <li>Ophthalmologist Tested</li>
                <li>40+ Shade Calibration</li>
                <li>NYC Studio Heritage</li>
              </ul>
            </div>
          </div>

          <div className="lg:col-span-4">
            <h3 className="text-xs font-semibold tracking-wider text-zinc-400">
              Studio Dispatches
            </h3>
            <p className="mt-2 text-sm text-zinc-400">
              Receive seasonal shade drops and New York runway formulation notes.
            </p>

            {subscribed ? (
              <p className="mt-4 rounded border border-zinc-700 bg-zinc-900 px-3.5 py-2.5 text-xs text-white">
                Subscribed to Maybelline New York studio dispatches.
              </p>
            ) : (
              <form onSubmit={handleSubmit} className="mt-4 flex gap-2">
                <label htmlFor="newsletter-email" className="sr-only">
                  Email address
                </label>
                <input
                  id="newsletter-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  className="h-11 flex-1 rounded-md border border-zinc-700 bg-zinc-900 px-3 text-sm text-white placeholder:text-zinc-500 focus:border-white focus:outline-none"
                />
                <button
                  type="submit"
                  className="inline-flex min-h-[44px] items-center justify-center rounded-md bg-[#C8102E] px-5 py-2 text-xs font-semibold text-white whitespace-nowrap shrink-0 transition-colors hover:bg-[#A00B23]"
                >
                  Join
                </button>
              </form>
            )}
          </div>
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-4 text-xs text-zinc-500 sm:flex-row sm:items-center">
          <p>© 2026 Maybelline New York. All rights reserved.</p>
          <p>
            New York Flagship <span aria-hidden="true">·</span> Hudson Yards Studio
          </p>
        </div>
      </div>
    </footer>
  );
}
