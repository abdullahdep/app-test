import React, { useState } from 'react';
import { User, MapPin, Phone, Edit3, LogOut, Settings, HelpCircle, Shield } from 'lucide-react';

interface ProfileScreenProps {
  user: { id: number; name: string; phone: string; location: string; type: string };
  onLogout: () => void;
}

const ProfileScreen: React.FC<ProfileScreenProps> = ({ user, onLogout }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editedName, setEditedName] = useState(user.name);
  const [editedLocation, setEditedLocation] = useState(user.location);
  const [loading, setLoading] = useState(false);

  const handleSave = async () => {
    setLoading(true);
    try {
      const response = await fetch(`http://localhost:8000/api/customers/${user.id}/`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: editedName,
          phone: user.phone,
          location: editedLocation
        }),
      });

      if (response.ok) {
        // Update local storage
        const updatedUser = { ...user, name: editedName, location: editedLocation };
        localStorage.setItem('labour_connect_user', JSON.stringify(updatedUser));
        setIsEditing(false);
      }
    } catch (error) {
      console.error('Error updating profile:', error);
    } finally {
      setLoading(false);
    }
  };

  const menuItems = [
    { icon: Settings, label: 'Settings', action: () => {} },
    { icon: Shield, label: 'Privacy & Safety', action: () => {} },
    { icon: HelpCircle, label: 'Help & Support', action: () => {} },
    { icon: LogOut, label: 'Logout', action: onLogout, danger: true },
  ];

  return (
    <div className="p-4 pb-20">
      {/* Profile Header */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-6">
        <div className="text-center mb-6">
          <div className="bg-blue-100 rounded-full p-4 w-20 h-20 mx-auto mb-4 flex items-center justify-center">
            <User className="text-blue-600" size={32} />
          </div>
          {isEditing ? (
            <div className="space-y-4">
              <input
                type="text"
                value={editedName}
                onChange={(e) => setEditedName(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-center"
                placeholder="Full Name"
              />
              <input
                type="text"
                value={editedLocation}
                onChange={(e) => setEditedLocation(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-center"
                placeholder="Location"
              />
              <div className="flex space-x-3 justify-center">
                <button
                  onClick={handleSave}
                  disabled={loading || !editedName || !editedLocation}
                  className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed"
                >
                  {loading ? 'Saving...' : 'Save'}
                </button>
                <button
                  onClick={() => {
                    setIsEditing(false);
                    setEditedName(user.name);
                    setEditedLocation(user.location);
                  }}
                  className="px-4 py-2 border border-gray-300 text-gray-600 rounded-lg hover:bg-gray-50"
                >
                  Cancel
                </button>
              </div>
            </div>
          ) : (
            <>
              <h2 className="text-xl font-bold text-gray-800">{user.name}</h2>
              <div className="flex items-center justify-center space-x-4 mt-2 text-gray-600">
                <div className="flex items-center">
                  <Phone size={16} className="mr-1" />
                  <span className="text-sm">{user.phone}</span>
                </div>
                <div className="flex items-center">
                  <MapPin size={16} className="mr-1" />
                  <span className="text-sm">{user.location}</span>
                </div>
              </div>
              <button
                onClick={() => setIsEditing(true)}
                className="mt-4 flex items-center justify-center space-x-2 px-4 py-2 border border-gray-300 rounded-lg text-gray-600 hover:bg-gray-50 transition-colors mx-auto"
              >
                <Edit3 size={16} />
                <span>Edit Profile</span>
              </button>
            </>
          )}
        </div>
      </div>

      {/* Stats */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-6">
        <h3 className="font-semibold text-gray-800 mb-4">Your Activity</h3>
        <div className="grid grid-cols-3 gap-4 text-center">
          <div>
            <div className="text-2xl font-bold text-blue-600">12</div>
            <div className="text-sm text-gray-600">Chats</div>
          </div>
          <div>
            <div className="text-2xl font-bold text-green-600">8</div>
            <div className="text-sm text-gray-600">Bookings</div>
          </div>
          <div>
            <div className="text-2xl font-bold text-purple-600">4.8</div>
            <div className="text-sm text-gray-600">Rating</div>
          </div>
        </div>
      </div>

      {/* Menu Items */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200">
        {menuItems.map((item, index) => (
          <button
            key={index}
            onClick={item.action}
            className={`w-full flex items-center justify-between p-4 hover:bg-gray-50 transition-colors ${
              index !== menuItems.length - 1 ? 'border-b border-gray-100' : ''
            } ${index === 0 ? 'rounded-t-xl' : ''} ${index === menuItems.length - 1 ? 'rounded-b-xl' : ''}`}
          >
            <div className="flex items-center space-x-3">
              <item.icon 
                size={20} 
                className={item.danger ? 'text-red-600' : 'text-gray-600'} 
              />
              <span className={`font-medium ${item.danger ? 'text-red-600' : 'text-gray-800'}`}>
                {item.label}
              </span>
            </div>
            <div className={`w-2 h-2 rounded-full ${item.danger ? 'bg-red-600' : 'bg-gray-300'}`}></div>
          </button>
        ))}
      </div>

      {/* App Info */}
      <div className="text-center mt-8 text-gray-500 text-sm">
        <p>Labour Connect v1.0</p>
        <p className="mt-1">Connecting skilled professionals</p>
      </div>
    </div>
  );
};

export default ProfileScreen;