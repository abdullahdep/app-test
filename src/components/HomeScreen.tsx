import React, { useState, useEffect } from 'react';
import { Search, MapPin, Star, Clock, DollarSign, MessageCircle, Filter } from 'lucide-react';
import { Labour, User } from '../App';

interface HomeScreenProps {
  user: User;
  onStartChat: (labour: Labour) => void;
}

const HomeScreen: React.FC<HomeScreenProps> = ({ user, onStartChat }) => {
  const [labours, setLabours] = useState<Labour[]>([]);
  const [filteredLabours, setFilteredLabours] = useState<Labour[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedSkill, setSelectedSkill] = useState('');
  const [loading, setLoading] = useState(true);
  const [showFilters, setShowFilters] = useState(false);

  const skills = [
    { value: '', label: 'All Skills' },
    { value: 'plumber', label: 'Plumber' },
    { value: 'electrician', label: 'Electrician' },
    { value: 'carpenter', label: 'Carpenter' },
    { value: 'painter', label: 'Painter' },
    { value: 'cleaner', label: 'Cleaner' },
    { value: 'gardener', label: 'Gardener' },
    { value: 'mason', label: 'Mason' },
    { value: 'driver', label: 'Driver' },
    { value: 'cook', label: 'Cook' },
    { value: 'other', label: 'Other' },
  ];

  useEffect(() => {
    fetchLabours();
  }, []);

  useEffect(() => {
    filterLabours();
  }, [labours, searchTerm, selectedSkill]);

  const fetchLabours = async () => {
    try {
      const response = await fetch('http://localhost:8000/api/labours/');
      const data = await response.json();
      setLabours(data.results || data);
    } catch (error) {
      console.error('Error fetching labours:', error);
    } finally {
      setLoading(false);
    }
  };

  const filterLabours = () => {
    let filtered = [...labours];

    if (searchTerm) {
      filtered = filtered.filter(labour =>
        labour.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        labour.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
        labour.skill_display.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    if (selectedSkill) {
      filtered = filtered.filter(labour => labour.skill === selectedSkill);
    }

    // Show available labours first
    filtered.sort((a, b) => {
      if (a.availability && !b.availability) return -1;
      if (!a.availability && b.availability) return 1;
      return 0;
    });

    setFilteredLabours(filtered);
  };

  const LabourCard = ({ labour }: { labour: Labour }) => (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4 mb-4 hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <div className="flex items-center mb-2">
            <h3 className="text-lg font-semibold text-gray-800">{labour.name}</h3>
            <span className={`ml-2 px-2 py-1 rounded-full text-xs font-medium ${
              labour.availability 
                ? 'bg-green-100 text-green-800' 
                : 'bg-red-100 text-red-800'
            }`}>
              {labour.availability ? 'Available' : 'Busy'}
            </span>
          </div>
          
          <div className="flex items-center mb-2">
            <div className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium">
              {labour.skill_display}
            </div>
          </div>

          <div className="flex items-center text-gray-600 text-sm mb-2">
            <MapPin size={14} className="mr-1" />
            <span>{labour.location}</span>
          </div>

          <div className="flex items-center justify-between text-sm text-gray-600">
            <div className="flex items-center">
              <Clock size={14} className="mr-1" />
              <span>{labour.experience_years}+ years exp</span>
            </div>
            <div className="flex items-center font-semibold text-green-600">
              <DollarSign size={14} className="mr-1" />
              <span>${labour.hourly_rate}/hr</span>
            </div>
          </div>

          {labour.description && (
            <p className="text-gray-600 text-sm mt-2 line-clamp-2">
              {labour.description}
            </p>
          )}
        </div>
      </div>

      <div className="mt-4 flex space-x-2">
        <button
          onClick={() => onStartChat(labour)}
          className="flex-1 bg-blue-600 text-white py-2 px-4 rounded-lg font-medium hover:bg-blue-700 transition-colors flex items-center justify-center"
        >
          <MessageCircle size={16} className="mr-2" />
          Chat Now
        </button>
        <button className="px-4 py-2 border border-gray-300 rounded-lg text-gray-600 hover:bg-gray-50 transition-colors">
          View Profile
        </button>
      </div>
    </div>
  );

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="p-4 pb-20">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-800 mb-2">Find Skilled Labourers</h2>
        <p className="text-gray-600">Connect with professionals in your area</p>
      </div>

      {/* Search and Filter */}
      <div className="mb-6">
        <div className="relative mb-4">
          <Search className="absolute left-3 top-3 text-gray-400" size={20} />
          <input
            type="text"
            placeholder="Search by name, skill, or location..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>

        <div className="flex items-center space-x-3">
          <select
            value={selectedSkill}
            onChange={(e) => setSelectedSkill(e.target.value)}
            className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            {skills.map(skill => (
              <option key={skill.value} value={skill.value}>
                {skill.label}
              </option>
            ))}
          </select>
          <button
            onClick={() => setShowFilters(!showFilters)}
            className="p-2 border border-gray-300 rounded-lg hover:bg-gray-50"
          >
            <Filter size={20} className="text-gray-600" />
          </button>
        </div>
      </div>

      {/* Results */}
      <div className="mb-4 flex items-center justify-between">
        <span className="text-gray-600">
          {filteredLabours.length} labourers found
        </span>
        <div className="flex items-center space-x-2">
          <span className="w-3 h-3 bg-green-500 rounded-full"></span>
          <span className="text-sm text-gray-600">Available</span>
          <span className="w-3 h-3 bg-red-500 rounded-full ml-4"></span>
          <span className="text-sm text-gray-600">Busy</span>
        </div>
      </div>

      {/* Labour Cards */}
      <div>
        {filteredLabours.length === 0 ? (
          <div className="text-center py-12">
            <div className="text-gray-400 mb-4">
              <Search size={48} className="mx-auto" />
            </div>
            <h3 className="text-lg font-medium text-gray-600 mb-2">No labourers found</h3>
            <p className="text-gray-500">Try adjusting your search criteria</p>
          </div>
        ) : (
          filteredLabours.map(labour => (
            <LabourCard key={labour.id} labour={labour} />
          ))
        )}
      </div>
    </div>
  );
};

export default HomeScreen;