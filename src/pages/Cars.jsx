import React, { useState } from 'react';
import CarCard from '../components/CarCard';
import { carsData } from '../data/CarsData';
import { FaSearch } from 'react-icons/fa';

// Cars page - displays all cars with search and filter functionality
const Cars = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedFuel, setSelectedFuel] = useState('All');

  // Get unique fuel types for filter
  const fuelTypes = ['All', ...new Set(carsData.map(car => car.fuel))];

  // Filter cars based on search and fuel type
  const filteredCars = carsData.filter(car => {
    const matchesSearch = car.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFuel = selectedFuel === 'All' || car.fuel === selectedFuel;
    return matchesSearch && matchesFuel;
  });

  return (
    <div className="cars-page">
      <div className="cars-hero">
        <h1>Our Premium Fleet</h1>
        <p>Choose from our collection of luxury and performance vehicles</p>
      </div>
      
      <div className="container">
        {/* Search and Filter Section */}
        <div className="search-filter">
          <div className="search-box">
            <FaSearch className="search-icon" />
            <input
              type="text"
              placeholder="Search by car name..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          
          <div className="filter-box">
            <label>Fuel Type:</label>
            <select value={selectedFuel} onChange={(e) => setSelectedFuel(e.target.value)}>
              {fuelTypes.map(fuel => (
                <option key={fuel} value={fuel}>{fuel}</option>
              ))}
            </select>
          </div>
        </div>
        
        {/* Results Count */}
        <p className="results-count">Found {filteredCars.length} cars</p>
        
        {/* Cars Grid */}
        <div className="cars-grid">
          {filteredCars.map(car => (
            <CarCard key={car.id} car={car} />
          ))}
        </div>
        
        {/* No Results Message */}
        {filteredCars.length === 0 && (
          <div className="no-results">
            <h3>No cars found</h3>
            <p>Try adjusting your search or filter criteria</p>
          </div>
        )}
      </div>

      <style>{`
        .cars-page {
          min-height: calc(100vh - 200px);
        }
        .cars-hero {
          background: linear-gradient(135deg, #1a1a2e 0%, #16213e 100%);
          color: white;
          text-align: center;
          padding: 4rem 2rem;
          margin-bottom: 2rem;
        }
        .cars-hero h1 {
          font-size: 2.5rem;
          margin-bottom: 1rem;
        }
        .search-filter {
          display: flex;
          justify-content: space-between;
          align-items: center;
          flex-wrap: wrap;
          gap: 1rem;
          margin-bottom: 1rem;
        }
        .search-box {
          flex: 1;
          position: relative;
        }
        .search-box input {
          width: 100%;
          padding: 12px 40px;
          border: 2px solid #ddd;
          border-radius: 30px;
          font-size: 1rem;
        }
        .search-icon {
          position: absolute;
          left: 15px;
          top: 50%;
          transform: translateY(-50%);
          color: #999;
        }
        .filter-box {
          display: flex;
          align-items: center;
          gap: 10px;
        }
        .filter-box select {
          padding: 10px 20px;
          border: 2px solid #ddd;
          border-radius: 30px;
          background: white;
          cursor: pointer;
        }
        .results-count {
          color: #666;
          margin-bottom: 2rem;
          padding-bottom: 1rem;
          border-bottom: 1px solid #eee;
        }
        .cars-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
          gap: 2rem;
        }
        .no-results {
          text-align: center;
          padding: 4rem;
          color: #666;
        }
        @media (max-width: 768px) {
          .search-filter {
            flex-direction: column;
          }
          .search-box {
            width: 100%;
          }
          .filter-box {
            width: 100%;
            justify-content: space-between;
          }
          .cars-hero h1 {
            font-size: 1.8rem;
          }
        }
      `}</style>
    </div>
  );
};

export default Cars;