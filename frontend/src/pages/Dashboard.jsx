import React, { useContext, useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { getCars, getFavourites, getSellerCars, deleteCarListing } from '../api/cars';
import CarCard from '../components/CarCard';
import Spinner from '../components/common/Spinner';
import { Car, Heart, ShoppingBag, ArrowRight, Package, Plus } from 'lucide-react';

const Dashboard = () => {
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();
  
  // Data for 'user' role
  const [savedCars, setSavedCars] = useState([]);
  const [myListings, setMyListings] = useState([]);
  
  const [stats, setStats] = useState({ available: 0, total: 0 });
  const [loading, setLoading] = useState(true);

  // Toggle for user role to switch tabs
  const [activeTab, setActiveTab] = useState('saved');

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        if (user.role === 'user') {
          // Fetch both Favourites and My Listings safely
          const results = await Promise.allSettled([
            getFavourites(),
            getSellerCars()
          ]);
          
          const favRes = results[0];
          const myRes = results[1];

          if (favRes.status === 'fulfilled' && favRes.value.success) {
            setSavedCars(favRes.value.data);
          } else {
            console.error('Failed to load favourites', favRes.reason);
          }
          
          if (myRes.status === 'fulfilled' && myRes.value.success) {
            setMyListings(myRes.value.data);
          } else {
            console.error('Failed to load my listings', myRes.reason);
          }

        } else if (user.role === 'admin') {
          const carsRes = await getCars({ limit: 1 });
          if (carsRes.success) setStats({ available: carsRes.data.totalCars, total: carsRes.data.totalCars });
        }
      } catch (error) {
        console.error('Failed to fetch dashboard data', error);
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, [user.role]);

  const handleDeleteListing = async (carId) => {
    try {
      const res = await deleteCarListing(carId);
      if (res.success) {
        setMyListings(prev => prev.filter(car => car._id !== carId));
      } else {
        alert(res.message || 'Failed to delete listing');
      }
    } catch (error) {
      console.error('Delete failed:', error);
      alert('An error occurred while deleting the listing.');
    }
  };

  const dashboardCards = () => {
    if (user.role === 'user') {
      const activeListings = myListings.filter(c => c.status === 'available').length;
      return [
        { icon: Heart, label: 'Saved Cars', value: savedCars.length, color: '#fce7f3', iconColor: '#db2777' },
        { icon: Package, label: 'My Listings', value: myListings.length, color: '#dbeafe', iconColor: '#2563eb' },
        { icon: Car, label: 'Active Listings', value: activeListings, color: '#ecfdf5', iconColor: '#059669' },
      ];
    }
    return [
      { icon: Car, label: 'Total Cars', value: stats.total, color: '#dbeafe', iconColor: '#2563eb' },
      { icon: ShoppingBag, label: 'My Role', value: 'Admin', color: '#fce7f3', iconColor: '#db2777' },
    ];
  };

  const currentDisplayCars = activeTab === 'saved' ? savedCars : myListings;

  return (
    <div>
      {/* Header */}
      <div className="dashboard-header">
        <div className="container flex justify-between items-center">
          <div>
            <h1 className="dashboard-welcome">Welcome back, {user.name}!</h1>
            <p className="dashboard-role">
              {user.role === 'user' ? 'Manage your saved cars and listings in one place.' :
               'Manage users, listings, and platform activity.'}
            </p>
          </div>
          <div style={{ textAlign: 'right', fontSize: '0.85rem', color: 'var(--color-text-muted)' }}>
            <p>{user.email}</p>
            <span className="badge badge-info mt-2" style={{ textTransform: 'capitalize' }}>{user.role}</span>
          </div>
        </div>
      </div>

      <div className="container" style={{ padding: '2rem 1.5rem' }}>
        {/* Stats Cards */}
        <div className="dashboard-cards">
          {dashboardCards().map((card, i) => (
            <div className="dash-card" key={i}>
              <div className="dash-card-icon" style={{ background: card.color }}>
                <card.icon size={22} style={{ color: card.iconColor }} />
              </div>
              <div className="dash-card-value">{card.value}</div>
              <div className="dash-card-label">{card.label}</div>
            </div>
          ))}
        </div>

        {/* Content Tabs */}
        {user.role === 'user' && (
          <div className="dashboard-tabs">
            <button 
              className={`tab-btn ${activeTab === 'saved' ? 'active' : ''}`}
              onClick={() => setActiveTab('saved')}
            >
              Saved Cars
            </button>
            <button 
              className={`tab-btn ${activeTab === 'listings' ? 'active' : ''}`}
              onClick={() => setActiveTab('listings')}
            >
              My Listings
            </button>
          </div>
        )}
        
        <div className="flex justify-between items-center mb-4">
          <h2 style={{ fontSize: '1.25rem', fontWeight: 700 }}>
            {user.role === 'user' 
              ? (activeTab === 'saved' ? 'Your Saved Cars' : 'Your Listings') 
              : 'Quick Actions'}
          </h2>
          
          {user.role === 'user' && activeTab === 'listings' ? (
            <Link to="/create-listing" className="btn btn-primary btn-sm flex items-center gap-2">
              <Plus size={16} /> Create Listing
            </Link>
          ) : (
            <Link to="/listings" className="btn btn-outline btn-sm flex items-center gap-2">
              Browse Cars <ArrowRight size={14} />
            </Link>
          )}
        </div>

        {loading ? (
          <Spinner />
        ) : currentDisplayCars.length > 0 ? (
          <div className="car-grid" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(270px, 1fr))' }}>
            {currentDisplayCars.map(car => (
              <CarCard 
                key={car._id} 
                car={car} 
                isOwner={activeTab === 'listings'} 
                onDelete={handleDeleteListing}
                onEdit={(id) => navigate(`/edit-listing/${id}`)}
              />
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <Car size={48} />
            <h3>{activeTab === 'saved' ? 'No saved cars yet' : 'No listings yet'}</h3>
            <p>
              {activeTab === 'saved' 
                ? 'Browse available cars and save your favourites here.' 
                : 'Start listing your cars to reach thousands of buyers.'}
            </p>
            {activeTab === 'saved' ? (
              <Link to="/listings" className="btn btn-primary btn-sm mt-4">
                Browse Cars
              </Link>
            ) : (
              <Link to="/create-listing" className="btn btn-primary btn-sm mt-4 flex items-center gap-2" style={{ margin: '1rem auto', width: 'fit-content', display: 'inline-flex' }}>
                <Plus size={16} /> Create Listing
              </Link>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
