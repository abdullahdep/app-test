import React, { useState, useEffect } from 'react';
import { MessageCircle, Search } from 'lucide-react';
import { User, Labour } from '../App';

interface Conversation {
  user_id: number;
  user_name: string;
  user_type: 'labour' | 'customer';
  skill?: string;
  last_message: string;
  timestamp: string | null;
}

interface ConversationsListProps {
  user: User;
  onSelectChat: (labour: Labour) => void;
}

const ConversationsList: React.FC<ConversationsListProps> = ({ user, onSelectChat }) => {
  const [conversations, setConversations] = useState<Conversation[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    fetchConversations();
    // Set up polling for real-time updates
    const interval = setInterval(fetchConversations, 5000);
    return () => clearInterval(interval);
  }, [user.id]);

  const fetchConversations = async () => {
    try {
      const response = await fetch(
        `http://localhost:8000/api/conversations/?user_type=${user.type}&user_id=${user.id}`
      );
      const data = await response.json();
      setConversations(data.sort((a: Conversation, b: Conversation) => {
        if (!a.timestamp) return 1;
        if (!b.timestamp) return -1;
        return new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime();
      }));
    } catch (error) {
      console.error('Error fetching conversations:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleChatSelect = async (conversation: Conversation) => {
    if (conversation.user_type === 'labour') {
      try {
        // Fetch full labour details
        const response = await fetch(`http://localhost:8000/api/labours/${conversation.user_id}/`);
        const labour = await response.json();
        onSelectChat(labour);
      } catch (error) {
        console.error('Error fetching labour details:', error);
      }
    }
  };

  const formatTime = (timestamp: string | null) => {
    if (!timestamp) return '';
    const date = new Date(timestamp);
    const now = new Date();
    const diffInHours = (now.getTime() - date.getTime()) / (1000 * 60 * 60);

    if (diffInHours < 1) {
      return 'Just now';
    } else if (diffInHours < 24) {
      return `${Math.floor(diffInHours)}h ago`;
    } else {
      return date.toLocaleDateString();
    }
  };

  const filteredConversations = conversations.filter(conversation =>
    conversation.user_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    (conversation.skill && conversation.skill.toLowerCase().includes(searchTerm.toLowerCase()))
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
        <h2 className="text-2xl font-bold text-gray-800 mb-2">Conversations</h2>
        <p className="text-gray-600">Your chat history with labourers</p>
      </div>

      {/* Search */}
      <div className="relative mb-6">
        <Search className="absolute left-3 top-3 text-gray-400" size={20} />
        <input
          type="text"
          placeholder="Search conversations..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        />
      </div>

      {/* Conversations List */}
      <div className="space-y-2">
        {filteredConversations.length === 0 ? (
          <div className="text-center py-12">
            <div className="text-gray-400 mb-4">
              <MessageCircle size={48} className="mx-auto" />
            </div>
            <h3 className="text-lg font-medium text-gray-600 mb-2">No conversations yet</h3>
            <p className="text-gray-500">Start chatting with labourers to see them here</p>
          </div>
        ) : (
          filteredConversations.map(conversation => (
            <button
              key={`${conversation.user_type}-${conversation.user_id}`}
              onClick={() => handleChatSelect(conversation)}
              className="w-full bg-white rounded-lg shadow-sm border border-gray-200 p-4 hover:shadow-md transition-shadow text-left"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="bg-blue-100 rounded-full p-2 flex items-center justify-center">
                    <MessageCircle size={20} className="text-blue-600" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-800">{conversation.user_name}</h3>
                    {conversation.skill && (
                      <p className="text-sm text-blue-600 font-medium">{conversation.skill}</p>
                    )}
                    <p className="text-sm text-gray-600 line-clamp-1 mt-1">
                      {conversation.last_message || 'No messages yet'}
                    </p>
                  </div>
                </div>
                <div className="text-xs text-gray-500">
                  {formatTime(conversation.timestamp)}
                </div>
              </div>
            </button>
          ))
        )}
      </div>
    </div>
  );
};

export default ConversationsList;