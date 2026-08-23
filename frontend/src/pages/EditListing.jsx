import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { getSellerCarById, updateCarListing } from '../api/cars';
import Input from '../components/common/Input';
import Button from '../components/common/Button';
import Spinner from '../components/common/Spinner';
import { Car, DollarSign, Calendar, Gauge, MapPin, AlignLeft, Image as ImageIcon, AlertCircle } from 'lucide-react';

const EditListing = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [formData, setFormData] = useState({
    brand: '',
    model: '',
    manufacturingYear: '',
    price: '',
    mileage: '',
    engineType: '',
    fuelType: 'Petrol',
    transmission: 'Automatic',
    location: '',
    description: '',
    imageUrl: ''
  });

  useEffect(() => {
    const fetchCar = async () => {
      try {
        const res = await getSellerCarById(id);
        if (res.success) {
          const car = res.data;
          setFormData({
            brand: car.brand || '',
            model: car.model || '',
            manufacturingYear: car.manufacturingYear || '',
            price: car.price || '',
            mileage: car.mileage || '',
            engineType: car.engineType || '',
            fuelType: car.fuelType || 'Petrol',
            transmission: car.transmission || 'Automatic',
            location: car.location || '',
            description: car.description || '',
            imageUrl: car.images && car.images.length > 0 ? car.images[0] : ''
          });
        } else {
          setError('Failed to fetch listing details');
        }
      } catch (err) {
        setError(err.message || 'Error loading listing');
      } finally {
        setLoading(false);
      }
    };
    fetchCar();
  }, [id]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    
    // Basic validation
    if (!formData.brand || !formData.model || !formData.price || !formData.manufacturingYear || !formData.description || !formData.engineType || !formData.imageUrl) {
      setError('Please fill out all required fields.');
      return;
    }

    setSaving(true);
    try {
      const payload = {
        ...formData,
        price: Number(formData.price),
        manufacturingYear: Number(formData.manufacturingYear),
        mileage: Number(formData.mileage),
        images: formData.imageUrl ? [formData.imageUrl] : []
      };

      const res = await updateCarListing(id, payload);
      
      if (res.success) {
        navigate('/dashboard');
      } else {
        setError(res.message || 'Failed to update listing');
      }
    } catch (err) {
      setError(err.message || 'An error occurred while updating the listing');
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return <div className="container" style={{ padding: '5rem 0' }}><Spinner /></div>;
  }

  return (
    <div className="container" style={{ padding: '3rem 1.5rem', maxWidth: '800px' }}>
      <div style={{ marginBottom: '2rem' }}>
        <h1 style={{ fontSize: '2rem', fontWeight: 800, marginBottom: '0.5rem' }}>Edit Listing</h1>
        <p style={{ color: 'var(--color-text-secondary)' }}>Update the details of your car listing below.</p>
      </div>

      {error && (
        <div className="alert alert-error mb-4">
          <AlertCircle size={18} />
          <span>{error}</span>
        </div>
      )}

      <form onSubmit={handleSubmit} className="auth-form-wrapper" style={{ maxWidth: '100%', padding: '2rem' }}>
        
        <h3 style={{ fontSize: '1.25rem', fontWeight: 600, marginBottom: '1rem', borderBottom: '1px solid var(--color-border)', paddingBottom: '0.5rem' }}>Basic Information</h3>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
          <Input label="Brand *" id="brand" name="brand" required placeholder="e.g. Toyota" value={formData.brand} onChange={handleChange} icon={Car} />
          <Input label="Model *" id="model" name="model" required placeholder="e.g. Camry" value={formData.model} onChange={handleChange} icon={Car} />
        </div>
        
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
          <Input label="Year *" id="manufacturingYear" name="manufacturingYear" type="number" required placeholder="e.g. 2021" value={formData.manufacturingYear} onChange={handleChange} icon={Calendar} />
          <Input label="Price ($) *" id="price" name="price" type="number" required placeholder="e.g. 25000" value={formData.price} onChange={handleChange} icon={DollarSign} />
        </div>

        <h3 style={{ fontSize: '1.25rem', fontWeight: 600, marginBottom: '1rem', marginTop: '2rem', borderBottom: '1px solid var(--color-border)', paddingBottom: '0.5rem' }}>Vehicle Details</h3>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
          <Input label="Mileage (mi)" id="mileage" name="mileage" type="number" placeholder="e.g. 15000" value={formData.mileage} onChange={handleChange} icon={Gauge} />
          <Input label="Engine Type *" id="engineType" name="engineType" required placeholder="e.g. V6, 4-Cylinder" value={formData.engineType} onChange={handleChange} icon={Car} />
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1rem' }}>
          <div className="form-group">
            <label className="form-label">Fuel Type</label>
            <select name="fuelType" className="form-input" value={formData.fuelType} onChange={handleChange}>
              <option value="Petrol">Petrol</option>
              <option value="Diesel">Diesel</option>
              <option value="Electric">Electric</option>
              <option value="Hybrid">Hybrid</option>
            </select>
          </div>
          <div className="form-group">
            <label className="form-label">Transmission</label>
            <select name="transmission" className="form-input" value={formData.transmission} onChange={handleChange}>
              <option value="Automatic">Automatic</option>
              <option value="Manual">Manual</option>
            </select>
          </div>
        </div>

        <h3 style={{ fontSize: '1.25rem', fontWeight: 600, marginBottom: '1rem', marginTop: '2rem', borderBottom: '1px solid var(--color-border)', paddingBottom: '0.5rem' }}>Additional Info</h3>
        <Input label="Location" id="location" name="location" placeholder="e.g. New York, NY" value={formData.location} onChange={handleChange} icon={MapPin} />

        <div className="form-group">
          <label className="form-label">Description *</label>
          <div className="input-wrapper">
            <span className="input-icon" style={{ top: '1rem' }}><AlignLeft size={18} /></span>
            <textarea 
              name="description" 
              className="form-input" 
              rows="4" 
              required
              placeholder="Describe your car's condition, features, etc."
              value={formData.description}
              onChange={handleChange}
              style={{ paddingLeft: '2.5rem', resize: 'vertical' }}
            />
          </div>
        </div>

        <Input label="Image URL *" id="imageUrl" name="imageUrl" required placeholder="https://example.com/image.jpg" value={formData.imageUrl} onChange={handleChange} icon={ImageIcon} />

        <div style={{ marginTop: '2rem', display: 'flex', gap: '1rem' }}>
          <Button type="button" variant="outline" onClick={() => navigate('/dashboard')} style={{ flex: 1 }}>
            Cancel
          </Button>
          <Button type="submit" variant="primary" style={{ flex: 2 }} disabled={saving}>
            {saving ? 'Saving...' : 'Update Listing'}
          </Button>
        </div>
      </form>
    </div>
  );
};

export default EditListing;
