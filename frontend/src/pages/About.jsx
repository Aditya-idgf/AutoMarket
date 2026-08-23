import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, Search, Tag, Users, ArrowRight } from 'lucide-react';

const About = () => {
  return (
    <div>
      <section className="page-hero">
        <div className="container">
          <h1>About AutoMarket</h1>
          <p>Your trusted platform for buying and selling quality vehicles since 2024.</p>
        </div>
      </section>

      {/* Mission */}
      <section className="section">
        <div className="container" style={{ maxWidth: '720px' }}>
          <h2 className="section-title text-center mb-4">Our Mission</h2>
          <p style={{ color: 'var(--color-text-secondary)', textAlign: 'center', lineHeight: 1.8, fontSize: '1.05rem' }}>
            At AutoMarket, we believe everyone deserves a seamless car buying and selling experience. We connect buyers with verified sellers, providing powerful search tools, transparent listings, and a secure platform you can trust.
          </p>
        </div>
      </section>

      {/* Buyer / Seller Benefits */}
      <section className="section" style={{ background: 'var(--color-surface)', borderTop: '1px solid var(--color-border)', borderBottom: '1px solid var(--color-border)' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
            <div className="card card-body" style={{ padding: '2rem' }}>
              <h3 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '1rem' }}>For Buyers</h3>
              <ul style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                {['Browse thousands of verified listings', 'Filter by price, brand, year, and more', 'Save favourite cars to your dashboard', 'Connect directly with sellers'].map((item, i) => (
                  <li key={i} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--color-text-secondary)', fontSize: '0.95rem' }}>
                    <ShieldCheck size={16} style={{ color: 'var(--color-success)', flexShrink: 0 }} />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="card card-body" style={{ padding: '2rem' }}>
              <h3 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '1rem' }}>For Sellers</h3>
              <ul style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                {['List your vehicles in minutes', 'Reach thousands of potential buyers', 'Manage inventory from your dashboard', 'Mark listings as sold when complete'].map((item, i) => (
                  <li key={i} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--color-text-secondary)', fontSize: '0.95rem' }}>
                    <ShieldCheck size={16} style={{ color: 'var(--color-success)', flexShrink: 0 }} />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="section">
        <div className="container">
          <div className="feature-grid">
            {[
              { icon: Search, value: '10K+', label: 'Cars Listed' },
              { icon: Users, value: '5K+', label: 'Active Users' },
              { icon: Tag, value: '15K+', label: 'Cars Sold' },
              { icon: ShieldCheck, value: '99%', label: 'Satisfaction' },
            ].map((stat, i) => (
              <div className="feature-card" key={i}>
                <div className="feature-icon"><stat.icon size={24} /></div>
                <h3 style={{ fontSize: '1.75rem', fontWeight: 800 }}>{stat.value}</h3>
                <p className="feature-desc">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="cta-banner">
            <h2>Join the AutoMarket Community</h2>
            <p>Start buying or selling cars today with confidence.</p>
            <Link to="/signup">
              <button className="btn btn-primary">Get Started <ArrowRight size={16} /></button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
