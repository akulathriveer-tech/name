import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { motion } from 'framer-motion';
import axios from 'axios';

const Search = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [vehicleNumber, setVehicleNumber] = useState('');
  const [searchResult, setSearchResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  React.useEffect(() => {
    if (!user || !user._id) {
      navigate('/login?redirect=/search');
    }
  }, [user, navigate]);

  const handleSearch = async (e) => {
    e.preventDefault();
    setError('');
    setSearchResult(null);
    setLoading(true);

    try {
      const { data } = await axios.get(
        `${process.env.REACT_APP_BACKEND_URL}/api/search/vehicle/${encodeURIComponent(vehicleNumber)}`,
        { withCredentials: true }
      );
      setSearchResult(data);
    } catch (err) {
      const detail = err.response?.data?.detail;
      setError(typeof detail === 'string' ? detail : 'User not found with this vehicle number');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-black py-24 px-6">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-[#121214] border border-white/10 rounded-2xl p-8"
        >
          <h2 className="text-3xl font-medium mb-2 tracking-tight">Emergency Blood Group Search</h2>
          <p className="text-[#A1A1A6] mb-8">Search by vehicle number to find blood group information</p>

          <form onSubmit={handleSearch} className="mb-8">
            <div className="flex gap-4">
              <input
                type="text"
                value={vehicleNumber}
                onChange={(e) => setVehicleNumber(e.target.value)}
                placeholder="Enter vehicle number (e.g., TS09AB1234)"
                data-testid="search-vehicle-input"
                className="flex-1 bg-black/50 border border-white/20 focus:border-[#FF3B30] focus:ring-1 focus:ring-[#FF3B30] rounded-lg p-3 text-white outline-none"
                required
              />
              <button
                type="submit"
                disabled={loading}
                data-testid="search-vehicle-button"
                className="px-8 py-3 bg-[#FF3B30] hover:bg-[#E3242B] rounded-full font-medium transition-all disabled:opacity-50"
              >
                {loading ? 'Searching...' : 'Search'}
              </button>
            </div>
          </form>

          {error && (
            <div className="bg-[#FF453A]/10 border border-[#FF453A]/20 rounded-lg p-4 text-[#FF453A]" data-testid="search-error-message">
              {error}
            </div>
          )}

          {searchResult && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-6"
            >
              <div className="bg-[#0A0A0B] p-6 rounded-xl border border-white/10">
                <h3 className="text-2xl font-medium mb-6 text-[#FF3B30]">User Information</h3>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {searchResult.photo && (
                    <div>
                      <img
                        src={searchResult.photo}
                        alt={searchResult.name}
                        className="w-32 h-32 object-cover rounded-lg border border-white/20"
                      />
                    </div>
                  )}
                  
                  <div className="space-y-3">
                    <div>
                      <p className="text-[#A1A1A6] text-sm">Name</p>
                      <p className="text-lg font-medium" data-testid="search-result-name">{searchResult.name}</p>
                    </div>
                    
                    <div>
                      <p className="text-[#A1A1A6] text-sm">Blood Group</p>
                      <p className="text-2xl font-medium text-[#FF3B30]" data-testid="search-result-blood-group">
                        {searchResult.blood_group || 'Not specified'}
                      </p>
                    </div>
                    
                    {searchResult.alt_contact && (
                      <div>
                        <p className="text-[#A1A1A6] text-sm">Alternative Contact</p>
                        <p className="text-lg" data-testid="search-result-alt-contact">{searchResult.alt_contact}</p>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              <div className="bg-[#0A0A0B] p-6 rounded-xl border border-white/10">
                <h4 className="text-xl font-medium mb-4">Vehicle Details</h4>
                <div className="space-y-3">
                  {searchResult.vehicle1_number && (
                    <div className="flex justify-between">
                      <span className="text-[#A1A1A6]">Vehicle 1:</span>
                      <span className="font-medium">
                        {searchResult.vehicle1_name} - {searchResult.vehicle1_number}
                      </span>
                    </div>
                  )}
                  {searchResult.vehicle2_number && (
                    <div className="flex justify-between">
                      <span className="text-[#A1A1A6]">Vehicle 2:</span>
                      <span className="font-medium">
                        {searchResult.vehicle2_name} - {searchResult.vehicle2_number}
                      </span>
                    </div>
                  )}
                  {searchResult.vehicle3_number && (
                    <div className="flex justify-between">
                      <span className="text-[#A1A1A6]">Vehicle 3:</span>
                      <span className="font-medium">
                        {searchResult.vehicle3_name} - {searchResult.vehicle3_number}
                      </span>
                    </div>
                  )}
                </div>
              </div>

              {searchResult.family_members && searchResult.family_members.length > 0 && (
                <div className="bg-[#0A0A0B] p-6 rounded-xl border border-white/10">
                  <h4 className="text-xl font-medium mb-4">Family Members</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {searchResult.family_members.map((member, index) => (
                      <div key={index} className="bg-black/50 p-4 rounded-lg border border-white/10">
                        {member.photo && (
                          <img
                            src={member.photo}
                            alt={member.name}
                            className="w-20 h-20 object-cover rounded-lg mb-3"
                          />
                        )}
                        <p className="font-medium" data-testid={`family-member-${index}-name`}>{member.name}</p>
                        <p className="text-[#FF3B30]" data-testid={`family-member-${index}-blood-group`}>
                          {member.bloodGroup || 'Not specified'}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div className="bg-[#FF9F0A]/10 border border-[#FF9F0A]/20 rounded-lg p-4">
                <p className="text-[#FF9F0A] text-sm">
                  <strong>Disclaimer:</strong> This information is provided for emergency purposes only. MyGaadiNumber is not
                  responsible for the accuracy of this information. Please verify before taking any action.
                </p>
              </div>
            </motion.div>
          )}
        </motion.div>
      </div>
    </div>
  );
};

export default Search;