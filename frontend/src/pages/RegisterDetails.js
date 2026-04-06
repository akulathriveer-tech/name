import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { motion, AnimatePresence } from 'framer-motion';
import axios from 'axios';

const BLOOD_GROUPS = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-', 'Fill Later'];

const RegisterDetails = () => {
  const { user, updateUser } = useAuth();
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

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
    referralCode: '',
    agreeToTerms: false,
  });

  useEffect(() => {
    if (!user || !user._id) {
      navigate('/register');
    } else if (user.is_registered) {
      navigate('/dashboard');
    }
  }, [user, navigate]);

  const handlePhotoUpload = async (e, isFamilyMember = false, index = null) => {
    const file = e.target.files[0];
    if (!file) return;

    const formDataUpload = new FormData();
    formDataUpload.append('photo', file);

    try {
      const { data } = await axios.post(
        `${process.env.REACT_APP_BACKEND_URL}/api/profile/upload-photo`,
        formDataUpload,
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

  const handleNext = () => {
    if (step === 1 && !formData.name) {
      setError('Name is required');
      return;
    }
    if (step === 2 && !formData.vehicle1Number) {
      setError('At least one vehicle number is required');
      return;
    }
    setError('');
    setStep(step + 1);
  };

  const handleBack = () => {
    setError('');
    setStep(step - 1);
  };

  const handleSubmit = async () => {
    if (!formData.agreeToTerms) {
      setError('You must agree to the terms and conditions');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const submitFormData = new FormData();
      submitFormData.append('name', formData.name);
      submitFormData.append('photo', formData.photo);
      submitFormData.append('blood_group', formData.bloodGroup || 'Fill Later');
      submitFormData.append('alt_contact', formData.altContact);
      submitFormData.append('vehicle1_name', formData.vehicle1Name);
      submitFormData.append('vehicle1_number', formData.vehicle1Number);
      submitFormData.append('vehicle2_name', formData.vehicle2Name);
      submitFormData.append('vehicle2_number', formData.vehicle2Number);
      submitFormData.append('vehicle3_name', formData.vehicle3Name);
      submitFormData.append('vehicle3_number', formData.vehicle3Number);
      submitFormData.append('family_members', JSON.stringify(formData.familyMembers));
      submitFormData.append('referral_code_used', formData.referralCode);

      const { data } = await axios.post(
        `${process.env.REACT_APP_BACKEND_URL}/api/profile/complete-registration`,
        submitFormData,
        { withCredentials: true }
      );

      updateUser(data);
      navigate('/payment-pending');
    } catch (err) {
      const detail = err.response?.data?.detail;
      if (typeof detail === 'string') {
        setError(detail);
      } else {
        setError('Registration failed. Please try again.');
      }
    } finally {
      setLoading(false);
    }
  };

  const renderStep = () => {
    switch (step) {
      case 1:
        return (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-6"
          >
            <h3 className="text-2xl font-medium">Individual Details</h3>

            <div>
              <label className="block text-sm font-medium mb-2">Name *</label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                data-testid="individual-name-input"
                className="w-full bg-black/50 border border-white/20 focus:border-[#FF3B30] focus:ring-1 focus:ring-[#FF3B30] rounded-lg p-3 text-white outline-none"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Photo</label>
              <input
                type="file"
                accept="image/*"
                onChange={(e) => handlePhotoUpload(e)}
                data-testid="individual-photo-upload"
                className="w-full bg-black/50 border border-white/20 rounded-lg p-3 text-white file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:bg-[#FF3B30] file:text-white"
              />
              {formData.photo && (
                <img src={formData.photo} alt="Preview" className="mt-4 w-32 h-32 object-cover rounded-lg" />
              )}
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Blood Group</label>
              <select
                value={formData.bloodGroup}
                onChange={(e) => setFormData({ ...formData, bloodGroup: e.target.value })}
                data-testid="individual-blood-group-select"
                className="w-full bg-black/50 border border-white/20 focus:border-[#FF3B30] focus:ring-1 focus:ring-[#FF3B30] rounded-lg p-3 text-white outline-none"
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
              <label className="block text-sm font-medium mb-2">Alternative Contact Number (Optional)</label>
              <input
                type="tel"
                value={formData.altContact}
                onChange={(e) => setFormData({ ...formData, altContact: e.target.value })}
                data-testid="individual-alt-contact-input"
                className="w-full bg-black/50 border border-white/20 focus:border-[#FF3B30] focus:ring-1 focus:ring-[#FF3B30] rounded-lg p-3 text-white outline-none"
              />
            </div>
          </motion.div>
        );

      case 2:
        return (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-6"
          >
            <h3 className="text-2xl font-medium">Vehicle Details</h3>

            <div className="space-y-4">
              <div className="bg-[#0A0A0B] p-6 rounded-xl border border-white/10">
                <h4 className="font-medium mb-4">Vehicle 1 *</h4>
                <div className="space-y-4">
                  <input
                    type="text"
                    placeholder="Vehicle Name"
                    value={formData.vehicle1Name}
                    onChange={(e) => setFormData({ ...formData, vehicle1Name: e.target.value })}
                    data-testid="vehicle1-name-input"
                    className="w-full bg-black/50 border border-white/20 focus:border-[#FF3B30] rounded-lg p-3 text-white outline-none"
                  />
                  <input
                    type="text"
                    placeholder="Vehicle Number *"
                    value={formData.vehicle1Number}
                    onChange={(e) => setFormData({ ...formData, vehicle1Number: e.target.value })}
                    data-testid="vehicle1-number-input"
                    className="w-full bg-black/50 border border-white/20 focus:border-[#FF3B30] rounded-lg p-3 text-white outline-none"
                    required
                  />
                </div>
              </div>

              <div className="bg-[#0A0A0B] p-6 rounded-xl border border-white/10">
                <h4 className="font-medium mb-4">Vehicle 2 (Optional)</h4>
                <div className="space-y-4">
                  <input
                    type="text"
                    placeholder="Vehicle Name"
                    value={formData.vehicle2Name}
                    onChange={(e) => setFormData({ ...formData, vehicle2Name: e.target.value })}
                    data-testid="vehicle2-name-input"
                    className="w-full bg-black/50 border border-white/20 focus:border-[#FF3B30] rounded-lg p-3 text-white outline-none"
                  />
                  <input
                    type="text"
                    placeholder="Vehicle Number"
                    value={formData.vehicle2Number}
                    onChange={(e) => setFormData({ ...formData, vehicle2Number: e.target.value })}
                    data-testid="vehicle2-number-input"
                    className="w-full bg-black/50 border border-white/20 focus:border-[#FF3B30] rounded-lg p-3 text-white outline-none"
                  />
                </div>
              </div>

              <div className="bg-[#0A0A0B] p-6 rounded-xl border border-white/10">
                <h4 className="font-medium mb-4">Vehicle 3 (Optional)</h4>
                <div className="space-y-4">
                  <input
                    type="text"
                    placeholder="Vehicle Name"
                    value={formData.vehicle3Name}
                    onChange={(e) => setFormData({ ...formData, vehicle3Name: e.target.value })}
                    data-testid="vehicle3-name-input"
                    className="w-full bg-black/50 border border-white/20 focus:border-[#FF3B30] rounded-lg p-3 text-white outline-none"
                  />
                  <input
                    type="text"
                    placeholder="Vehicle Number"
                    value={formData.vehicle3Number}
                    onChange={(e) => setFormData({ ...formData, vehicle3Number: e.target.value })}
                    data-testid="vehicle3-number-input"
                    className="w-full bg-black/50 border border-white/20 focus:border-[#FF3B30] rounded-lg p-3 text-white outline-none"
                  />
                </div>
              </div>
            </div>
          </motion.div>
        );

      case 3:
        return (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-6"
          >
            <div className="flex justify-between items-center">
              <h3 className="text-2xl font-medium">Family Details</h3>
              {formData.familyMembers.length < 3 && (
                <button
                  onClick={addFamilyMember}
                  data-testid="add-family-member-button"
                  className="px-4 py-2 bg-[#FF3B30] hover:bg-[#E3242B] rounded-full text-sm"
                >
                  Add Member
                </button>
              )}
            </div>

            {formData.familyMembers.length === 0 ? (
              <p className="text-[#A1A1A6] text-center py-12">No family members added yet. Click "Add Member" to get started.</p>
            ) : (
              <div className="space-y-4">
                {formData.familyMembers.map((member, index) => (
                  <div key={index} className="bg-[#0A0A0B] p-6 rounded-xl border border-white/10">
                    <div className="flex justify-between items-center mb-4">
                      <h4 className="font-medium">Member {index + 1}</h4>
                      <button
                        onClick={() => removeFamilyMember(index)}
                        data-testid={`remove-family-member-${index}-button`}
                        className="text-[#FF453A] text-sm hover:underline"
                      >
                        Remove
                      </button>
                    </div>
                    <div className="space-y-4">
                      <input
                        type="text"
                        placeholder="Name"
                        value={member.name}
                        onChange={(e) => updateFamilyMember(index, 'name', e.target.value)}
                        data-testid={`family-member-${index}-name-input`}
                        className="w-full bg-black/50 border border-white/20 focus:border-[#FF3B30] rounded-lg p-3 text-white outline-none"
                      />
                      <select
                        value={member.bloodGroup}
                        onChange={(e) => updateFamilyMember(index, 'bloodGroup', e.target.value)}
                        data-testid={`family-member-${index}-blood-group-select`}
                        className="w-full bg-black/50 border border-white/20 focus:border-[#FF3B30] rounded-lg p-3 text-white outline-none"
                      >
                        <option value="">Select Blood Group</option>
                        {BLOOD_GROUPS.map((bg) => (
                          <option key={bg} value={bg}>
                            {bg}
                          </option>
                        ))}
                      </select>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={(e) => handlePhotoUpload(e, true, index)}
                        data-testid={`family-member-${index}-photo-upload`}
                        className="w-full bg-black/50 border border-white/20 rounded-lg p-3 text-white file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:bg-[#FF3B30] file:text-white"
                      />
                      {member.photo && (
                        <img src={member.photo} alt="Preview" className="w-24 h-24 object-cover rounded-lg" />
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </motion.div>
        );

      case 4:
        return (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-6"
          >
            <h3 className="text-2xl font-medium">Referral & Payment</h3>

            <div className="bg-[#0A0A0B] p-6 rounded-xl border border-white/10">
              <h4 className="font-medium mb-2">Referral Code (Optional)</h4>
              <p className="text-[#A1A1A6] text-sm mb-4">Get ₹25 discount with a referral code</p>
              <input
                type="text"
                placeholder="Enter referral code"
                value={formData.referralCode}
                onChange={(e) => setFormData({ ...formData, referralCode: e.target.value })}
                data-testid="referral-code-input"
                className="w-full bg-black/50 border border-white/20 focus:border-[#FF3B30] rounded-lg p-3 text-white outline-none"
              />
            </div>

            <div className="bg-[#0A0A0B] p-6 rounded-xl border border-white/10">
              <h4 className="font-medium mb-2">Payment Details</h4>
              <div className="flex justify-between items-center py-2">
                <span className="text-[#A1A1A6]">Lifetime Subscription</span>
                <span className="text-xl font-medium">₹150</span>
              </div>
              {formData.referralCode && (
                <div className="flex justify-between items-center py-2 text-[#32D74B]">
                  <span>Referral Discount</span>
                  <span>-₹25</span>
                </div>
              )}
              <div className="border-t border-white/10 mt-4 pt-4 flex justify-between items-center">
                <span className="font-medium">Total Amount</span>
                <span className="text-2xl font-medium text-[#FF3B30]">
                  ₹{formData.referralCode ? '125' : '150'}
                </span>
              </div>
              <p className="text-[#A1A1A6] text-sm mt-4">
                Note: Payment gateway will be integrated soon. Your registration will be saved.
              </p>
            </div>

            <div className="bg-[#0A0A0B] p-6 rounded-xl border border-white/10">
              <label className="flex items-start gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={formData.agreeToTerms}
                  onChange={(e) => setFormData({ ...formData, agreeToTerms: e.target.checked })}
                  data-testid="consent-checkbox"
                  className="mt-1"
                />
                <span className="text-sm text-[#A1A1A6]">
                  I agree that my details will be shared in case of emergency. I understand that MyGaadiNumber is not
                  responsible for any false information I provide. I have read and agree to the{' '}
                  <a href="/terms" target="_blank" className="text-[#FF3B30] hover:underline">
                    Terms & Conditions
                  </a>{' '}
                  and{' '}
                  <a href="/privacy" target="_blank" className="text-[#FF3B30] hover:underline">
                    Privacy Policy
                  </a>
                  .
                </span>
              </label>
            </div>
          </motion.div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-black py-24 px-6">
      <div className="max-w-3xl mx-auto">
        <div className="bg-[#121214] border border-white/10 rounded-2xl p-8">
          <div className="mb-8">
            <div className="flex justify-between mb-4">
              {[1, 2, 3, 4].map((s) => (
                <div
                  key={s}
                  className={`h-2 flex-1 mx-1 rounded-full ${
                    s <= step ? 'bg-[#FF3B30]' : 'bg-white/10'
                  }`}
                />
              ))}
            </div>
            <p className="text-[#A1A1A6] text-sm text-center">
              Step {step} of 4
            </p>
          </div>

          <AnimatePresence mode="wait">{renderStep()}</AnimatePresence>

          {error && (
            <div className="mt-6 bg-[#FF453A]/10 border border-[#FF453A]/20 rounded-lg p-3 text-[#FF453A] text-sm" data-testid="registration-error-message">
              {error}
            </div>
          )}

          <div className="flex gap-4 mt-8">
            {step > 1 && (
              <button
                onClick={handleBack}
                data-testid="back-button"
                className="px-6 py-3 bg-white/10 hover:bg-white/20 rounded-full font-medium transition-all"
              >
                Back
              </button>
            )}
            {step < 4 ? (
              <button
                onClick={handleNext}
                data-testid="next-button"
                className="flex-1 px-6 py-3 bg-[#FF3B30] hover:bg-[#E3242B] rounded-full font-medium transition-all"
              >
                Next
              </button>
            ) : (
              <button
                onClick={handleSubmit}
                disabled={loading}
                data-testid="submit-registration-button"
                className="flex-1 px-6 py-3 bg-[#FF3B30] hover:bg-[#E3242B] rounded-full font-medium transition-all disabled:opacity-50"
              >
                {loading ? 'Completing...' : 'Complete Registration'}
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default RegisterDetails;