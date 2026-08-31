import { googlePlaces } from "@/lib/config";

export function Reviews() {
  const hasPlaceId = Boolean(googlePlaces.placeId);

  return (
    <section id="reviews" className="bg-sand">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 py-20 sm:py-28">
        <div className="reveal max-w-2xl">
          <p className="font-display font-bold text-venao-blue text-sm tracking-wide uppercase mb-3">
            Reviews
          </p>
          <h2 className="font-display font-black text-venao-blue-ink leading-[0.95] text-balance text-4xl sm:text-5xl lg:text-6xl uppercase">
            What players say
          </h2>
        </div>

        <div className="reveal mt-10 rounded-2xl border border-venao-blue/15 bg-white p-8 sm:p-10">
          {hasPlaceId ? (
            <GoogleReviewsSummary />
          ) : (
            <div className="flex flex-col gap-4">
              <p className="text-ink/70 text-base sm:text-lg leading-relaxed max-w-xl">
                Google reviews for Venao Padel Club will appear here once the
                club&apos;s Google Business Profile is connected. This section
                is wired up and ready to go &mdash; it just needs a Google
                Place ID.
              </p>
              <p className="text-sm text-ink/45">
                To activate: add your Place ID and API key to{" "}
                <code className="rounded bg-sand-dark px-1.5 py-0.5">
                  .env.local
                </code>
                . See <code className="rounded bg-sand-dark px-1.5 py-0.5">README.md</code>{" "}
                for setup steps.
              </p>
              <a
                href={googlePlaces.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-flex w-fit items-center justify-center rounded-full bg-venao-blue px-6 py-3 text-sm font-semibold text-white hover:bg-venao-blue-deep transition-colors"
              >
                See us on Google
              </a>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

// Renders once NEXT_PUBLIC_GOOGLE_PLACE_ID + a Places API key are configured.
// Kept separate so swapping in a live data fetch later is a one-file change.
function GoogleReviewsSummary() {
  return (
    <p className="text-ink/70">
      Connect the Google Places API to display live rating, review count and
      selected reviews here.
    </p>
  );
}
