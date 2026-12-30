import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowRight,
  Award,
  Compass,
  HeartHandshake,
  MapPin,
  ShieldCheck,
  Sparkles,
  Car,
  Wallet,
  Palmtree,
  Binoculars,
  Landmark,
  Mountain,
  Heart,
  Droplets,
  BookOpen,
} from 'lucide-react';
import { useSite } from '../context/SiteContext';
import { apiRequest } from '../utils/api';
import { assetUrl } from '../utils/assets';
import SeoHead from '../components/SeoHead';
import TourCard from '../components/TourCard';
import DestinationCard from '../components/DestinationCard';
import ReviewsCarousel from '../components/ReviewsCarousel';
import AnimatedCounter from '../components/AnimatedCounter';

gsap.registerPlugin(ScrollTrigger);

const WHY_CHOOSE_ITEMS = [
  {
    icon: Compass,
    title: 'Local Sri Lankan Travel Experts',
    desc: 'Born and rooted in Moragalla, our guides share insider routes, sacred traditions, and hidden coastal coves beyond standard guidebooks.',
  },
  {
    icon: Sparkles,
    title: 'Personalised Travel Experiences',
    desc: 'Every itinerary is privately tailored around your pace, interests, dining tastes, and preferred boutique or luxury sanctuaries.',
  },
  {
    icon: Car,
    title: 'Comfortable Transportation',
    desc: 'Travel effortlessly in modern air-conditioned sedans, SUVs, and luxury coaches driven by licensed, attentive chauffeur-guides.',
  },
  {
    icon: Wallet,
    title: 'Affordable Tour Packages',
    desc: 'Transparent local pricing with zero hidden commissions — delivering five-star value across boutique, 4-star, and luxury stays.',
  },
  {
    icon: ShieldCheck,
    title: 'Professional Service',
    desc: '24/7 personal WhatsApp concierge support from airport arrival to farewell drop-off, ensuring calm peace of mind throughout.',
  },
  {
    icon: HeartHandshake,
    title: 'Unforgettable Memories',
    desc: 'From dawn climbs at Sigiriya to sunset walks on Moragalla Beach, every moment is curated to stay with you forever.',
  },
];

const EXPERIENCES = [
  {
    title: 'Beach Holidays',
    desc: 'Calm turquoise reefs in Moragalla, golden Bentota sands, and whale-rich southern bays in Mirissa.',
    image: '/images/moragalla.webp',
    icon: Palmtree,
    link: '/tours?category=Beach+Holidays',
  },
  {
    title: 'Wildlife Safaris',
    desc: 'Track elusive Sri Lankan leopards in Yala and witness gentle Asian elephant herds across Udawalawe.',
    image: '/images/yala-leopard.webp',
    icon: Binoculars,
    link: '/tours?category=Wildlife+Safaris',
  },
  {
    title: 'Cultural Experiences',
    desc: 'Sacred evening rituals in Kandy, timeless spice gardens, and vibrant island heritage ceremonies.',
    image: '/images/kandy.webp',
    icon: Landmark,
    link: '/tours?category=Cultural+%26+Wildlife',
  },
  {
    title: 'Adventure Tours',
    desc: 'White-water rafting in Kitulgala, sunrise hikes up Pidurangala, and misty ridge treks in Ella.',
    image: '/images/kitulgala.webp',
    icon: Mountain,
    link: '/tours?category=Nature+%26+Adventure',
  },
  {
    title: 'Honeymoon Packages',
    desc: 'Cliffside oceanfront villas in Bentota, candlelit tea estates, and bespoke romantic island retreats.',
    image: '/images/bentota-resort.webp',
    icon: Heart,
    link: '/tours?category=Honeymoon+Packages',
  },
  {
    title: 'Nature and Waterfalls',
    desc: 'Emerald tea hills in Nuwara Eliya, cloud forests, and thundering cascades at Ravana and Diyaluma Falls.',
    image: '/images/diyaluma-falls.webp',
    icon: Droplets,
    link: '/tours?category=Nature+%26+Adventure',
  },
  {
    title: 'Historical Tours',
    desc: 'Ascend the 5th-century Lion Rock of Sigiriya, Polonnaruwa ruins, and 17th-century Galle Dutch Fort.',
    image: '/images/galle.webp',
    icon: BookOpen,
    link: '/tours?category=Island+Round+Tours',
  },
];

export default function Home() {
  const { settings, tours, destinations } = useSite();
  const [approvedReviews, setApprovedReviews] = useState([]);
  const pageRef = useRef(null);

  useEffect(() => {
    apiRequest('/reviews')
      .then((res) => Array.isArray(res) && setApprovedReviews(res))
      .catch(() => {});
  }, []);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.from('.hero-stagger', {
        y: 32,
        opacity: 0,
        duration: 0.85,
        stagger: 0.12,
        ease: 'power3.out',
        clearProps: 'opacity,transform',
      });

      gsap.to('.hero-bg-zoom', {
        scale: 1.12,
        ease: 'none',
        scrollTrigger: {
          trigger: '.hero-section',
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });
    }, pageRef);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.utils.toArray('.gsap-reveal').forEach((el) => {
        gsap.from(el, {
          y: 26,
          opacity: 0,
          duration: 0.75,
          immediateRender: false,
          clearProps: 'opacity,transform',
          ease: 'power3.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 92%',
            once: true,
          },
        });
      });
      ScrollTrigger.refresh();
    }, pageRef);

    return () => ctx.revert();
  }, [tours.length, destinations.length]);

  const popularTours = tours.slice(0, 6);
  const popularDestinations = destinations.slice(0, 10);

  const avgRating =
    approvedReviews.length > 0
      ? (
          approvedReviews.reduce((sum, r) => sum + r.rating, 0) / approvedReviews.length
        ).toFixed(1)
      : null;

  const agencySchema = {
    '@context': 'https://schema.org',
    '@type': ['TravelAgency', 'LocalBusiness'],
    name: settings.company_name || 'Serene Srilanka Tours',
    description: settings.company_description,
    url: window.location.origin,
    telephone: '+94 770 121 900',
    email: settings.email,
    image: `${window.location.origin}/images/moragalla-hero.webp`,
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Beach Road, Moragalla',
      addressLocality: 'Beruwala',
      addressRegion: 'Western Province',
      postalCode: '12070',
      addressCountry: 'LK',
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: 6.4626,
      longitude: 79.9857,
    },
    ...(approvedReviews.length >= 2 && avgRating
      ? {
          aggregateRating: {
            '@type': 'AggregateRating',
            ratingValue: avgRating,
            reviewCount: approvedReviews.length,
          },
        }
      : {}),
  };

  return (
    <div ref={pageRef}>
      <SeoHead
        title={settings.seo_home_title}
        description={settings.seo_home_description}
        keywords="Sri Lanka Tours, Sri Lanka Travel Agency, Sri Lanka Holiday Packages, Sri Lanka Private Tours, Moragalla Sri Lanka Tours, Bentota Tours, Sri Lanka Round Tours"
        canonicalPath="/"
        ogImage={settings.hero_image_url}
        schemaData={agencySchema}
      />

      {/* A. PREMIUM HERO SECTION */}
      <section
        className="hero-section"
        style={{
          position: 'relative',
          minHeight: '100vh',
          display: 'flex',
          alignItems: 'center',
          paddingTop: 'calc(var(--nav-height) + 2rem)',
          paddingBottom: '4.5rem',
          overflow: 'hidden',
        }}
      >
        <img
          src={assetUrl(settings.hero_image_url || '/images/moragalla-hero.webp')}
          alt="Golden tropical beach of Moragalla and Bentota in Sri Lanka"
          className="hero-bg-zoom"
          style={{
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            transform: 'scale(1.03)',
          }}
        />
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background:
              'linear-gradient(105deg, rgba(8,8,8,0.92) 0%, rgba(8,8,8,0.68) 48%, rgba(8,8,8,0.38) 100%), linear-gradient(to top, rgba(8,8,8,0.98) 0%, transparent 45%)',
          }}
        />

        <div className="container" style={{ position: 'relative', zIndex: 2 }}>
          <div style={{ maxWidth: '780px' }}>
            <div className="hero-stagger">
              <span className="gold-pill" style={{ marginBottom: '1.3rem', backdropFilter: 'blur(8px)' }}>
                <MapPin size={14} /> Moragalla &bull; Bentota &bull; Sri Lanka
              </span>
            </div>

            <h1
              className="hero-stagger"
              style={{
                fontFamily: 'var(--font-serif)',
                fontSize: 'clamp(2.45rem, 5.8vw, 4.7rem)',
                fontWeight: 700,
                lineHeight: 1.08,
                color: '#FFFFFF',
                textShadow: '0 8px 32px rgba(0,0,0,0.6)',
              }}
            >
              {settings.hero_heading || 'Discover Sri Lanka. Experience the Extraordinary.'}
            </h1>

            <p
              className="hero-stagger"
              style={{
                fontSize: 'clamp(1.02rem, 1.5vw, 1.25rem)',
                color: '#E5E2DA',
                marginTop: '1.35rem',
                maxWidth: '640px',
                lineHeight: 1.7,
              }}
            >
              {settings.hero_subheading ||
                'Explore breathtaking destinations, unforgettable adventures, and authentic Sri Lankan experiences with Serene Srilanka Tours.'}
            </p>

            <div
              className="hero-stagger"
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                gap: '1rem',
                marginTop: '2.2rem',
              }}
            >
              <Link to="/tours" className="btn btn-gold">
                Explore Our Tours <ArrowRight size={17} />
              </Link>
              <Link to="/book-now" className="btn btn-outline-gold" style={{ backdropFilter: 'blur(6px)' }}>
                Book Your Journey
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* B. WELCOME SECTION */}
      <section className="section section-elevated">
        <div className="container">
          <div className="grid-2" style={{ alignItems: 'center', gap: '3.25rem' }}>
            <div className="gsap-reveal">
              <span className="eyebrow">Authentic Island Hospitality</span>
              <h2 className="section-heading">
                {settings.welcome_heading || 'Welcome to Serene Srilanka Tours'}
              </h2>
              <p style={{ color: 'var(--text-muted)', marginTop: '1.25rem', lineHeight: 1.8 }}>
                {settings.welcome_text}
              </p>
              <p style={{ color: 'var(--text-muted)', marginTop: '1rem', lineHeight: 1.8 }}>
                Whether you dream of watching wild leopards cross golden trails in Yala, sipping pure
                Ceylon highland tea above emerald valleys, exploring 2,500-year-old kingdoms, or unwinding
                along Moragalla’s tranquil reef-sheltered shoreline, we craft every detail with warmth,
                safety, and genuine Sri Lankan grace.
              </p>

              {/* Animated Counters */}
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(3, 1fr)',
                  gap: '1rem',
                  marginTop: '2rem',
                  paddingTop: '1.75rem',
                  borderTop: '1px solid rgba(255, 196, 0, 0.2)',
                }}
              >
                <div>
                  <p style={{ fontFamily: 'var(--font-serif)', fontSize: '2.1rem', color: 'var(--gold)', fontWeight: 700 }}>
                    <AnimatedCounter target={15} suffix="+" />
                  </p>
                  <p style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>Years Local Expertise</p>
                </div>
                <div>
                  <p style={{ fontFamily: 'var(--font-serif)', fontSize: '2.1rem', color: 'var(--gold)', fontWeight: 700 }}>
                    <AnimatedCounter target={100} suffix="%" />
                  </p>
                  <p style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>Private Tailored Tours</p>
                </div>
                <div>
                  <p style={{ fontFamily: 'var(--font-serif)', fontSize: '2.1rem', color: 'var(--gold)', fontWeight: 700 }}>
                    <AnimatedCounter target={25} suffix="+" />
                  </p>
                  <p style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>Iconic Destinations</p>
                </div>
              </div>
            </div>

            <div className="gsap-reveal" style={{ position: 'relative' }}>
              <div
                style={{
                  borderRadius: 'var(--radius-xl)',
                  overflow: 'hidden',
                  border: '1px solid var(--gold-border)',
                  boxShadow: 'var(--shadow-card)',
                  aspectRatio: '4 / 3',
                }}
              >
                <img
                  src={assetUrl('/images/moragalla.webp')}
                  alt="Moragalla Beach calm tropical reef waters in Sri Lanka"
                  loading="lazy"
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
              </div>
              <div
                style={{
                  position: 'absolute',
                  bottom: '-1.2rem',
                  left: '1.5rem',
                  background: '#080808',
                  border: '1px solid var(--gold)',
                  borderRadius: 'var(--radius-md)',
                  padding: '0.9rem 1.25rem',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.75rem',
                  boxShadow: 'var(--shadow-gold)',
                }}
              >
                <Award size={26} color="#FFC400" />
                <div>
                  <p style={{ fontWeight: 700, fontSize: '0.92rem' }}>Moragalla Local Specialists</p>
                  <p style={{ fontSize: '0.76rem', color: 'var(--gold)' }}>
                    Sri Lanka Licensed Chauffeur Guides
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* C. POPULAR TOURS */}
      <section className="section section-dark">
        <div className="container">
          <div className="section-header-center gsap-reveal">
            <span className="eyebrow">Curated Journeys</span>
            <h2 className="section-heading">
              Signature Sri Lanka <span className="gold-accent">Tour Packages</span>
            </h2>
            <p className="section-subtitle">
              Handcrafted private round tours, cultural discoveries, wildlife safaris, and coastal
              retreats — customisable to your preferred dates and hotel tier.
            </p>
          </div>

          <div className="grid-3">
            {popularTours.map((tour) => (
              <TourCard key={tour.id} tour={tour} />
            ))}
          </div>

          <div style={{ textAlign: 'center', marginTop: '3rem' }}>
            <Link to="/tours" className="btn btn-outline-gold">
              View All Sri Lanka Tours <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* D. POPULAR SRI LANKAN DESTINATIONS */}
      <section className="section section-elevated">
        <div className="container">
          <div className="section-header-center gsap-reveal">
            <span className="eyebrow">Explore The Pearl Of The Indian Ocean</span>
            <h2 className="section-heading">
              Popular Sri Lankan <span className="gold-accent">Destinations</span>
            </h2>
            <p className="section-subtitle">
              From ancient sky fortresses and misty Ceylon tea valleys to reef-sheltered beaches in
              Moragalla and leopard sanctuaries in Yala.
            </p>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(265px, 1fr))',
              gap: '1.5rem',
            }}
          >
            {popularDestinations.map((dest) => (
              <DestinationCard key={dest.id} destination={dest} />
            ))}
          </div>

          <div style={{ textAlign: 'center', marginTop: '3rem' }}>
            <Link to="/destinations" className="btn btn-outline-gold">
              Explore All Destinations <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* E. WHY CHOOSE US */}
      <section className="section section-dark">
        <div className="container">
          <div className="section-header-center gsap-reveal">
            <span className="eyebrow">The Serene Standard</span>
            <h2 className="section-heading">
              Why Travel With <span className="gold-accent">Serene Srilanka Tours</span>
            </h2>
            <p className="section-subtitle">
              Every journey is delivered with personal care from our coastal headquarters in Moragalla.
            </p>
          </div>

          <div className="grid-3">
            {WHY_CHOOSE_ITEMS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="luxury-card gsap-reveal"
                  style={{
                    padding: '2rem',
                    background: 'linear-gradient(160deg, #161616 0%, #0d0d0d 100%)',
                  }}
                >
                  <div
                    style={{
                      width: '54px',
                      height: '54px',
                      borderRadius: '14px',
                      background: 'rgba(255, 196, 0, 0.12)',
                      border: '1px solid var(--gold-border)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: 'var(--gold)',
                      marginBottom: '1.25rem',
                    }}
                  >
                    <Icon size={25} />
                  </div>
                  <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.3rem', marginBottom: '0.6rem' }}>
                    {item.title}
                  </h3>
                  <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', lineHeight: 1.7 }}>
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* F. EXPERIENCES SECTION */}
      <section className="section section-elevated">
        <div className="container">
          <div className="section-header-center gsap-reveal">
            <span className="eyebrow">Tailored Travel Styles</span>
            <h2 className="section-heading">
              Unforgettable Island <span className="gold-accent">Experiences</span>
            </h2>
            <p className="section-subtitle">
              Select the travel mood that inspires you most — or blend several into one private Sri Lanka tour.
            </p>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))',
              gap: '1.5rem',
            }}
          >
            {EXPERIENCES.map((exp) => {
              const Icon = exp.icon;
              return (
                <Link
                  key={exp.title}
                  to={exp.link}
                  className="luxury-card exp-card"
                  style={{ position: 'relative', minHeight: '290px', display: 'flex', alignItems: 'flex-end' }}
                >
                  <img
                    src={assetUrl(exp.image)}
                    alt={`${exp.title} in Sri Lanka`}
                    loading="lazy"
                    className="exp-card-img"
                    style={{
                      position: 'absolute',
                      inset: 0,
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                      transition: 'transform 0.65s cubic-bezier(0.22, 1, 0.36, 1)',
                    }}
                  />
                  <div
                    style={{
                      position: 'absolute',
                      inset: 0,
                      background:
                        'linear-gradient(to top, rgba(8,8,8,0.96) 0%, rgba(8,8,8,0.52) 55%, rgba(8,8,8,0.2) 100%)',
                    }}
                  />
                  <div style={{ position: 'relative', zIndex: 2, padding: '1.6rem' }}>
                    <div
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        width: '40px',
                        height: '40px',
                        borderRadius: '10px',
                        background: 'var(--gold)',
                        color: 'var(--black)',
                        marginBottom: '0.85rem',
                      }}
                    >
                      <Icon size={20} />
                    </div>
                    <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.42rem', marginBottom: '0.4rem' }}>
                      {exp.title}
                    </h3>
                    <p style={{ fontSize: '0.86rem', color: '#D4D4D4', lineHeight: 1.55 }}>{exp.desc}</p>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
        <style>{`
          .exp-card:hover .exp-card-img {
            transform: scale(1.08);
          }
        `}</style>
      </section>

      {/* G. CUSTOMER REVIEWS */}
      <ReviewsCarousel />

      {/* H. CALL TO ACTION */}
      <section
        className="section"
        style={{
          position: 'relative',
          overflow: 'hidden',
          background: '#080808',
        }}
      >
        <img
          src={assetUrl('/images/ella.webp')}
          alt="Ella Nine Arch Bridge scenic Sri Lanka landscape"
          loading="lazy"
          style={{
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            opacity: 0.3,
          }}
        />
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background:
              'radial-gradient(circle at center, rgba(255,196,0,0.16) 0%, rgba(8,8,8,0.92) 72%)',
          }}
        />
        <div className="container" style={{ position: 'relative', zIndex: 2, textAlign: 'center' }}>
          <span className="eyebrow" style={{ justifyContent: 'center' }}>
            Bespoke Sri Lanka Travel
          </span>
          <h2
            className="section-heading"
            style={{ fontSize: 'clamp(2.2rem, 4.5vw, 3.6rem)', maxWidth: '780px', margin: '0 auto' }}
          >
            {settings.cta_heading || 'Your Sri Lankan Adventure Starts Here!'}
          </h2>
          <p
            className="section-subtitle"
            style={{ margin: '1rem auto 2.2rem', maxWidth: '600px' }}
          >
            Tell us your travel dates and dream highlights — our Moragalla concierge team will craft a
            custom itinerary with swift WhatsApp support.
          </p>
          <Link to="/book-now" className="btn btn-gold">
            Book Your Dream Tour <ArrowRight size={17} />
          </Link>
        </div>
      </section>
    </div>
  );
}
