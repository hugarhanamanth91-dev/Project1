import { createContext, useContext, useState, useEffect } from 'react';
import axios from 'axios';

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const checkUserLoggedIn = async () => {
      const userInfo = localStorage.getItem('userInfo');
      if (userInfo) {
        const parsedInfo = JSON.parse(userInfo);
        try {
          const config = {
            headers: {
              Authorization: `Bearer ${parsedInfo.token}`,
            },
          };
          const { data } = await axios.get('/api/auth/profile', config);
          setUser({ ...data, token: parsedInfo.token });
        } catch (error) {
          console.error("Token invalid or expired");
          localStorage.removeItem('userInfo');
        }
      }
      setLoading(false);
    };

    checkUserLoggedIn();
  }, []);

  const login = async (email, password) => {
    const config = {
      headers: {
        'Content-Type': 'application/json',
      },
    };
    
    const { data } = await axios.post('/api/auth/login', { email, password }, config);
    localStorage.setItem('userInfo', JSON.stringify(data));
    setUser(data);
    return data;
  };

  const register = async (email, password) => {
    const config = {
      headers: {
        'Content-Type': 'application/json',
      },
    };
    
    const { data } = await axios.post('/api/auth/register', { email, password }, config);
    localStorage.setItem('userInfo', JSON.stringify(data));
    setUser(data);
    return data;
  };

  const logout = () => {
    localStorage.removeItem('userInfo');
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, register, logout, loading }}>
      {!loading && children}
    </AuthContext.Provider>
  );
};
