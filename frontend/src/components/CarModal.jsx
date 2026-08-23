import React, { useEffect, useState, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { X, MapPin, Gauge, Fuel, Settings, Calendar, User, Heart } from 'lucide-react';
import { sendMessage } from '../api/messages';
import { getFavourites, addFavourite, removeFavourite } from '../api/cars';

const CarModal = ({ car, onClose }) => {
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();
  const [messaging, setMessaging] = useState(false);
  const [messageText, setMessageText] = useState('');
  const [sending, setSending] = useState(false);
  const [isSaved, setIsSaved] = useState(false);
  const [checkingSave, setCheckingSave] = useState(true);

  // Lock scroll
  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, []);

  useEffect(() => {
    if (user) {
      getFavourites().then(res => {
        if (res.success) {
          setIsSaved(res.data.some(c => c._id === car._id));
        }
        setCheckingSave(false);
      });
    } else {
      setCheckingSave(false);
    }
  }, [user, car._id]);

  const handleToggleSave = async () => {
    if (!user) return alert('Please log in to save cars');
    try {
      if (isSaved) {
        const res = await removeFavourite(car._id);
        if (res.success) setIsSaved(false);
      } else {
        const res = await addFavourite(car._id);
        if (res.success) setIsSaved(true);
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleMessageSubmit = async (e) => {
    e.preventDefault();
    if (!messageText.trim()) return;
    setSending(true);
    try {
      const res = await sendMessage({
        receiverId: car.seller._id,
        listingId: car._id,
        content: messageText
      });
      if (res.success) {
        navigate('/messages'); // redirect to messages to see the conversation
      } else {
        alert(res.message || 'Failed to send message');
      }
    } catch (err) {
      alert('An error occurred');
    } finally {
      setSending(false);
    }
  };

  if (!car) return null;

  const imageUrl = car.images && car.images.length > 0 
    ? car.images[0] 
    : 'https://images.unsplash.com/photo-1494976388531-d1058494cdd8?auto=format&fit=crop&q=80&w=600';

  return (
    <div className="modal-backdrop" onClick={onClose} style={{
      position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
      backgroundColor: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(4px)',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      zIndex: 9999, padding: '1rem'
    }}>
      <div className="modal-content" onClick={e => e.stopPropagation()} style={{
        backgroundColor: '#fff', borderRadius: '12px', width: '100%', maxWidth: '900px',
        maxHeight: '90vh', overflowY: 'auto', display: 'flex', flexDirection: 'column'
      }}>
        <div style={{ position: 'relative' }}>
          <img src={imageUrl} alt={car.model} style={{ width: '100%', height: '350px', objectFit: 'cover' }} />
          <button onClick={onClose} style={{
            position: 'absolute', top: '1rem', right: '1rem', background: '#fff',
            border: 'none', borderRadius: '50%', width: '36px', height: '36px',
            display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer',
            boxShadow: '0 2px 8px rgba(0,0,0,0.2)'
          }}>
            <X size={20} />
          </button>
        </div>

        <div style={{ padding: '2rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1.5rem' }}>
            <div>
              <h2 style={{ fontSize: '2rem', fontWeight: 800, color: 'var(--color-text-main)' }}>{car.brand} {car.model}</h2>
              <div style={{ display: 'flex', gap: '1rem', color: 'var(--color-text-secondary)', marginTop: '0.5rem', flexWrap: 'wrap' }}>
                <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}><Calendar size={16} /> {car.manufacturingYear}</span>
                <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}><Gauge size={16} /> {car.mileage?.toLocaleString()} mi</span>
                <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}><Fuel size={16} /> {car.fuelType}</span>
                <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}><Settings size={16} /> {car.transmission}</span>
                <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}><MapPin size={16} /> {car.location}</span>
              </div>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '0.5rem' }}>
              <div style={{ fontSize: '2rem', fontWeight: 800, color: 'var(--color-primary)' }}>
                ${car.price?.toLocaleString()}
              </div>
              {!checkingSave && user?._id !== car.seller?._id && (
                <button 
                  onClick={handleToggleSave} 
                  className={`btn btn-sm ${isSaved ? 'btn-primary' : 'btn-outline'}`}
                  style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}
                >
                  <Heart size={16} fill={isSaved ? '#fff' : 'none'} /> {isSaved ? 'Saved' : 'Save'}
                </button>
              )}
            </div>
          </div>

          <div style={{ marginBottom: '2rem' }}>
            <h3 style={{ fontSize: '1.2rem', fontWeight: 600, marginBottom: '0.75rem', borderBottom: '1px solid var(--color-border)', paddingBottom: '0.5rem' }}>Description</h3>
            <p style={{ color: 'var(--color-text-secondary)', lineHeight: '1.6', whiteSpace: 'pre-wrap' }}>
              {car.description}
            </p>
          </div>

          {car.seller && (
            <div style={{ background: 'var(--color-bg-secondary)', padding: '1.5rem', borderRadius: '8px' }}>
              <h3 style={{ fontSize: '1.1rem', fontWeight: 600, marginBottom: '1rem' }}>Seller Information</h3>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                  <div style={{ width: '48px', height: '48px', background: 'var(--color-primary)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff' }}>
                    <User size={24} />
                  </div>
                  <div>
                    <div style={{ fontWeight: 600, fontSize: '1.1rem' }}>{car.seller.name}</div>
                    <div style={{ color: 'var(--color-text-muted)', fontSize: '0.9rem' }}>Verified Seller</div>
                  </div>
                </div>
                
                <div style={{ display: 'flex', gap: '0.75rem' }}>
                  {user?._id !== car.seller._id ? (
                    <>
                      <button onClick={() => navigate(`/profile/${car.seller._id}`)} className="btn btn-outline">
                        View Profile
                      </button>
                      <button onClick={() => setMessaging(!messaging)} className="btn btn-primary">
                        Message Seller
                      </button>
                    </>
                  ) : (
                    <span className="badge badge-info">This is your listing</span>
                  )}
                </div>
              </div>

              {messaging && (
                <div style={{ marginTop: '1.5rem', borderTop: '1px solid var(--color-border)', paddingTop: '1.5rem' }}>
                  <form onSubmit={handleMessageSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    <textarea 
                      className="form-input" 
                      rows="3" 
                      placeholder={`Send a message to ${car.seller.name} about this ${car.brand}...`}
                      value={messageText}
                      onChange={e => setMessageText(e.target.value)}
                      required
                    />
                    <button type="submit" className="btn btn-primary" style={{ alignSelf: 'flex-end' }} disabled={sending}>
                      {sending ? 'Sending...' : 'Send Message'}
                    </button>
                  </form>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CarModal;
