import React, { useState, useEffect } from 'react';
import { Phone, MessageCircle, User, Search, MapPin, Star, Clock, DollarSign } from 'lucide-react';
import LoginScreen from './components/LoginScreen';
import HomeScreen from './components/HomeScreen';
import ChatScreen from './components/ChatScreen';
import ProfileScreen from './components/ProfileScreen';
import ConversationsList from './components/ConversationsList';

export interface Labour {
  id: number;
  name: string;
  skill: string;
  skill_display: string;
  phone: string;
  location: string;
  availability: boolean;
  hourly_rate: string;
  experience_years: number;
  description: string;
  created_at: string;
  updated_at: string;
}

export interface Customer {
  id: number;
  name: string;
  phone: string;
  location: string;
  created_at: string;
  updated_at: string;
}

export interface ChatMessage {
  id: number;
  sender_labour?: number;
  sender_customer?: number;
  receiver_labour?: number;
  receiver_customer?: number;
  message: string;
  message_type: string;
  is_read: boolean;
  timestamp: string;
  sender_name: string;
  receiver_name: string;
  sender_type: 'labour' | 'customer';
  receiver_type: 'labour' | 'customer';
}

export interface User {
  id: number;
  name: string;
  phone: string;
  location: string;
  type: 'customer' | 'labour';
}

function App() {
  const [currentScreen, setCurrentScreen] = useState<'login' | 'home' | 'chat' | 'profile' | 'conversations'>('login');
  const [user, setUser] = useState<User | null>(null);
  const [selectedLabour, setSelectedLabour] = useState<Labour | null>(null);

  // Check if user is already logged in
  useEffect(() => {
    const savedUser = localStorage.getItem('labour_connect_user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
      setCurrentScreen('home');
    }
  }, []);

  const handleLogin = (userData: User) => {
    setUser(userData);
    localStorage.setItem('labour_connect_user', JSON.stringify(userData));
    setCurrentScreen('home');
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('labour_connect_user');
    setCurrentScreen('login');
  };

  const startChat = (labour: Labour) => {
    setSelectedLabour(labour);
    setCurrentScreen('chat');
  };

  const renderScreen = () => {
    switch (currentScreen) {
      case 'login':
        return <LoginScreen onLogin={handleLogin} />;
      case 'home':
        return <HomeScreen user={user!} onStartChat={startChat} />;
      case 'chat':
        return (
          <ChatScreen 
            user={user!} 
            labour={selectedLabour!} 
            onBack={() => setCurrentScreen('home')} 
          />
        );
      case 'profile':
        return <ProfileScreen user={user!} onLogout={handleLogout} />;
      case 'conversations':
        return <ConversationsList user={user!} onSelectChat={startChat} />;
      default:
        return <HomeScreen user={user!} onStartChat={startChat} />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {currentScreen !== 'login' && (
        <div className="bg-white border-b border-gray-200 sticky top-0 z-50">
          <div className="max-w-md mx-auto px-4 py-3 flex items-center justify-between">
            <h1 className="text-xl font-bold text-blue-600">Labour Connect</h1>
            {user && (
              <div className="text-sm text-gray-600">
                Hi, {user.name}
              </div>
            )}
          </div>
        </div>
      )}

      <div className="max-w-md mx-auto min-h-screen bg-white">
        {renderScreen()}
      </div>

      {currentScreen !== 'login' && (
        <div className="max-w-md mx-auto bg-white border-t border-gray-200 sticky bottom-0">
          <div className="flex items-center justify-around py-2">
            <button
              onClick={() => setCurrentScreen('home')}
              className={`flex flex-col items-center p-3 ${
                currentScreen === 'home' ? 'text-blue-600' : 'text-gray-600'
              }`}
            >
              <Search size={20} />
              <span className="text-xs mt-1">Find Labour</span>
            </button>
            <button
              onClick={() => setCurrentScreen('conversations')}
              className={`flex flex-col items-center p-3 ${
                currentScreen === 'conversations' ? 'text-blue-600' : 'text-gray-600'
              }`}
            >
              <MessageCircle size={20} />
              <span className="text-xs mt-1">Chats</span>
            </button>
            <button
              onClick={() => setCurrentScreen('profile')}
              className={`flex flex-col items-center p-3 ${
                currentScreen === 'profile' ? 'text-blue-600' : 'text-gray-600'
              }`}
            >
              <User size={20} />
              <span className="text-xs mt-1">Profile</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;