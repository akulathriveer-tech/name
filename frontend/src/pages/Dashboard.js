import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { motion } from 'framer-motion';
import axios from 'axios';

const BLOOD_GROUPS = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-', 'Fill Later'];

const Dashboard = () => {
  const { user, updateUser } = useAuth();
  const navigate = useNavigate();
  const [isEditing, setIsEditing] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [walletBalance, setWalletBalance] = useState(0);
  const [showWithdrawal, setShowWithdrawal] = useState(false);
  const [upiId, setUpiId] = useState('');
  const [withdrawAmount, setWithdrawAmount] = useState('');

  const [formData, setFormData] = useState({
    name: '',
    photo: '',
    bloodGroup: '',
    altContact: '',
    vehicle1Name: '',
    vehicle1Number: '',
    vehicle2Name: '',
    vehicle2Number: '',
    vehicle3Name: '',
    vehicle3Number: '',
    familyMembers: [],
  });

  useEffect(() => {
    if (!user || !user._id) {
      navigate('/login');
    } else if (!user.is_registered) {
      navigate('/register-details');
    } else {
      setFormData({
        name: user.name || '',
        photo: user.photo || '',
        bloodGroup: user.blood_group || '',
        altContact: user.alt_contact || '',
        vehicle1Name: user.vehicle1_name || '',
        vehicle1Number: user.vehicle1_number || '',
        vehicle2Name: user.vehicle2_name || '',
        vehicle2Number: user.vehicle2_number || '',
        vehicle3Name: user.vehicle3_name || '',
        vehicle3Number: user.vehicle3_number || '',
        familyMembers: user.family_members || [],
      });
      fetchWalletBalance();
    }
  }, [user, navigate]);

  const fetchWalletBalance = async () => {
    try {
      const { data } = await axios.get(
        `${process.env.REACT_APP_BACKEND_URL}/api/wallet/balance`,
        { withCredentials: true }
      );
      setWalletBalance(data.balance);
    } catch (err) {
      console.error('Failed to fetch wallet balance');
    }
  };

  const handlePhotoUpload = async (e, isFamilyMember = false, index = null) => {
    const file = e.target.files[0];
    if (!file) return;

    const uploadFormData = new FormData();
    uploadFormData.append('photo', file);

    try {
      const { data } = await axios.post(
        `${process.env.REACT_APP_BACKEND_URL}/api/profile/upload-photo`,
        uploadFormData,
        { withCredentials: true }
      );

      if (isFamilyMember && index !== null) {
        const updatedFamily = [...formData.familyMembers];
        updatedFamily[index].photo = data.photo_url;
        setFormData({ ...formData, familyMembers: updatedFamily });
      } else {
        setFormData({ ...formData, photo: data.photo_url });
      }
    } catch (err) {
      setError('Failed to upload photo');
    }
  };

  const handleUpdate = async () => {
    setLoading(true);
    setError('');
    setSuccess('');

    try {
      const updateFormData = new FormData();
      updateFormData.append('name', formData.name);
      updateFormData.append('photo', formData.photo);
      updateFormData.append('blood_group', formData.bloodGroup);
      updateFormData.append('alt_contact', formData.altContact);
      updateFormData.append('vehicle1_name', formData.vehicle1Name);
      updateFormData.append('vehicle1_number', formData.vehicle1Number);
      updateFormData.append('vehicle2_name', formData.vehicle2Name);
      updateFormData.append('vehicle2_number', formData.vehicle2Number);
      updateFormData.append('vehicle3_name', formData.vehicle3Name);
      updateFormData.append('vehicle3_number', formData.vehicle3Number);
      updateFormData.append('family_members', JSON.stringify(formData.familyMembers));

      const { data } = await axios.put(
        `${process.env.REACT_APP_BACKEND_URL}/api/profile/update`,
        updateFormData,
        { withCredentials: true }
      );

      updateUser(data);
      setSuccess('Profile updated successfully!');
      setIsEditing(false);
    } catch (err) {
      setError('Failed to update profile');
    } finally {
      setLoading(false);
    }
  };

  const handleWithdrawal = async () => {
    if (walletBalance < 100) {
      setError('Minimum withdrawal amount is ₹100');
      return;
    }

    if (!upiId) {
      setError('Please enter your UPI ID');
      return;
    }

    setLoading(true);
    setError('');

    try {
      await axios.post(
        `${process.env.REACT_APP_BACKEND_URL}/api/wallet/withdraw`,
        { upi_id: upiId, amount: parseFloat(withdrawAmount) || walletBalance },
        { withCredentials: true }
      );

      setSuccess('Withdrawal request submitted! You will receive payment manually.');
      setShowWithdrawal(false);
      setUpiId('');
      setWithdrawAmount('');
      fetchWalletBalance();
    } catch (err) {
      const detail = err.response?.data?.detail;
      setError(typeof detail === 'string' ? detail : 'Withdrawal failed');
    } finally {
      setLoading(false);
    }
  };

  const addFamilyMember = () => {
    if (formData.familyMembers.length < 3) {
      setFormData({
        ...formData,
        familyMembers: [...formData.familyMembers, { name: '', bloodGroup: '', photo: '' }],
      });
    }
  };

  const removeFamilyMember = (index) => {
    const updated = formData.familyMembers.filter((_, i) => i !== index);
    setFormData({ ...formData, familyMembers: updated });
  };

  const updateFamilyMember = (index, field, value) => {
    const updated = [...formData.familyMembers];
    updated[index][field] = value;
    setFormData({ ...formData, familyMembers: updated });
  };

  return (
    <div className="min-h-screen bg-black py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <div className="bg-[#121214] border border-white/10 rounded-2xl p-8">
              <div className="flex justify-between items-center mb-8">
                <h2 className="text-3xl font-medium">My Profile</h2>
                {!isEditing ? (
                  <button
                    onClick={() => setIsEditing(true)}
                    data-testid="edit-profile-button"
                    className="px-6 py-2.5 bg-[#FF3B30] hover:bg-[#E3242B] rounded-full text-sm font-medium"
                  >
                    Edit Profile
                  </button>
                ) : (
                  <div className="flex gap-3">
                    <button
                      onClick={() => setIsEditing(false)}
                      data-testid="cancel-edit-button"
                      className="px-6 py-2.5 bg-white/10 hover:bg-white/20 rounded-full text-sm font-medium"
                    >
                      Cancel
                    </button>
                    <button
                      onClick={handleUpdate}
                      disabled={loading}
                      data-testid="save-profile-button"
                      className="px-6 py-2.5 bg-[#FF3B30] hover:bg-[#E3242B] rounded-full text-sm font-medium disabled:opacity-50"
                    >
                      {loading ? 'Saving...' : 'Save'}
                    </button>
                  </div>
                )}
              </div>

              {error && (
                <div className="mb-6 bg-[#FF453A]/10 border border-[#FF453A]/20 rounded-lg p-3 text-[#FF453A] text-sm" data-testid="dashboard-error-message">
                  {error}
                </div>
              )}

              {success && (
                <div className="mb-6 bg-[#32D74B]/10 border border-[#32D74B]/20 rounded-lg p-3 text-[#32D74B] text-sm" data-testid="dashboard-success-message">
                  {success}
                </div>
              )}

              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-medium mb-2">Name</label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    disabled={!isEditing}
                    data-testid="dashboard-name-input"
                    className="w-full bg-black/50 border border-white/20 rounded-lg p-3 text-white outline-none disabled:opacity-50"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Blood Group</label>
                  <select
                    value={formData.bloodGroup}
                    onChange={(e) => setFormData({ ...formData, bloodGroup: e.target.value })}
                    disabled={!isEditing}
                    data-testid="dashboard-blood-group-select"
                    className="w-full bg-black/50 border border-white/20 rounded-lg p-3 text-white outline-none disabled:opacity-50"
                  >
                    <option value="">Select Blood Group</option>
                    {BLOOD_GROUPS.map((bg) => (
                      <option key={bg} value={bg}>
                        {bg}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Alternative Contact</label>
                  <input
                    type="tel"
                    value={formData.altContact}
                    onChange={(e) => setFormData({ ...formData, altContact: e.target.value })}
                    disabled={!isEditing}
                    data-testid="dashboard-alt-contact-input"
                    className="w-full bg-black/50 border border-white/20 rounded-lg p-3 text-white outline-none disabled:opacity-50"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Photo</label>
                  {isEditing && (
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) => handlePhotoUpload(e)}
                      data-testid="dashboard-photo-upload"
                      className="w-full bg-black/50 border border-white/20 rounded-lg p-3 text-white file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:bg-[#FF3B30] file:text-white"
                    />
                  )}
                  {formData.photo && (
                    <img src={formData.photo} alt="Profile" className="mt-4 w-32 h-32 object-cover rounded-lg" />
                  )}
                </div>

                <div className="border-t border-white/10 pt-6">
                  <h3 className="text-xl font-medium mb-4">Vehicle Details</h3>
                  <div className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <input
                        type="text"
                        placeholder="Vehicle 1 Name"
                        value={formData.vehicle1Name}
                        onChange={(e) => setFormData({ ...formData, vehicle1Name: e.target.value })}
                        disabled={!isEditing}
                        data-testid="dashboard-vehicle1-name-input"
                        className="bg-black/50 border border-white/20 rounded-lg p-3 text-white outline-none disabled:opacity-50"
                      />
                      <input
                        type="text"
                        placeholder="Vehicle 1 Number"
                        value={formData.vehicle1Number}
                        onChange={(e) => setFormData({ ...formData, vehicle1Number: e.target.value })}
                        disabled={!isEditing}
                        data-testid="dashboard-vehicle1-number-input"
                        className="bg-black/50 border border-white/20 rounded-lg p-3 text-white outline-none disabled:opacity-50"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <input
                        type="text"
                        placeholder="Vehicle 2 Name (Optional)"
                        value={formData.vehicle2Name}
                        onChange={(e) => setFormData({ ...formData, vehicle2Name: e.target.value })}
                        disabled={!isEditing}
                        data-testid="dashboard-vehicle2-name-input"
                        className="bg-black/50 border border-white/20 rounded-lg p-3 text-white outline-none disabled:opacity-50"
                      />
                      <input
                        type="text"
                        placeholder="Vehicle 2 Number"
                        value={formData.vehicle2Number}
                        onChange={(e) => setFormData({ ...formData, vehicle2Number: e.target.value })}
                        disabled={!isEditing}
                        data-testid="dashboard-vehicle2-number-input"
                        className="bg-black/50 border border-white/20 rounded-lg p-3 text-white outline-none disabled:opacity-50"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <input
                        type="text"
                        placeholder="Vehicle 3 Name (Optional)"
                        value={formData.vehicle3Name}
                        onChange={(e) => setFormData({ ...formData, vehicle3Name: e.target.value })}
                        disabled={!isEditing}
                        data-testid="dashboard-vehicle3-name-input"
                        className="bg-black/50 border border-white/20 rounded-lg p-3 text-white outline-none disabled:opacity-50"
                      />
                      <input
                        type="text"
                        placeholder="Vehicle 3 Number"
                        value={formData.vehicle3Number}
                        onChange={(e) => setFormData({ ...formData, vehicle3Number: e.target.value })}
                        disabled={!isEditing}
                        data-testid="dashboard-vehicle3-number-input"
                        className="bg-black/50 border border-white/20 rounded-lg p-3 text-white outline-none disabled:opacity-50"
                      />
                    </div>
                  </div>
                </div>

                <div className="border-t border-white/10 pt-6">
                  <div className="flex justify-between items-center mb-4">
                    <h3 className="text-xl font-medium">Family Members</h3>
                    {isEditing && formData.familyMembers.length < 3 && (
                      <button
                        onClick={addFamilyMember}
                        data-testid="dashboard-add-family-button"
                        className="px-4 py-2 bg-[#FF3B30] hover:bg-[#E3242B] rounded-full text-sm"
                      >
                        Add Member
                      </button>
                    )}
                  </div>
                  {formData.familyMembers.length === 0 ? (
                    <p className="text-[#A1A1A6] text-center py-8">No family members added</p>
                  ) : (
                    <div className="space-y-4">
                      {formData.familyMembers.map((member, index) => (
                        <div key={index} className="bg-[#0A0A0B] p-4 rounded-xl border border-white/10">
                          <div className="flex justify-between items-center mb-3">
                            <h4 className="font-medium">Member {index + 1}</h4>
                            {isEditing && (
                              <button
                                onClick={() => removeFamilyMember(index)}
                                data-testid={`dashboard-remove-family-${index}-button`}
                                className="text-[#FF453A] text-sm hover:underline"
                              >
                                Remove
                              </button>
                            )}
                          </div>
                          <div className="grid grid-cols-2 gap-4">
                            <input
                              type="text"
                              placeholder="Name"
                              value={member.name}
                              onChange={(e) => updateFamilyMember(index, 'name', e.target.value)}
                              disabled={!isEditing}
                              data-testid={`dashboard-family-${index}-name-input`}
                              className="bg-black/50 border border-white/20 rounded-lg p-3 text-white outline-none disabled:opacity-50"
                            />
                            <select
                              value={member.bloodGroup}
                              onChange={(e) => updateFamilyMember(index, 'bloodGroup', e.target.value)}
                              disabled={!isEditing}
                              data-testid={`dashboard-family-${index}-blood-group-select`}
                              className="bg-black/50 border border-white/20 rounded-lg p-3 text-white outline-none disabled:opacity-50"
                            >
                              <option value="">Blood Group</option>
                              {BLOOD_GROUPS.map((bg) => (
                                <option key={bg} value={bg}>
                                  {bg}
                                </option>
                              ))}
                            </select>
                          </div>
                          {member.photo && (
                            <img src={member.photo} alt={member.name} className="mt-3 w-20 h-20 object-cover rounded-lg" />
                          )}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="bg-[#121214] border border-white/10 rounded-2xl p-6">
              <h3 className="text-xl font-medium mb-4">Wallet</h3>
              <div className="text-center py-6">
                <p className="text-[#A1A1A6] text-sm mb-2">Available Balance</p>
                <p className="text-4xl font-medium text-[#32D74B]">₹{walletBalance.toFixed(2)}</p>
              </div>
              <button
                onClick={() => setShowWithdrawal(true)}
                disabled={walletBalance < 100}
                data-testid="request-withdrawal-button"
                className="w-full px-6 py-3 bg-[#FF3B30] hover:bg-[#E3242B] rounded-full font-medium disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Request Withdrawal
              </button>
              {walletBalance < 100 && (
                <p className="text-[#A1A1A6] text-xs text-center mt-3">
                  Minimum balance ₹100 required for withdrawal
                </p>
              )}
            </div>

            <div className="bg-[#121214] border border-white/10 rounded-2xl p-6">
              <h3 className="text-xl font-medium mb-4">Your Referral Code</h3>
              <div className="bg-[#0A0A0B] p-4 rounded-xl border border-white/10 text-center">
                <p className="text-2xl font-medium text-[#FF3B30]" data-testid="user-referral-code">{user?.referral_code}</p>
              </div>
              <p className="text-[#A1A1A6] text-sm mt-4">
                Share this code with friends. Earn ₹50 for every successful referral!
              </p>
            </div>
          </div>
        </div>

        {showWithdrawal && (
          <div className="fixed inset-0 bg-black/80 backdrop-blur-xl flex items-center justify-center z-50 p-6">
            <div className="bg-[#121214] border border-white/10 rounded-2xl p-8 max-w-md w-full">
              <h3 className="text-2xl font-medium mb-6">Withdraw Funds</h3>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium mb-2">UPI ID *</label>
                  <input
                    type="text"
                    value={upiId}
                    onChange={(e) => setUpiId(e.target.value)}
                    placeholder="yourname@upi"
                    data-testid="withdrawal-upi-input"
                    className="w-full bg-black/50 border border-white/20 focus:border-[#FF3B30] rounded-lg p-3 text-white outline-none"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Amount (Optional - Full balance by default)</label>
                  <input
                    type="number"
                    value={withdrawAmount}
                    onChange={(e) => setWithdrawAmount(e.target.value)}
                    placeholder={walletBalance.toString()}
                    data-testid="withdrawal-amount-input"
                    className="w-full bg-black/50 border border-white/20 focus:border-[#FF3B30] rounded-lg p-3 text-white outline-none"
                  />
                </div>
                <p className="text-[#A1A1A6] text-sm">
                  You will receive the payment manually within 24-48 hours.
                </p>
              </div>
              <div className="flex gap-4 mt-6">
                <button
                  onClick={() => {
                    setShowWithdrawal(false);
                    setError('');
                  }}
                  data-testid="cancel-withdrawal-button"
                  className="flex-1 px-6 py-3 bg-white/10 hover:bg-white/20 rounded-full font-medium"
                >
                  Cancel
                </button>
                <button
                  onClick={handleWithdrawal}
                  disabled={loading}
                  data-testid="submit-withdrawal-button"
                  className="flex-1 px-6 py-3 bg-[#FF3B30] hover:bg-[#E3242B] rounded-full font-medium disabled:opacity-50"
                >
                  {loading ? 'Processing...' : 'Submit Request'}
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;