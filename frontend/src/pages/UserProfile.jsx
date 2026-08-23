import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getUserProfile } from '../api/users';
import CarCard from '../components/CarCard';
import Spinner from '../components/common/Spinner';
import { User, MessageCircle, Calendar } from 'lucide-react';

const UserProfile = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [profile, setProfile] = useState(null);
  const [listings, setListings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const res = await getUserProfile(id);
        if (res.success) {
          setProfile(res.data.user);
          setListings(res.data.listings);
        } else {
          setError(res.message || 'Failed to fetch user profile');
        }
      } catch (err) {
        setError('An error occurred');
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, [id]);

  if (loading) return <Spinner />;
  
  if (error || !profile) return (
    <div className="container" style={{ padding: '4rem 2rem', textAlign: 'center' }}>
      <h2>{error || 'User not found'}</h2>
    </div>
  );

  return (
    <div className="container" style={{ padding: '2rem 1.5rem' }}>
      
      {/* Profile Header */}
      <div style={{ 
        background: '#fff', borderRadius: '12px', padding: '2rem', 
        boxShadow: '0 4px 6px -1px rgba(0,0,0,0.05)', display: 'flex', 
        alignItems: 'center', gap: '2rem', flexWrap: 'wrap', marginBottom: '2rem'
      }}>
        <div style={{ 
          width: '96px', height: '96px', borderRadius: '50%', 
          background: 'var(--color-primary)', display: 'flex', 
          alignItems: 'center', justifyContent: 'center', color: '#fff'
        }}>
          <User size={48} />
        </div>
        
        <div style={{ flex: 1 }}>
          <h1 style={{ fontSize: '2rem', fontWeight: 800, marginBottom: '0.5rem' }}>{profile.name}</h1>
          <div style={{ display: 'flex', gap: '1.5rem', color: 'var(--color-text-secondary)', alignItems: 'center' }}>
            <span style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Calendar size={18} /> Member since {new Date(profile.createdAt).getFullYear()}
            </span>
            <span className="badge badge-info">{listings.length} Active Listings</span>
          </div>
        </div>

        <div>
          <button 
            className="btn btn-primary flex items-center gap-2" 
            onClick={() => navigate('/messages')} 
            style={{ padding: '0.75rem 1.5rem' }}
          >
            <MessageCircle size={18} /> Message Seller
          </button>
        </div>
      </div>

      {/* Listings */}
      <div>
        <h2 style={{ fontSize: '1.5rem', fontWeight: 700, marginBottom: '1.5rem' }}>
          {profile.name.split(' ')[0]}'s Listings
        </h2>
        
        {listings.length > 0 ? (
          <div className="car-grid" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))' }}>
            {listings.map(car => (
              <CarCard key={car._id} car={car} />
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <h3 style={{ marginTop: 0 }}>No active listings</h3>
            <p>This user currently has no cars listed for sale.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default UserProfile;
