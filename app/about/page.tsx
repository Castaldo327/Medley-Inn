import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { Leaf, Heart, MapPin, Calendar, Award, Users } from 'lucide-react';

export const metadata: Metadata = {
  title: 'About Us',
  description:
    'Learn the story behind our lovingly restored 1847 Maine farmhouse inn. Meet your hosts and discover what makes a stay with us truly special.',
};

const VALUES = [
  {
    icon: Heart,
    title: 'Genuine Hospitality',
    description:
      'We greet every guest by name and treat every stay as if it were our own family visiting.',
  },
  {
    icon: Leaf,
    title: 'Rooted in Maine',
    description:
      'Local ingredients, local craftsmanship, and deep ties to the community around us.',
  },
  {
    icon: Award,
    title: 'Attention to Detail',
    description:
      'From hand-pressed linens to fresh-cut flowers, we believe the small things matter most.',
  },
  {
    icon: Users,
    title: 'A Personal Touch',
    description:
      'No front desk, no key cards. Just a warm welcome, real conversation, and a home-cooked breakfast.',
  },
];

const MILESTONES = [
  { year: '1847', event: 'The house is built by the original famil or some shit propably around this itme' },
  { year: '1939', event: 'Wolrd War Two' },
  { year: '2026', event: 'We discover the property and fall in love with its story' },
  { year: '2027', event: 'The inn opens its doors and welcomes its first guests' },
];

export default function AboutPage() {
  return (
    <>
      {/* Page header */}
      <div className="page-header">
        <div className="container-site">
          <span className="eyebrow" style={{ color: 'var(--color-gold-light)' }}>
            Our Story
          </span>
          <h1 className="mt-2 mb-3">About the Inn</h1>
          <p
            className="font-serif max-w-xl mx-auto leading-relaxed"
            style={{ color: 'rgba(245,240,232,0.75)' }}
          >
            A lovingly restored Maine farmhouse inn. Warm hospitality, farm-fresh breakfasts, and an unforgettable New England experience.
            feels like coming home.
          </p>
        </div>
      </div>

      {/* Story section */}
      <section className="section bg-[var(--color-cream)]">
        <div className="container-site">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            {/* Image */}
            <div className="relative aspect-[4/5] rounded-2xl overflow-hidden shadow-[var(--shadow-warm-xl)]">
              <Image
                src="/images/gallery/IMG_1181.jpg"
                alt=""
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[rgba(44,30,18,0.3)] to-transparent" />
            </div>

            {/* Content */}
            <div>
              <span className="eyebrow">The Beginning</span>
              <h2 className="font-display text-[var(--color-bark)] mb-5">
                How It All Started
              </h2>
              <div className="space-y-5">
                <p className="font-serif text-[var(--color-bark-light)] leading-relaxed">
                  some sappy stuff.
                </p>
                <p className="font-serif text-[var(--color-bark-light)] leading-relaxed">
                 more sappy stuff.
                </p>
                <p className="font-serif text-[var(--color-stone)] leading-relaxed">
                  blah blah blah.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section bg-[var(--color-parchment)]" aria-labelledby="values-heading">
        <div className="container-site">
          <div className="text-center mb-12">
            <span className="eyebrow">What We Believe</span>
            <h2 id="values-heading" className="font-display text-[var(--color-bark)]">
              More Than a Place to Sleep
            </h2>
            <p className="font-serif text-[var(--color-stone)] mt-3 max-w-xl mx-auto leading-relaxed">
              We believe a great inn isn't defined by thread counts or star ratings
              — it's defined by how it makes you feel.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {VALUES.map(({ icon: Icon, title, description }) => (
              <div
                key={title}
                className="bg-white rounded-xl p-7 shadow-[var(--shadow-warm)] hover:shadow-[var(--shadow-warm-lg)] transition-shadow duration-300 text-center"
              >
                <div className="w-12 h-12 rounded-full bg-[rgba(122,140,110,0.12)] flex items-center justify-center mx-auto mb-5">
                  <Icon size={22} strokeWidth={1.5} className="text-[var(--color-sage)]" />
                </div>
                <h3 className="font-display text-xl text-[var(--color-bark)] mb-2">
                  {title}
                </h3>
                <p className="font-sans text-sm text-[var(--color-stone)] leading-relaxed">
                  {description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="section bg-[var(--color-cream)]" aria-labelledby="timeline-heading">
        <div className="container-site">
          <div className="max-w-2xl mx-auto">
            <div className="text-center mb-12">
              <span className="eyebrow">Our Journey</span>
              <h2 id="timeline-heading" className="font-display text-[var(--color-bark)]">
                From Farmhouse to Inn
              </h2>
            </div>

            <div className="space-y-0">
              {MILESTONES.map(({ year, event }, i) => (
                <div key={year} className="flex gap-6 items-start">
                  {/* Year */}
                  <div className="shrink-0 w-20 text-right">
                    <span className="font-display text-xl text-[var(--color-bark)]">
                      {year}
                    </span>
                  </div>

                  {/* Line + dot */}
                  <div className="flex flex-col items-center">
                    <div className="w-3 h-3 rounded-full bg-[var(--color-sage)] border-2 border-[var(--color-cream)] shadow-sm" />
                    {i < MILESTONES.length - 1 && (
                      <div className="w-px flex-1 bg-[var(--color-parchment-dark)] min-h-[3rem]" />
                    )}
                  </div>

                  {/* Event */}
                  <div className="pb-8 flex-1">
                    <p className="font-serif text-[var(--color-bark-light)] leading-relaxed">
                      {event}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Location + Map placeholder */}
      <section className="section bg-[var(--color-parchment)]">
        <div className="container-site">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="eyebrow">The Location</span>
              <h2 className="font-display text-[var(--color-bark)] mb-5">
                In the Heart of Linconsville
              </h2>
              <p className="font-serif text-[var(--color-bark-light)] leading-relaxed mb-4">
                Nestled on a quiet country lane just minutes from Linconsville village,
                we're perfectly positioned between the mountain and the meadow.
                Close enough for morning errands, remote enough to hear nothing
                but birdsong.
              </p>
              <div className="space-y-3 mb-8">
                {[
                  '12 minutes to Camden Snow Bowl',
                  '20 minutes to Camden village center',
                  '2.4 miles to the nearest hiking trailhead',
                  '1.5 hours from Portland International Airport',
                ].map((item) => (
                  <div key={item} className="flex items-center gap-3">
                    <MapPin size={14} className="text-[var(--color-sage)] shrink-0" />
                    <span className="font-sans text-sm text-[var(--color-bark-light)]">
                      {item}
                    </span>
                  </div>
                ))}
              </div>
              <Link href="/things-to-do" className="btn btn-secondary">
                Explore Things To Do
              </Link>
            </div>

            {/* Map placeholder */}
            <div className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-[var(--color-parchment-dark)] shadow-[var(--shadow-warm)]">
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  <MapPin size={32} className="text-[var(--color-stone)] mx-auto mb-3" />
                  <p className="font-sans text-sm text-[var(--color-stone)]">
                    Interactive map coming soon
                  </p>
                  <a
                    href="https://maps.google.com/?q=Linconsville+Maine"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-sans text-xs text-[var(--color-sage)] hover:text-[var(--color-sage-dark)] underline underline-offset-2 mt-2 inline-block"
                  >
                    View on Google Maps
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="py-16 bg-[var(--color-bark)] relative overflow-hidden">
        <div
          className="absolute inset-0 pointer-events-none"
          aria-hidden="true"
          style={{
            background:
              'radial-gradient(ellipse at 50% 0%, rgba(196,151,58,0.12) 0%, transparent 65%)',
          }}
        />
        <div className="container-site relative text-center">
          <span
            className="font-sans text-[0.65rem] font-600 tracking-[0.2em] uppercase mb-3 block"
            style={{ color: 'var(--color-gold-light)' }}
          >
            Come Stay With Us
          </span>
          <h2 className="font-display text-[var(--color-cream)] mb-4">
            Your Room Is Waiting
          </h2>
          <p
            className="font-serif max-w-md mx-auto mb-8 leading-relaxed"
            style={{ color: 'rgba(245,240,232,0.7)' }}
          >
            Six unique rooms, each with its own story. Book direct for the best
            rate and a personal welcome.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/rooms" className="btn btn-gold btn-lg">
              View Rooms &amp; Book
            </Link>
            <Link href="/contact" className="btn btn-ghost">
              Get in Touch
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
