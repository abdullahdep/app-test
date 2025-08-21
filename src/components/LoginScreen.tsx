import React, { useState } from 'react';
import { Phone, ArrowRight } from 'lucide-react';
import { User } from '../App';

interface LoginScreenProps {
  onLogin: (user: User) => void;
}

const LoginScreen: React.FC<LoginScreenProps> = ({ onLogin }) => {
  const [phone, setPhone] = useState('');
  const [otp, setOtp] = useState('');
  const [step, setStep] = useState<'phone' | 'otp' | 'profile'>('phone');
  const [name, setName] = useState('');
  const [location, setLocation] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSendOTP = async () => {
    if (!phone) return;
    
    setLoading(true);
    // Simulate API call for sending OTP
    setTimeout(() => {
      setLoading(false);
      setStep('otp');
    }, 1500);
  };

  const handleVerifyOTP = async () => {
    if (!otp) return;
    
    setLoading(true);
    // Simulate OTP verification
    setTimeout(() => {
      setLoading(false);
      // Check if user exists in backend
      checkUserExists();
    }, 1500);
  };

  const checkUserExists = async () => {
    try {
      // Try to find existing customer with this phone
      const response = await fetch('http://localhost:8000/api/customers/');
      const customers = await response.json();
      const existingCustomer = customers.results?.find((c: any) => c.phone === phone);
      
      if (existingCustomer) {
        onLogin({
          id: existingCustomer.id,
          name: existingCustomer.name,
          phone: existingCustomer.phone,
          location: existingCustomer.location,
          type: 'customer'
        });
      } else {
        setStep('profile');
      }
    } catch (error) {
      console.error('Error checking user:', error);
      setStep('profile');
    }
  };

  const handleCreateProfile = async () => {
    if (!name || !location) return;
    
    setLoading(true);
    try {
      const response = await fetch('http://localhost:8000/api/customers/', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name,
          phone,
          location
        }),
      });
      
      if (response.ok) {
        const newCustomer = await response.json();
        onLogin({
          id: newCustomer.id,
          name: newCustomer.name,
          phone: newCustomer.phone,
          location: newCustomer.location,
          type: 'customer'
        });
      }
    } catch (error) {
      console.error('Error creating profile:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-600 to-purple-700 flex flex-col justify-center px-6">
      <div className="bg-white rounded-2xl p-8 shadow-xl">
        <div className="text-center mb-8">
          <div className="bg-blue-100 rounded-full p-4 w-20 h-20 mx-auto mb-4 flex items-center justify-center">
            <Phone className="text-blue-600" size={32} />
          </div>
          <h1 className="text-2xl font-bold text-gray-800 mb-2">Labour Connect</h1>
          <p className="text-gray-600">Connect with skilled labourers in your area</p>
        </div>

        {step === 'phone' && (
          <div>
            <h2 className="text-xl font-semibold mb-6 text-center">Enter your phone number</h2>
            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Phone Number
              </label>
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+1234567890"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            <button
              onClick={handleSendOTP}
              disabled={!phone || loading}
              className="w-full bg-blue-600 text-white py-3 rounded-lg font-medium hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed flex items-center justify-center"
            >
              {loading ? (
                <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
              ) : (
                <>
                  Send OTP
                  <ArrowRight className="ml-2" size={18} />
                </>
              )}
            </button>
          </div>
        )}

        {step === 'otp' && (
          <div>
            <h2 className="text-xl font-semibold mb-6 text-center">Verify OTP</h2>
            <p className="text-gray-600 text-center mb-6">
              Enter the 6-digit code sent to {phone}
            </p>
            <div className="mb-6">
              <input
                type="text"
                value={otp}
                onChange={(e) => setOtp(e.target.value)}
                placeholder="123456"
                maxLength={6}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-center text-2xl tracking-widest"
              />
            </div>
            <button
              onClick={handleVerifyOTP}
              disabled={!otp || otp.length !== 6 || loading}
              className="w-full bg-blue-600 text-white py-3 rounded-lg font-medium hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed flex items-center justify-center"
            >
              {loading ? (
                <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
              ) : (
                'Verify OTP'
              )}
            </button>
            <button
              onClick={() => setStep('phone')}
              className="w-full text-blue-600 py-2 mt-4 text-sm hover:underline"
            >
              Change phone number
            </button>
          </div>
        )}

        {step === 'profile' && (
          <div>
            <h2 className="text-xl font-semibold mb-6 text-center">Complete your profile</h2>
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Full Name
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="John Doe"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Location
              </label>
              <input
                type="text"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="New York, NY"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            <button
              onClick={handleCreateProfile}
              disabled={!name || !location || loading}
              className="w-full bg-blue-600 text-white py-3 rounded-lg font-medium hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed flex items-center justify-center"
            >
              {loading ? (
                <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
              ) : (
                'Create Profile'
              )}
            </button>
          </div>
        )}

        <div className="mt-8 text-center text-xs text-gray-500">
          By continuing, you agree to our Terms of Service and Privacy Policy
        </div>
      </div>
    </div>
  );
};

export default LoginScreen;