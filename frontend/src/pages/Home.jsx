import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getCars } from '../api/cars';
import CarCard from '../components/CarCard';
import Spinner from '../components/common/Spinner';
import { ShieldCheck, Search, Users, Handshake, ArrowRight, Car } from 'lucide-react';

const Home = () => {
  const [featuredCars, setFeaturedCars] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchFeatured = async () => {
      try {
        const res = await getCars({ limit: 4, sort: 'newest' });
        if (res.success) {
          setFeaturedCars(res.data.cars);
        }
      } catch (error) {
        console.error('Failed to fetch featured cars', error);
      } finally {
        setLoading(false);
      }
    };
    fetchFeatured();
  }, []);

  return (
    <div>
      {/* Hero */}
      <section className="hero">
        <div className="container">
          <div className="hero-content">
            <h1 className="hero-title">Find the Car That's Right for You</h1>
            <p className="hero-subtitle">
              Discover quality vehicles from trusted sellers and find your next car with confidence. Browse thousands of listings at the best prices.
            </p>
            <div className="hero-actions">
              <Link to="/listings">
                <button className="btn btn-primary btn-lg"><Search size={18} /> Browse Cars</button>
              </Link>
              <Link to="/signup">
                <button className="btn btn-outline btn-lg"><Car size={18} /> Sell Your Car</button>
              </Link>
            </div>
            <div className="hero-stats">
              <div>
                <div className="hero-stat-value">10K+</div>
                <div className="hero-stat-label">Cars Listed</div>
              </div>
              <div>
                <div className="hero-stat-value">5K+</div>
                <div className="hero-stat-label">Happy Sellers</div>
              </div>
              <div>
                <div className="hero-stat-value">15K+</div>
                <div className="hero-stat-label">Cars Sold</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Cars */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Featured Vehicles</h2>
            <p className="section-subtitle">Explore our latest car listings from trusted sellers</p>
          </div>

          {loading ? (
            <Spinner />
          ) : featuredCars.length > 0 ? (
            <div className="car-grid" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(270px, 1fr))' }}>
              {featuredCars.map(car => (
                <CarCard key={car._id} car={car} />
              ))}
            </div>
          ) : (
            <p className="text-center" style={{ color: 'var(--color-text-muted)' }}>
              No cars available right now. Check back soon!
            </p>
          )}

          <div className="text-center mt-6">
            <Link to="/listings">
              <button className="btn btn-outline">
                View All Listings <ArrowRight size={16} />
              </button>
            </Link>
          </div>
        </div>
      </section>

      {/* Why AutoMarket */}
      <section className="section" style={{ background: 'var(--color-surface)', borderTop: '1px solid var(--color-border)', borderBottom: '1px solid var(--color-border)' }}>
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Why AutoMarket?</h2>
            <p className="section-subtitle">We make buying and selling cars simple, safe, and transparent</p>
          </div>

          <div className="feature-grid">
            <div className="feature-card">
              <div className="feature-icon"><ShieldCheck size={24} /></div>
              <h3 className="feature-title">Verified Listings</h3>
              <p className="feature-desc">Every listing is reviewed to ensure accuracy and trustworthiness.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon"><Search size={24} /></div>
              <h3 className="feature-title">Easy Search</h3>
              <p className="feature-desc">Filter by price, brand, year, and more to find your perfect match.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon"><Users size={24} /></div>
              <h3 className="feature-title">Trusted Sellers</h3>
              <p className="feature-desc">Connect directly with verified sellers for a safe buying experience.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon"><Handshake size={24} /></div>
              <h3 className="feature-title">Secure Deals</h3>
              <p className="feature-desc">Our platform ensures transparency at every step of the process.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section">
        <div className="container">
          <div className="cta-banner">
            <h2>Ready to Find Your Next Car?</h2>
            <p>Join thousands of satisfied buyers and sellers on AutoMarket today.</p>
            <div className="flex justify-center gap-3">
              <Link to="/signup"><button className="btn btn-primary">Get Started</button></Link>
              <Link to="/listings"><button className="btn btn-outline">Browse Cars</button></Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
