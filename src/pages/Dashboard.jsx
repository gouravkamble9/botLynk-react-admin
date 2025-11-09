import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Check, Copy, Trash2 } from 'lucide-react';
import DashboardLayout from '../components/DashboardLayout';
import { botService } from '../services/botService';

// Confirmation Modal Component
const ConfirmationModal = ({ isOpen, onClose, onConfirm, title, message, confirmText = 'Delete', cancelText = 'Cancel' }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg shadow-xl max-w-md w-full p-6">
        <h3 className="text-lg font-medium text-gray-900 mb-2">{title}</h3>
        <p className="text-sm text-gray-600 mb-6">{message}</p>
        <div className="flex justify-end space-x-3">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md shadow-sm hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
          >
            {cancelText}
          </button>
          <button
            type="button"
            onClick={onConfirm}
            className="px-4 py-2 text-sm font-medium text-white bg-red-600 border border-transparent rounded-md shadow-sm hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500"
          >
            {confirmText}
          </button>
        </div>
      </div>
    </div>
  );
};

// Bot List Skeleton
const BotListSkeleton = ({ count = 3 }) => {
  return (
    <div className="space-y-4">
      {Array.from({ length: count }).map((_, i) => (
        <div key={i} className="group relative rounded-lg border p-4">
          <div className="flex items-start justify-between">
            <div className="flex items-start space-x-3">
              <div className="p-2 rounded-md bg-gray-100 animate-pulse">
                <div className="h-5 w-5 bg-gray-200 rounded"></div>
              </div>
              <div className="space-y-2">
                <div className="h-5 bg-gray-200 rounded w-40 animate-pulse"></div>
                <div className="flex items-center space-x-2">
                  <div className="h-5 bg-gray-100 rounded-full px-2.5 py-0.5 w-20 animate-pulse"></div>
                  <div className="h-4 bg-gray-100 rounded w-24 animate-pulse"></div>
                </div>
                <div className="h-4 bg-gray-100 rounded w-32 animate-pulse"></div>
              </div>
            </div>
            <div className="flex space-x-2">
              <div className="h-8 w-16 bg-gray-100 rounded-md animate-pulse"></div>
              <div className="h-8 w-16 bg-gray-100 rounded-md animate-pulse"></div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

// Stats Skeleton
const StatsSkeleton = () => (
  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
    {[1, 2, 3, 4].map((i) => (
      <div key={i} className="bg-white overflow-hidden shadow rounded-lg p-5">
        <div className="flex items-center">
          <div className="flex-shrink-0 h-12 w-12 bg-gray-200 rounded-full animate-pulse"></div>
          <div className="ml-5 w-0 flex-1">
            <div className="h-4 bg-gray-200 rounded w-3/4 mb-2 animate-pulse"></div>
            <div className="h-6 bg-gray-200 rounded w-1/2 animate-pulse"></div>
          </div>
        </div>
      </div>
    ))}
  </div>
);

// Mock stats - will be updated with real data
const initialStats = [
  { name: 'Total Chats', value: '0', change: '+0%', changeType: 'positive', icon: '💬' },
  { name: 'Active Bots', value: '0', change: '+0', changeType: 'positive', icon: '🤖' },
  { name: 'Avg. Response', value: '0s', change: '+0s', changeType: 'positive', icon: '⚡' },
  { name: 'Satisfaction', value: '0%', change: '+0%', changeType: 'positive', icon: '⭐' },
];

const recentActivity = [
  { 
    id: 1, 
    action: 'New message from Support Bot', 
    time: '2m ago', 
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
      </svg>
    ) 
  },
  { 
    id: 2, 
    action: 'FAQ Bot was updated', 
    time: '1h ago', 
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
        <polyline points="14 2 14 8 20 8"></polyline>
        <line x1="12" y1="18" x2="12.01" y2="18"></line>
        <line x1="12" y1="14" x2="12" y2="11"></line>
      </svg>
    ) 
  },
  { 
    id: 3, 
    action: 'New user registered', 
    time: '3h ago', 
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
        <circle cx="8.5" cy="7" r="4"></circle>
        <line x1="20" y1="8" x2="20" y2="14"></line>
        <line x1="23" y1="11" x2="17" y2="11"></line>
      </svg>
    ) 
  },
  { 
    id: 4, 
    action: 'E-commerce Bot reached 1,000 interactions', 
    time: '1d ago', 
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"></path>
        <line x1="7" y1="7" x2="7.01" y2="7"></line>
      </svg>
    ) 
  },
];

const mockChatbots = [
  { 
    id: 1, 
    name: 'Customer Support', 
    status: 'active', 
    created: '2023-10-15',
    interactions: 1245,
    category: 'Support',
    lastActive: '2m ago'
  },
  { 
    id: 2, 
    name: 'E-commerce', 
    status: 'active', 
    created: '2023-11-01',
    interactions: 876,
    category: 'Sales',
    lastActive: '1h ago'
  },
  { 
    id: 3, 
    name: 'FAQ Bot', 
    status: 'inactive', 
    created: '2023-11-05',
    interactions: 432,
    category: 'Support',
    lastActive: '3d ago'
  },
];

const Dashboard = () => {
  const [activeTab, setActiveTab] = useState('all');
  const [bots, setBots] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [stats, setStats] = useState(initialStats);
  const [copiedBotId, setCopiedBotId] = useState(null);
  const [botToDelete, setBotToDelete] = useState(null);
  const [isDeleting, setIsDeleting] = useState(false);
  const [deleteError, setDeleteError] = useState('');
  const [scriptTemplate, setScriptTemplate] = useState('');
  const navigate = useNavigate();
  const location = useLocation();

  // Fetch script template when component mounts
  useEffect(() => {
    const fetchScriptTemplate = async () => {
      try {
        const response = await botService.getScriptTemplate();
        if (response && response.data) {
          setScriptTemplate(response.data.attributes.embedded_script);
        } else {
          throw new Error('Invalid response format');
        }
      } catch (err) {
        console.error('Error fetching script template:', err);
        // Fallback to default template if API fails
        setScriptTemplate(`<!-- Add this in your HTML <head> section -->
<link
  rel="stylesheet"
  href="https://cdn.jsdelivr.net/gh/gouravkamble9/ragbot@main/index-Cu-8TfZP.css"
/>

<!-- Add this before the closing </body> tag -->
<script
  id="helper"
  type="module"
  src="https://cdn.jsdelivr.net/gh/gouravkamble9/ragbot@main/index-BQmmtwqz.js?secretKey=${'${secretKey}'}"
></script>`);
      }
    };

    fetchScriptTemplate();
  }, []);

  useEffect(() => {
    let isMounted = true;
    
    const fetchBots = async () => {
      try {
        const data = await botService.getBots();
        if (isMounted) {
          setBots(data.data);
          
          // Update stats with real data
          const activeBotsCount = data.data.filter(bot => bot.attributes.status === 'active').length;
          setStats(prevStats => 
            prevStats.map(stat => 
              stat.name === 'Active Bots' 
                ? { ...stat, value: activeBotsCount.toString() } 
                : stat
            )
          );
        }
      } catch (err) {
        console.error('Error fetching bots:', err);
        if (isMounted) {
          setError('Failed to load bots. Please try again.');
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    fetchBots();

    return () => {
      isMounted = false;
    };
  }, []);

  const filteredBots = activeTab === 'all' 
    ? bots 
    : bots.filter(bot => 
        activeTab === 'active' ? bot.attributes.status === 'active' : bot.attributes.status === 'inactive'
      );

  const handleCloseModal = () => {
    if (!isDeleting) {
      setBotToDelete(null);
      setDeleteError('');
    }
  };

  const handleDeleteClick = (bot) => {
    setBotToDelete(bot);
    setDeleteError('');
  };

  const handleConfirmDelete = async () => {
    if (!botToDelete) return;
    
    setIsDeleting(true);
    setDeleteError('');
    
    try {
      await botService.deleteBot(botToDelete.id);
      
      // Remove the deleted bot from the list and update stats
      setBots(prevBots => {
        const updatedBots = prevBots.filter(bot => bot.id !== botToDelete.id);
        const activeBotsCount = updatedBots.filter(bot => bot.attributes.status === 'active').length;
        
        setStats(prevStats => 
          prevStats.map(stat => 
            stat.name === 'Active Bots' 
              ? { ...stat, value: activeBotsCount.toString() } 
              : stat
          )
        );
        
        return updatedBots;
      });
      
      setBotToDelete(null);
    } catch (err) {
      console.error('Error deleting bot:', err);
      setDeleteError(err.message || 'Failed to delete bot. Please try again.');
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <DashboardLayout>
      {/* Delete Confirmation Modal */}
      <ConfirmationModal
        isOpen={!!botToDelete}
        onClose={handleCloseModal}
        onConfirm={handleConfirmDelete}
        title="Delete Chatbot"
        message={
          <>
            <p>Are you sure you want to delete <span className="font-semibold">{botToDelete?.attributes?.name}</span>?</p>
            <p className="mt-2 text-sm text-red-600">This action cannot be undone.</p>
            {deleteError && (
              <p className="mt-2 text-sm text-red-600">{deleteError}</p>
            )}
          </>
        }
        confirmText={isDeleting ? 'Deleting...' : 'Delete'}
        confirmDisabled={isDeleting}
      />
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-semibold tracking-tight">Dashboard</h1>
            <p className="text-muted-foreground">Welcome back! Here's what's happening with your bots.</p>
          </div>
          <Link
            to="/create-bot"
            className="inline-flex items-center justify-center rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 bg-primary text-primary-foreground hover:bg-primary/90 h-10 px-4 py-2"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mr-2 h-4 w-4">
              <path d="M12 5v14m-7-7h14"></path>
            </svg>
            New Chatbot
          </Link>
        </div>

        {/* Stats */}
        {loading ? (
          <StatsSkeleton />
        ) : (
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {stats.map((stat) => (
              <div key={stat.name} className="rounded-lg border bg-card p-6 shadow-sm">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">{stat.name}</p>
                    <h3 className="text-2xl font-bold">{stat.value}</h3>
                  </div>
                  <div className="rounded-full bg-primary/10 p-3">
                    <span className="text-primary">{stat.icon}</span>
                  </div>
                </div>
                <p className={`mt-2 text-sm ${
                  stat.changeType === 'positive' ? 'text-[#2563eb]' : 'text-red-500'
                }`}>
                  {stat.change} from last month
                </p>
              </div>
            ))}
          </div>
        )}
        <div className="grid gap-6 lg:grid-cols-3">
          {/* Chatbots List */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold">My Chatbots</h2>
              <div className="inline-flex items-center justify-center rounded-md bg-muted p-1 text-muted-foreground">
                {['all', 'active', 'inactive'].map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`inline-flex items-center justify-center whitespace-nowrap rounded-sm px-3 py-1 text-sm font-medium transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                      activeTab === tab ? 'bg-background text-foreground shadow-sm' : 'text-muted-foreground'
                    }`}
                  >
                    {tab.charAt(0).toUpperCase() + tab.slice(1)}
                  </button>
                ))}
              </div>
            </div>

            {loading ? (
              <BotListSkeleton count={3} />
            ) : error ? (
              <div className="rounded-md bg-red-50 p-4">
                <div className="flex">
                  <div className="flex-shrink-0">
                    <svg className="h-5 w-5 text-red-400" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <div className="ml-3">
                    <h3 className="text-sm font-medium text-red-800">Error loading bots</h3>
                    <div className="mt-2 text-sm text-red-700">
                      <p>{error}</p>
                    </div>
                  </div>
                </div>
              </div>
            ) : filteredBots.length > 0 ? (
              <div className="grid gap-4">
                {filteredBots.map((bot) => {
                  const attributes = bot.attributes || {};
                  return (
                    <div 
                      key={bot.id} 
                      className="group relative rounded-lg border p-4 hover:border-primary/50 transition-colors"
                    >
                      <div className="flex items-start justify-between">
                        <div className="flex items-start space-x-3">
                          <div className={`p-2 rounded-md ${
                            attributes.status === 'active' ? 'bg-[#2563eb]/10 text-[#2563eb]' : 'bg-gray-100 text-gray-500'
                          }`}>
                          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                          </svg>
                        </div>
                        <div>
                          <h3 className="font-medium">{attributes.name}</h3>
                          <div className="flex items-center space-x-2 mt-1">
                            <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${
                              attributes.status === 'active' 
                                ? 'bg-[#2563eb]/10 text-[#2563eb]' 
                                : 'bg-gray-100 text-gray-800'
                            }`}>
                              {attributes.status ? (attributes.status.charAt(0).toUpperCase() + attributes.status.slice(1)) : 'Inactive'}
                            </span>
                            {attributes.website && (
                              <a 
                                href={attributes.website.startsWith('http') ? attributes.website : `https://${attributes.website}`} 
                                target="_blank" 
                                rel="noopener noreferrer"
                                className="text-xs text-[#2563eb] hover:underline"
                                onClick={(e) => e.stopPropagation()}
                              >
                                {attributes.website.replace(/^https?:\/\//, '')}
                              </a>
                            )}
                          </div>
                          {attributes.secretKey && (
                            <div className="mt-1">
                              <span className="text-xs text-muted-foreground">Key: </span>
                              <span className="text-xs font-mono bg-gray-100 px-1.5 py-0.5 rounded">
                                {attributes.secretKey.substring(0, 8)}...
                              </span>
                            </div>
                          )}
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-medium">
                          {new Date(attributes.createdAt).toLocaleDateString()}
                        </p>
                        <p className="text-xs text-muted-foreground">Created</p>
                      </div>
                    </div>
                    
                    <div className="mt-3 pt-3 border-t flex items-center justify-between">
                      {attributes.knowledgeBase && (
                        <p className="text-xs text-muted-foreground truncate max-w-[200px]">
                          Knowledge Base: <span className="text-foreground">
                            {attributes.knowledgeBase.length > 30 
                              ? `${attributes.knowledgeBase.substring(0, 30)}...` 
                              : attributes.knowledgeBase}
                          </span>
                        </p>
                      )}
                      <div className="flex space-x-2 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button className="p-1.5 rounded-md hover:bg-accent text-muted-foreground hover:text-foreground">
                          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
                            <circle cx="12" cy="12" r="3"></circle>
                          </svg>
                        </button>
                        <Link 
                          to={`/bots/${bot.id}/edit`}
                          className="p-1.5 rounded-md hover:bg-accent text-muted-foreground hover:text-foreground"
                          onClick={(e) => e.stopPropagation()}
                        >
                          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path>
                            <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path>
                          </svg>
                        </Link>
                        <button 
                          className="p-1.5 rounded-md hover:bg-destructive/10 text-muted-foreground hover:text-destructive"
                              onClick={(e) => {
                                e.stopPropagation();
                                handleDeleteClick(bot);
                              }}
                              disabled={isDeleting}
                              title="Delete bot"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                        <div className="relative group">
                          <button 
                            className="p-1.5 rounded-md hover:bg-accent text-muted-foreground hover:text-foreground"
                            onClick={async () => {
                              if (attributes.secretKey && scriptTemplate) {
                                try {
                                  // Replace the ${secretKey} placeholder with the actual secret key
                                  const script = scriptTemplate.replace('${secretKey}', attributes.secretKey);
                                  await navigator.clipboard.writeText(script);
                                  setCopiedBotId(bot.id);
                                  setTimeout(() => setCopiedBotId(null), 2000);
                                } catch (err) {
                                  console.error('Failed to copy script:', err);
                                }
                              }
                            }}
                          >
                            {copiedBotId === bot.id ? (
                              <Check className="w-4 h-4 text-green-500" />
                            ) : (
                              <Copy className="w-4 h-4" />
                            )}
                          </button>
                          <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 px-2 py-1 bg-gray-800 text-white text-xs rounded whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
                            {copiedBotId === bot.id ? 'Copied!' : 'Copy Script'}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>)
})}
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center rounded-lg border-2 border-dashed border-muted p-8 text-center">
                <div className="rounded-full bg-primary/10 p-4 text-primary">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"></path>
                    <polyline points="14 2 14 8 20 8"></polyline>
                    <path d="M16 13H8"></path>
                    <path d="M16 17H8"></path>
                    <path d="M10 9H8"></path>
                  </svg>
                </div>
                <h3 className="mt-4 text-lg font-medium">No chatbots yet</h3>
                <p className="mb-4 mt-2 text-sm text-muted-foreground">
                  Get started by creating a new chatbot
                </p>
                <Link
                  to="/create-bot"
                  className="inline-flex items-center justify-center rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 bg-primary text-primary-foreground hover:bg-primary/90 h-10 px-4 py-2"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mr-2 h-4 w-4">
                    <path d="M12 5v14m-7-7h14"></path>
                  </svg>
                  New Chatbot
                </Link>
              </div>
            )}
          </div>

          {/* Recent Activity */}
          <div className="space-y-6">
            <div className="rounded-lg border">
              <div className="flex items-center justify-between p-4 border-b">
                <h3 className="font-medium">Recent Activity</h3>
                <button className="text-sm text-primary hover:underline">View all</button>
              </div>
              <div className="divide-y">
                {recentActivity.map((activity) => (
                  <div key={activity.id} className="p-4 hover:bg-muted/50 transition-colors">
                    <div className="flex items-start space-x-3">
                      <div className="flex-shrink-0 rounded-md bg-primary/10 p-2 text-primary">
                        {activity.icon}
                      </div>
                      <div className="flex-1">
                        <p className="text-sm font-medium">{activity.action}</p>
                        <p className="mt-1 text-xs text-muted-foreground">{activity.time}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Quick Actions */}
            <div className="space-y-4">
              <h3 className="font-medium">Quick Actions</h3>
              <div className="grid gap-3">
                <button className="flex items-center justify-between rounded-md border p-4 hover:border-primary/50 transition-colors">
                  <div className="flex items-center space-x-3">
                    <div className="rounded-md bg-green-100 p-2 text-green-600">
                      <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M12 5v14m-7-7h14"></path>
                      </svg>
                    </div>
                    <span className="text-sm font-medium">New Chatbot</span>
                  </div>
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 12h14M12 5l7 7-7 7"></path>
                  </svg>
                </button>
                
                <button className="flex items-center justify-between rounded-md border p-4 hover:border-primary/50 transition-colors">
                  <div className="flex items-center space-x-3">
                    <div className="rounded-md bg-blue-100 p-2 text-blue-600">
                      <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
                        <polyline points="7 10 12 15 17 10"></polyline>
                        <line x1="12" y1="15" x2="12" y2="3"></line>
                      </svg>
                    </div>
                    <span className="text-sm font-medium">Export Data</span>
                  </div>
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 12h14M12 5l7 7-7 7"></path>
                  </svg>
                </button>
                
                <button className="flex items-center justify-between rounded-md border p-4 hover:border-primary/50 transition-colors">
                  <div className="flex items-center space-x-3">
                    <div className="rounded-md bg-purple-100 p-2 text-purple-600">
                      <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <circle cx="12" cy="12" r="3"></circle>
                        <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9c.4.7.4 1.6 0 2.3v.2a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33h-.2a1.65 1.65 0 0 0-1.51 1.51v0"></path>
                      </svg>
                    </div>
                    <span className="text-sm font-medium">Settings</span>
                  </div>
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 12h14M12 5l7 7-7 7"></path>
                  </svg>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default Dashboard;
