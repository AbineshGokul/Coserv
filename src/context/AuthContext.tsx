import React, { createContext, useContext, useState, useEffect } from 'react';
import { UserSession, UserRole, LocationArea } from '../types/index.js';
import { api } from '../services/api.js';

interface AuthContextType {
  user: UserSession | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  activeLocation: LocationArea;
  locations: LocationArea[];
  setActiveLocation: (loc: LocationArea) => void;
  login: (email: string, password?: string) => Promise<void>;
  register: (data: any) => Promise<void>;
  logout: () => void;
  switchRole: (role: UserRole) => Promise<void>;
}

const defaultLocation: LocationArea = {
  id: 'loc-ponmar',
  name: 'Ponmar',
  city: 'Chennai',
  state: 'Tamil Nadu',
  pincode: '600127',
  latitude: 12.8594,
  longitude: 80.1706,
  radiusKm: 12
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<UserSession | null>(() => {
    const saved = localStorage.getItem('coserve_user');
    if (saved) {
      try { return JSON.parse(saved); } catch {}
    }
    // Default demo customer session
    return {
      id: 'usr-customer-1',
      name: 'Abinesh Gokul',
      email: 'customer@coserve.demo',
      phone: '+91 98400 11111',
      role: 'customer',
      preferredLanguage: 'en',
      customerId: 'cust-1'
    };
  });

  const [isLoading, setIsLoading] = useState(false);
  const [locations, setLocations] = useState<LocationArea[]>([defaultLocation]);
  const [activeLocation, setActiveLocation] = useState<LocationArea>(defaultLocation);

  useEffect(() => {
    api.getLocations()
      .then(locs => {
        if (locs && locs.length > 0) {
          setLocations(locs);
          const matched = locs.find(l => l.id === activeLocation.id) || locs[0];
          setActiveLocation(matched);
        }
      })
      .catch(err => console.warn('Failed to load locations:', err));
  }, []);

  const login = async (email: string, password?: string) => {
    setIsLoading(true);
    try {
      const res = await api.login(email, password);
      setUser(res.user);
      localStorage.setItem('coserve_user', JSON.stringify(res.user));
      localStorage.setItem('coserve_token', res.token);
    } finally {
      setIsLoading(false);
    }
  };

  const register = async (data: any) => {
    setIsLoading(true);
    try {
      const res = await api.register(data);
      setUser(res.user);
      localStorage.setItem('coserve_user', JSON.stringify(res.user));
      localStorage.setItem('coserve_token', res.token);
    } finally {
      setIsLoading(false);
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('coserve_user');
    localStorage.removeItem('coserve_token');
  };

  const switchRole = async (role: UserRole) => {
    setIsLoading(true);
    try {
      const res = await api.switchDemoRole(role);
      setUser(res.user);
      localStorage.setItem('coserve_user', JSON.stringify(res.user));
      localStorage.setItem('coserve_token', res.token);
    } catch (e) {
      console.error('Role switch failed:', e);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: !!user,
        isLoading,
        activeLocation,
        locations,
        setActiveLocation,
        login,
        register,
        logout,
        switchRole
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
};
