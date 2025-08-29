import React, { useState } from 'react';
import { Brain, MessageSquare, Calendar, User, Settings, Crown, Clock, CalendarDays, TrendingUp } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { chatService } from '../services/chatService';
import { Link, useNavigate } from 'react-router-dom';
import { generateAIResponse, analyzeSentiment, extractKeywords, conversationStarters, generateFollowUp } from '../utils/aiResponses';
import { authService } from '../services/authService';

export const DashboardPage: React.FC = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [message, setMessage] = useState('');
  const [currentSessionId, setCurrentSessionId] = useState<string | null>(null);
  const [chatHistory, setChatHistory] = useState([
    {
      id: 1,
      type: 'ai',
      message: conversationStarters.general[0],
      timestamp: new Date(),
      framework: 'Initial Greeting'
    }
  ]);
  const [sessionCount, setSessionCount] = useState(0);
  const [realTimeStats, setRealTimeStats] = useState({
    todaySessions: 0,
    weekSessions: 0,
    totalSessions: 0,
    totalTime: 0
  });

  // Initialize chat session when component mounts
  React.useEffect(() => {
    if (user && !currentSessionId) {
      initializeChatSession();
    }
  }, [user]);

  // Load real-time statistics
  React.useEffect(() => {
    if (user) {
      loadUserStats();
    }
  }, [user, sessionCount]);

  const loadUserStats = async () => {
    if (!user) return;
    
    try {
      const analytics = await chatService.getUserAnalytics(user.id, 30);
      const sessions = await chatService.getRecentSessions(user.id, 100);
      
      const today = new Date().toDateString();
      const weekAgo = new Date();
      weekAgo.setDate(weekAgo.getDate() - 7);
      
      const todaySessions = sessions.filter(s => 
        new Date(s.session_start).toDateString() === today
      ).length;
      
      const weekSessions = sessions.filter(s => 
        new Date(s.session_start) >= weekAgo
      ).length;
      
      const totalTime = sessions.reduce((acc, session) => {
        if (session.session_end) {
          const duration = new Date(session.session_end).getTime() - new Date(session.session_start).getTime();
          return acc + (duration / 60000); // Convert to minutes
        }
        return acc;
      }, 0);
      
      setRealTimeStats({
        todaySessions,
        weekSessions,
        totalSessions: sessions.length,
        totalTime: Math.floor(totalTime)
      });
    } catch (error) {
      console.error('Error loading user stats:', error);
    }
  };

  const initializeChatSession = async () => {
    if (!user) return;
    
    const sessionId = await chatService.createChatSession(user.id);
    if (sessionId) {
      setCurrentSessionId(sessionId);
      chatService.setCurrentSessionId(sessionId);
    }
  };

  const handleSendMessage = async () => {
    if (!message.trim()) return;
    
    // Initialize session if not exists
    if (!currentSessionId && user) {
      await initializeChatSession();
    }

    const userMessage = {
      id: chatHistory.length + 1,
      type: 'user',
      message: message,
      timestamp: new Date(),
      sentiment: analyzeSentiment(message),
      keywords: extractKeywords(message)
    };

    // Save user message to database
    if (currentSessionId && user) {
      await chatService.saveChatMessage(
        currentSessionId,
        user.id,
        'user',
        message,
        {
          sentiment: userMessage.sentiment,
          keywords: userMessage.keywords
        }
      );
    }

    // Generate AI response using psychological frameworks
    const aiResponseData = generateAIResponse({
      content: message,
      sentiment: userMessage.sentiment,
      keywords: userMessage.keywords
    });

    const aiResponse = {
      id: chatHistory.length + 2,
      type: 'ai',
      message: aiResponseData.message,
      timestamp: new Date(),
      framework: aiResponseData.framework,
      followUpQuestions: aiResponseData.followUpQuestions,
      resources: aiResponseData.resources
    };

    // Save AI message to database
    if (currentSessionId && user) {
      await chatService.saveChatMessage(
        currentSessionId,
        user.id,
        'ai',
        aiResponseData.message,
        {
          aiFramework: aiResponseData.framework,
          confidenceScore: 0.85 // Mock confidence score
        }
      );
    }

    setChatHistory([...chatHistory, userMessage, aiResponse]);
    setSessionCount(prev => prev + 1);
    setMessage('');
  };

  const handleQuickResponse = (response: string) => {
    setMessage(response);
  };

  // Calculate trial days left with real-time updates
  const [trialDaysLeft, setTrialDaysLeft] = useState(0);
  
  React.useEffect(() => {
    const updateTrialDays = () => {
      if (user?.trialEnds) {
        const daysLeft = Math.ceil((user.trialEnds.getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24));
        setTrialDaysLeft(Math.max(0, daysLeft));
      }
    };
    
    updateTrialDays();
    const interval = setInterval(updateTrialDays, 60000); // Update every minute
    
    return () => clearInterval(interval);
  }, [user?.trialEnds]);

  // End session when component unmounts
  React.useEffect(() => {
    return () => {
      if (currentSessionId) {
        chatService.endChatSession(currentSessionId);
      }
    };
  }, [currentSessionId]);

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Welcome back, {user?.name}!</h1>
              <p className="text-gray-600 mt-1">Your mental health journey continues here</p>
            </div>
            <div className="flex items-center space-x-4">
              {user?.plan === 'free' && (
                <div className="bg-yellow-50 border border-yellow-200 rounded-lg px-4 py-2">
                  <div className="flex items-center space-x-2">
                    <Clock className="h-4 w-4 text-yellow-600" />
                    <span className="text-sm font-medium text-yellow-800">
                      {trialDaysLeft} days left in trial
                    </span>
                  </div>
                </div>
              )}
              <Link
                to="/pricing"
                className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors inline-flex items-center space-x-2"
              >
                <Crown className="h-4 w-4" />
                <span>Upgrade</span>
              </Link>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <div className="space-y-4">
                <div 
                  className="flex items-center space-x-3 p-3 bg-blue-50 rounded-lg cursor-pointer hover:bg-blue-100 transition-colors"
                  onClick={() => navigate('/dashboard')}
                >
                  <MessageSquare className="h-5 w-5 text-blue-600" />
                  <span className="font-medium text-blue-900">AI Consultation</span>
                </div>
                
                <div 
                  className="flex items-center space-x-3 p-3 hover:bg-gray-50 rounded-lg cursor-pointer"
                  onClick={() => navigate('/session-history')}
                >
                  <Calendar className="h-5 w-5 text-gray-600" />
                  <span className="text-gray-700">Session History</span>
                </div>
                
                <div 
                  className="flex items-center space-x-3 p-3 hover:bg-gray-50 rounded-lg cursor-pointer"
                  onClick={() => navigate('/profile')}
                >
                  <User className="h-5 w-5 text-gray-600" />
                  <span className="text-gray-700">Profile</span>
                </div>
                
                <div 
                  className="flex items-center space-x-3 p-3 hover:bg-gray-50 rounded-lg cursor-pointer"
                  onClick={() => navigate('/settings')}
                >
                  <Settings className="h-5 w-5 text-gray-600" />
                  <span className="text-gray-700">Settings</span>
                </div>
                
                <div 
                  className="flex items-center space-x-3 p-3 hover:bg-gray-50 rounded-lg cursor-pointer"
                  onClick={() => navigate('/appointments')}
                >
                  <CalendarDays className="h-5 w-5 text-gray-600" />
                  <span className="text-gray-700">Doctor Appointments</span>
                </div>
              </div>
            </div>

            {/* Real-time Progress Stats */}
            <div className="mt-6 bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-semibold text-gray-900">Your Progress</h3>
                <TrendingUp className="h-5 w-5 text-green-600" />
              </div>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Sessions Today</span>
                  <span className="text-sm font-medium text-blue-600">{realTimeStats.todaySessions}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">This Week</span>
                  <span className="text-sm font-medium text-green-600">{realTimeStats.weekSessions}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Total Sessions</span>
                  <span className="text-sm font-medium text-purple-600">{realTimeStats.totalSessions}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Total Time</span>
                  <span className="text-sm font-medium text-orange-600">{realTimeStats.totalTime} min</span>
                </div>
              </div>
              
              {/* Progress visualization */}
              <div className="mt-4 pt-4 border-t border-gray-200">
                <div className="flex items-center justify-between text-xs text-gray-500 mb-2">
                  <span>Weekly Goal Progress</span>
                  <span>{realTimeStats.weekSessions}/5 sessions</span>
                </div>
                <div className="bg-gray-200 rounded-full h-2">
                  <div 
                    className="bg-gradient-to-r from-blue-500 to-green-500 h-2 rounded-full transition-all duration-300"
                    style={{ width: `${Math.min((realTimeStats.weekSessions / 5) * 100, 100)}%` }}
                  ></div>
                </div>
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 h-[600px] flex flex-col">
              {/* Chat Header */}
              <div className="border-b border-gray-200 p-4">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center">
                    <Brain className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">AI Psychological Consultant</h3>
                    <p className="text-sm text-green-600">● Online</p>
                    {chatHistory.length > 1 && (
                      <p className="text-xs text-gray-500 mt-1">
                        Using: {chatHistory[chatHistory.length - 1].framework}
                      </p>
                    )}
                  </div>
                </div>
              </div>

              {/* Chat Messages */}
              <div className="flex-1 overflow-y-auto p-4 space-y-4">
                {chatHistory.map((msg) => (
                  <div key={msg.id}>
                    <div className={`flex ${msg.type === 'user' ? 'justify-end' : 'justify-start'}`}>
                      <div className={`max-w-xs lg:max-w-md px-4 py-2 rounded-lg ${
                        msg.type === 'user' 
                          ? 'bg-blue-600 text-white' 
                          : 'bg-gray-100 text-gray-900'
                      }`}>
                        <p className="text-sm">{msg.message}</p>
                        {msg.type === 'user' && msg.sentiment && (
                          <p className="text-xs text-blue-200 mt-1">
                            Sentiment: {msg.sentiment}
                          </p>
                        )}
                        <p className={`text-xs mt-1 ${
                          msg.type === 'user' ? 'text-blue-100' : 'text-gray-500'
                        }`}>
                          {msg.timestamp.toLocaleTimeString()}
                        </p>
                      </div>
                    </div>
                    
                    {/* AI Follow-up Questions */}
                    {msg.type === 'ai' && msg.followUpQuestions && (
                      <div className="mt-2 ml-4">
                        <p className="text-xs text-gray-500 mb-2">Suggested responses:</p>
                        <div className="flex flex-wrap gap-2">
                          {msg.followUpQuestions.slice(0, 2).map((question, index) => (
                            <button
                              key={index}
                              onClick={() => handleQuickResponse(question)}
                              className="text-xs bg-blue-50 text-blue-700 px-2 py-1 rounded-full hover:bg-blue-100 transition-colors"
                            >
                              {question}
                            </button>
                          ))}
                        </div>
                      </div>
                    )}
                    
                    {/* Resources */}
                    {msg.type === 'ai' && msg.resources && (
                      <div className="mt-2 ml-4 p-2 bg-yellow-50 rounded-lg">
                        <p className="text-xs font-medium text-yellow-800 mb-1">Helpful Resources:</p>
                        <ul className="text-xs text-yellow-700 space-y-1">
                          {msg.resources.map((resource, index) => (
                            <li key={index}>• {resource}</li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                ))}
              </div>

              {/* Message Input */}
              <div className="border-t border-gray-200 p-4">
                {/* Quick Response Buttons */}
                <div className="mb-3 flex flex-wrap gap-2">
                  {['I feel anxious', 'I\'m stressed about work', 'I need motivation', 'I feel better today'].map((quickResponse) => (
                    <button
                      key={quickResponse}
                      onClick={() => handleQuickResponse(quickResponse)}
                      className="text-xs bg-gray-100 text-gray-700 px-3 py-1 rounded-full hover:bg-gray-200 transition-colors"
                    >
                      {quickResponse}
                    </button>
                  ))}
                </div>
                
                <div className="flex space-x-2">
                  <input
                    type="text"
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                    placeholder="Type your message here..."
                    className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                  <button
                    onClick={handleSendMessage}
                    className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors"
                  >
                    Send
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};