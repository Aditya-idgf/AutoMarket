import React, { useState, useEffect, useRef } from 'react';
import { getCars } from '../api/cars';
import CarCard from '../components/CarCard';
import Spinner from '../components/common/Spinner';
import Button from '../components/common/Button';
import { Search, SlidersHorizontal, Car, X } from 'lucide-react';

const Listings = () => {
  const [cars, setCars] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [error, setError] = useState('');
  const [totalCars, setTotalCars] = useState(0);
  const [page, setPage] = useState(1);

  // Filters
  const [search, setSearch] = useState('');
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');
  const [brand, setBrand] = useState('');
  const [age, setAge] = useState('');
  const [fuelType, setFuelType] = useState('');
  const [transmission, setTransmission] = useState('');
  const [sort, setSort] = useState('');
  const isFirstRender = useRef(true);

  const fetchCars = async (overrideFilters, isLoadMore = false) => {
    if (isLoadMore) {
      setLoadingMore(true);
    } else {
      setLoading(true);
    }
    setError('');
    try {
      const filters = overrideFilters || { search, minPrice, maxPrice, brand, age, fuelType, transmission, sort };
      
      const currentPage = isLoadMore ? page + 1 : 1;
      const cleanFilters = { limit: 10, page: currentPage };
      
      Object.entries(filters).forEach(([key, val]) => {
        if (val) cleanFilters[key] = val;
      });
      
      const res = await getCars(cleanFilters);
      if (res.success) {
        if (isLoadMore) {
          setCars(prev => [...prev, ...res.data.cars]);
          setPage(currentPage);
        } else {
          setCars(res.data.cars);
          setPage(1);
        }
        setTotalCars(res.data.totalCars);
      }
    } catch (err) {
      setError(err.message || 'Failed to fetch car listings. Please make sure the backend is running.');
    } finally {
      setLoading(false);
      setLoadingMore(false);
    }
  };

  useEffect(() => {
    fetchCars();
  }, []);

  const handleFilterSubmit = (e) => {
    e.preventDefault();
    fetchCars();
  };

  const handleClearFilters = () => {
    setSearch('');
    setMinPrice('');
    setMaxPrice('');
    setBrand('');
    setAge('');
    setFuelType('');
    setTransmission('');
    setSort('');
    fetchCars({});
  };

  const hasActiveFilters = search || minPrice || maxPrice || brand || age || fuelType || transmission;

  return (
    <div className="container">
      <div className="listings-layout">
        {/* Sidebar */}
        <aside className="filter-sidebar">
          <div className="filter-card">
            <h2 className="filter-title"><SlidersHorizontal size={18} /> Filters</h2>

            <form onSubmit={handleFilterSubmit}>
              {/* Search */}
              <div className="form-group">
                <label className="form-label">Search</label>
                <div className="search-input-group">
                  <input
                    type="text"
                    placeholder="Brand, model..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                  />
                  <button type="submit"><Search size={18} /></button>
                </div>
              </div>

              <div className="filter-divider" />

              {/* Brand */}
              <div className="form-group">
                <label className="form-label">Brand</label>
                <input className="form-input" placeholder="e.g. Toyota" value={brand} onChange={(e) => setBrand(e.target.value)} />
              </div>

              {/* Price */}
              <div className="form-group">
                <label className="form-label">Price Range</label>
                <div className="flex gap-2">
                  <input className="form-input" type="number" placeholder="Min $" value={minPrice} onChange={(e) => setMinPrice(e.target.value)} />
                  <input className="form-input" type="number" placeholder="Max $" value={maxPrice} onChange={(e) => setMaxPrice(e.target.value)} />
                </div>
              </div>

              {/* Age */}
              <div className="form-group">
                <label className="form-label">Car Age</label>
                <select className="form-input" value={age} onChange={(e) => setAge(e.target.value)}>
                  <option value="">Any</option>
                  <option value="<1 year">Under 1 Year</option>
                  <option value="<2 years">Under 2 Years</option>
                  <option value="<5 years">Under 5 Years</option>
                  <option value="<10 years">Under 10 Years</option>
                  <option value=">10 years">Over 10 Years</option>
                </select>
              </div>

              <div className="filter-divider" />

              {/* Fuel */}
              <div className="form-group">
                <label className="form-label">Fuel Type</label>
                <select className="form-input" value={fuelType} onChange={(e) => setFuelType(e.target.value)}>
                  <option value="">Any</option>
                  <option value="Petrol">Petrol</option>
                  <option value="Diesel">Diesel</option>
                  <option value="Electric">Electric</option>
                  <option value="Hybrid">Hybrid</option>
                </select>
              </div>

              {/* Transmission */}
              <div className="form-group">
                <label className="form-label">Transmission</label>
                <select className="form-input" value={transmission} onChange={(e) => setTransmission(e.target.value)}>
                  <option value="">Any</option>
                  <option value="Automatic">Automatic</option>
                  <option value="Manual">Manual</option>
                </select>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', marginTop: '1.25rem' }}>
                <Button type="submit" variant="primary">Apply Filters</Button>
                {hasActiveFilters && (
                  <Button type="button" variant="ghost" onClick={handleClearFilters}><X size={14} /> Clear All</Button>
                )}
              </div>
            </form>
          </div>
        </aside>

        {/* Main */}
        <main>
          <div className="listings-header">
            <div>
              <h1 style={{ fontSize: '1.5rem', fontWeight: 800 }}>Available Cars</h1>
              <p style={{ color: 'var(--color-text-muted)', fontSize: '0.9rem' }}>
                {totalCars > 0 ? `${totalCars} vehicle${totalCars !== 1 ? 's' : ''} found` : 'Searching...'}
              </p>
            </div>
            <select
              className="form-input"
              style={{ width: 'auto', minWidth: '180px' }}
              value={sort}
              onChange={(e) => { setSort(e.target.value); setTimeout(() => fetchCars({ search, minPrice, maxPrice, brand, age, fuelType, transmission, sort: e.target.value }), 0); }}
            >
              <option value="">Sort: Default</option>
              <option value="price_asc">Price: Low to High</option>
              <option value="price_desc">Price: High to Low</option>
              <option value="newest">Year: Newest First</option>
              <option value="oldest">Year: Oldest First</option>
            </select>
          </div>

          {error && (
            <div className="alert alert-error mb-4">
              <span>{error}</span>
            </div>
          )}

          {loading && !loadingMore ? (
            <Spinner />
          ) : cars.length > 0 ? (
            <>
              <div className="car-grid">
                {cars.map(car => (
                  <CarCard key={car._id} car={car} />
                ))}
              </div>
              {cars.length < totalCars && (
                <div style={{ width: '100%', display: 'flex', justifyContent: 'center', marginTop: '2rem' }}>
                  <Button 
                    variant="outline" 
                    onClick={() => fetchCars(null, true)}
                    disabled={loadingMore}
                  >
                    {loadingMore ? 'Loading...' : 'Load More Cars'}
                  </Button>
                </div>
              )}
            </>
          ) : (
            <div className="empty-state">
              <Car size={48} />
              <h3>No cars found</h3>
              <p>Try adjusting your filters or search criteria</p>
              {hasActiveFilters && (
                <Button variant="outline" size="sm" onClick={handleClearFilters} style={{ marginTop: '1rem' }}>
                  Reset Filters
                </Button>
              )}
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

export default Listings;
