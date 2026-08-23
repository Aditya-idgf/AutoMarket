import React, { useState } from 'react';
import { MapPin, Gauge, Fuel, Settings } from 'lucide-react';
import CarModal from './CarModal';

const CarCard = ({ car, isOwner, onEdit, onDelete }) => {
  const [showModal, setShowModal] = useState(false);
  
  const imageUrl = car.images && car.images.length > 0
    ? car.images[0]
    : `https://images.unsplash.com/photo-1494976388531-d1058494cdd8?auto=format&fit=crop&q=80&w=600`;

  return (
    <>
    <div className="car-card" onClick={() => setShowModal(true)} style={{ cursor: 'pointer' }}>
      <div className="car-card-img">
        <img src={imageUrl} alt={`${car.brand} ${car.model}`} loading="lazy" />
      </div>

      <div className="car-card-body">
        <div className="car-card-header">
          <div>
            <div className="car-card-title">{car.brand} {car.model}</div>
            <div className="car-card-year">{car.manufacturingYear}</div>
          </div>
          <div className="car-card-price">${car.price?.toLocaleString()}</div>
        </div>

        <div className="car-card-specs">
          <span className="car-spec"><Gauge size={14} /> {car.mileage?.toLocaleString()} mi</span>
          <span className="car-spec"><Fuel size={14} /> {car.fuelType}</span>
          <span className="car-spec"><Settings size={14} /> {car.transmission}</span>
        </div>
      </div>

      <div className="car-card-footer">
        <span className="car-card-location"><MapPin size={14} /> {car.location}</span>
        <span className={`badge ${car.status === 'available' ? 'badge-success' : 'badge-warning'}`}>
          {car.status}
        </span>
      </div>
      
      {isOwner && (
        <div style={{ padding: '0.75rem 1rem', borderTop: '1px solid var(--color-border)', display: 'flex', gap: '0.5rem' }} onClick={e => e.stopPropagation()}>
          <button onClick={() => onEdit && onEdit(car._id)} className="btn btn-outline btn-sm" style={{ flex: 1, padding: '0.4rem' }}>Edit</button>
          <button onClick={() => {
            if (window.confirm('Are you sure you want to delete this listing?')) {
              onDelete && onDelete(car._id);
            }
          }} className="btn btn-outline btn-sm" style={{ flex: 1, padding: '0.4rem', color: '#dc2626', borderColor: '#fca5a5' }}>Delete</button>
        </div>
      )}
    </div>
    
    {showModal && <CarModal car={car} onClose={() => setShowModal(false)} />}
    </>
  );
};

export default CarCard;
