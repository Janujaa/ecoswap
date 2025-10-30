import { createContext, useState, useContext, useEffect } from "react";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  // Check if user is logged in on mount
  useEffect(() => {
    const savedUser = localStorage.getItem("user");
    if (savedUser) {
      setUser(JSON.parse(savedUser));
      setIsAuthenticated(true);
    }
  }, []);

  const login = (email) => {
    // Mock login - in production, this would call an API and validate password
    const mockUser = {
      id: 1,
      name: "Januja",
      email: email,
      location: "Chennai",
      avatar: "https://images.unsplash.com/photo-1501004318641-b39e6451bec6?w=150&h=150&fit=crop",
    };
    
    setUser(mockUser);
    setIsAuthenticated(true);
    localStorage.setItem("user", JSON.stringify(mockUser));
    return true;
  };

  const register = (name, email, _password, location) => {
    // Mock registration - in production, password would be validated and hashed
    const newUser = {
      id: Date.now(),
      name,
      email,
      location,
      avatar: "https://images.unsplash.com/photo-1501004318641-b39e6451bec6?w=150&h=150&fit=crop",
    };
    
    setUser(newUser);
    setIsAuthenticated(true);
    localStorage.setItem("user", JSON.stringify(newUser));
    return true;
  };

  const logout = () => {
    setUser(null);
    setIsAuthenticated(false);
    localStorage.removeItem("user");
  };

  return (
    <AuthContext.Provider value={{ user, isAuthenticated, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
