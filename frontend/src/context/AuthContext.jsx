import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('rms_user');
    return saved ? JSON.parse(saved) : {
      id: "usr-1",
      name: "Dr. Elena Rostova",
      email: "elena.rostova@inst-science.org",
      title: "Senior AI & Quantum Research Scientist",
      institution: "Institute for Advanced Research & Technology",
      bio: "Pioneering research at the intersection of quantum computing, deep neural vision systems, and autonomous scientific discovery.",
      researchInterests: ["Quantum Machine Learning", "Computer Vision", "Neuro-symbolic AI", "Bioinformatics"],
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=ElenaRostova",
      role: "Lead Researcher"
    };
  });

  const [isAuthenticated, setIsAuthenticated] = useState(() => {
    return localStorage.getItem('rms_auth') === 'true' || true;
  });

  useEffect(() => {
    localStorage.setItem('rms_user', JSON.stringify(user));
    localStorage.setItem('rms_auth', isAuthenticated ? 'true' : 'false');
  }, [user, isAuthenticated]);

  const login = (email, password) => {
    const loggedInUser = {
      id: "usr-" + Date.now(),
      name: email.split('@')[0].replace('.', ' '),
      email,
      title: "Senior Research Fellow",
      institution: "Global Research Institute",
      bio: "Active researcher exploring multidisciplinary AI and data science domain applications.",
      researchInterests: ["AI Systems", "Data Science", "Cloud Architecture"],
      avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${encodeURIComponent(email)}`,
      role: "Researcher"
    };
    setUser(loggedInUser);
    setIsAuthenticated(true);
    return loggedInUser;
  };

  const register = (name, email, password) => {
    const newUser = {
      id: "usr-" + Date.now(),
      name,
      email,
      title: "Research Associate",
      institution: "University Research Center",
      bio: "Focused on scientific discovery, literature synthesis, and empirical experimentation.",
      researchInterests: ["Machine Learning", "Information Systems"],
      avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${encodeURIComponent(name)}`,
      role: "Researcher"
    };
    setUser(newUser);
    setIsAuthenticated(true);
    return newUser;
  };

  const logout = () => {
    setUser(null);
    setIsAuthenticated(false);
    localStorage.removeItem('rms_auth');
  };

  const updateProfile = (profileData) => {
    setUser(prev => ({ ...prev, ...profileData }));
  };

  return (
    <AuthContext.Provider value={{
      user,
      isAuthenticated,
      login,
      register,
      logout,
      updateProfile
    }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
