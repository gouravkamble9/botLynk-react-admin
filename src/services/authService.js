const BASE_URL = import.meta.env.VITE_API_BASE_URL;

const authService = {
  register: async (username, email, password) => {
    const response = await fetch(`${BASE_URL}/auth/local/register`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ username, email, password })
    });
    
    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.error?.message || 'Registration failed');
    }
    
    return await response.json();
  },
  
  login: async (identifier, password) => {
    const response = await fetch(`${BASE_URL}/auth/local`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ identifier, password })
    });
    
    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.error?.message || 'Authentication failed');
    }
    
    return await response.json();
  },
  // Add more authentication-related methods here as needed
};

export default authService;
