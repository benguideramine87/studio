
'use client';

import React, { createContext, useState, useContext, ReactNode } from 'react';
import type { User } from '@/lib/types';
import { mockUser } from '@/lib/mock-data';

interface AuthContextType {
  user: User | null;
  login: () => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  // Start with no user logged in
  const [user, setUser] = useState<User | null>(null);

  const login = () => {
    // In a real app, this would be the result of a successful API call
    setUser(mockUser);
  };

  const logout = () => {
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
