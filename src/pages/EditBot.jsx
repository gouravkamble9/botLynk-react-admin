import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import DashboardLayout from '../components/DashboardLayout';
import { botService } from '../services/botService';

const EditBot = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    website: '',
    knowledgeBase: '',
    primaryColor: '#2563eb' // Default primary color
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    const fetchBot = async () => {
      try {
        const { data } = await botService.getBot(id);
        setFormData({
          name: data.attributes.name,
          website: data.attributes.website,
          knowledgeBase: data.attributes.knowledgeBase,
          primaryColor: data.attributes.primaryColor || '#2563eb',
        });
      } catch (err) {
        setError('Failed to load bot. Please try again.');
        console.error('Error fetching bot:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchBot();
  }, [id]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      await botService.updateBot(id, {
        name: formData.name,
        website: formData.website,
        knowledgeBase: formData.knowledgeBase,
        primaryColor: formData.primaryColor
      });
      
      navigate('/dashboard');
    } catch (err) {
      setError(err.message || 'Failed to update bot. Please try again.');
      console.error('Error updating bot:', err);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (loading) {
    return (
      <DashboardLayout>
        <div className="flex items-center justify-center h-64">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <div className="max-w-3xl mx-auto">
        <div className="mb-6">
          <h1 className="text-2xl font-semibold">Edit Bot</h1>
          <p className="text-muted-foreground">Update your bot details below</p>
        </div>

        {error && (
          <div className="mb-6 p-4 bg-red-50 text-red-700 rounded-md">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
              Bot Name
            </label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary"
              required
            />
          </div>

          <div>
            <label htmlFor="website" className="block text-sm font-medium text-gray-700 mb-1">
              Website Domain (e.g., example.com)
            </label>
            <input
              type="text"
              id="website"
              name="website"
              value={formData.website}
              onChange={handleChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary"
              required
            />
          </div>

          <div>
            <label htmlFor="knowledgeBase" className="block text-sm font-medium text-gray-700 mb-1">
              Knowledge Base
            </label>
            <textarea
              id="knowledgeBase"
              name="knowledgeBase"
              rows={8}
              value={formData.knowledgeBase}
              onChange={handleChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary"
              required
            />
          </div>

          <div className="space-y-2">
            <label className="block text-sm font-medium text-gray-700">
              Primary Color
            </label>
            <div className="flex items-center space-x-3">
              <div className="relative">
                <div 
                  className="w-10 h-10 rounded-md border-2 border-gray-200 shadow-sm cursor-pointer flex items-center justify-center"
                  style={{ backgroundColor: formData.primaryColor }}
                  onClick={() => document.getElementById('colorPicker').click()}
                >
                  <input
                    type="color"
                    id="colorPicker"
                    name="primaryColor"
                    value={formData.primaryColor}
                    onChange={handleChange}
                    className="absolute opacity-0 w-0 h-0"
                  />
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.486M7 17h.01" />
                  </svg>
                </div>
              </div>
              <span className="text-sm font-mono bg-gray-100 px-2 py-1 rounded">
                {formData.primaryColor.toUpperCase()}
              </span>
            </div>
            
            <div className="mt-2">
              <p className="text-xs text-gray-500 mb-2">Or choose a preset:</p>
              <div className="grid grid-cols-6 gap-2">
                {['#2563eb', '#3b82f6', '#6366f1', '#8b5cf6', '#ec4899', '#f43f5e', '#10b981', '#14b8a6', '#0ea5e9', '#f59e0b', '#f97316', '#6b7280'].map((color) => (
                  <button
                    key={color}
                    type="button"
                    className="w-6 h-6 rounded-full border-2 border-transparent hover:border-gray-300 transition-colors"
                    style={{ backgroundColor: color }}
                    onClick={() => setFormData(prev => ({ ...prev, primaryColor: color }))}
                    title={color.toUpperCase()}
                  >
                    {formData.primaryColor === color && (
                      <div className="w-full h-full flex items-center justify-center bg-white bg-opacity-30 rounded-full">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3 text-white" viewBox="0 0 20 20" fill="currentColor">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                      </div>
                    )}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="flex justify-end space-x-3 pt-4">
            <button
              type="button"
              onClick={() => navigate('/dashboard')}
              className="px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#2563eb]"
              disabled={isSubmitting}
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-[#2563eb] hover:bg-[#1d4ed8] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#2563eb] disabled:opacity-50 transition-colors duration-200"
              disabled={isSubmitting}
            >
              {isSubmitting ? 'Updating...' : 'Update Bot'}
            </button>
          </div>
        </form>
      </div>
    </DashboardLayout>
  );
};

export default EditBot;
