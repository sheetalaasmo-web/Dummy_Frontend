// import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
// import { User, UserRole } from '@/types';
// import { seedUsers, generateId } from '@/utils/seedData';
// import { toast } from 'sonner';

// interface AuthContextType {
//   user: User | null;
//   users: User[];
//   isAuthenticated: boolean;
//   login: (username: string, password: string) => boolean;
//   logout: () => void;
//   createUser: (userData: Omit<User, 'id' | 'createdAt' | 'updatedAt'>) => boolean;
//   updateUser: (id: string, userData: Partial<User>) => boolean;
//   deleteUser: (id: string) => boolean;
//   toggleUserActive: (id: string) => boolean;
//   canManageUsers: () => boolean;
//   hasModuleAccess: (module: string) => boolean;
// }

// const AuthContext = createContext<AuthContextType | undefined>(undefined);

// export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
//   const [user, setUser] = useState<User | null>(null);
//   const [users, setUsers] = useState<User[]>([]);
//   const [isAuthenticated, setIsAuthenticated] = useState(false);

//   // Load users and auth state from localStorage
//   useEffect(() => {
//     const storedUsers = localStorage.getItem('berry_users');
//     if (storedUsers) {
//       setUsers(JSON.parse(storedUsers));
//     } else {
//       // Initialize with seed users
//       localStorage.setItem('berry_users', JSON.stringify(seedUsers));
//       setUsers(seedUsers);
//     }

//     const storedAuth = localStorage.getItem('berry_auth');
//     if (storedAuth) {
//       const authData = JSON.parse(storedAuth);
//       setUser(authData.user);
//       setIsAuthenticated(true);
//     }
//   }, []);

//   // Persist users to localStorage
//   useEffect(() => {
//     if (users.length > 0) {
//       localStorage.setItem('berry_users', JSON.stringify(users));
//     }
//   }, [users]);

//   const login = (username: string, password: string): boolean => {
//     const foundUser = users.find(
//       (u) => u.username === username && u.password === password && u.isActive
//     );
    
//     if (foundUser) {
//       setUser(foundUser);
//       setIsAuthenticated(true);
//       localStorage.setItem('berry_auth', JSON.stringify({ user: foundUser }));
//       toast.success(`Welcome back, ${foundUser.username}!`);
//       return true;
//     }
    
//     toast.error('Invalid credentials or account inactive');
//     return false;
//   };

//   const logout = () => {
//     setUser(null);
//     setIsAuthenticated(false);
//     localStorage.removeItem('berry_auth');
//     toast.info('Logged out successfully');
//   };

//   const createUser = (userData: Omit<User, 'id' | 'createdAt' | 'updatedAt'>): boolean => {
//     if (!canManageUsers()) {
//       toast.error('You do not have permission to create users');
//       return false;
//     }

//     const exists = users.some((u) => u.username === userData.username || u.email === userData.email);
//     if (exists) {
//       toast.error('Username or email already exists');
//       return false;
//     }

//     const newUser: User = {
//       ...userData,
//       id: generateId(),
//       createdAt: new Date().toISOString(),
//       updatedAt: new Date().toISOString(),
//     };

//     setUsers((prev) => [...prev, newUser]);
//     toast.success('User created successfully');
//     return true;
//   };

//   const updateUser = (id: string, userData: Partial<User>): boolean => {
//     if (!canManageUsers()) {
//       toast.error('You do not have permission to update users');
//       return false;
//     }

//     setUsers((prev) =>
//       prev.map((u) =>
//         u.id === id
//           ? { ...u, ...userData, updatedAt: new Date().toISOString() }
//           : u
//       )
//     );
//     toast.success('User updated successfully');
//     return true;
//   };

//   const deleteUser = (id: string): boolean => {
//     if (!canManageUsers()) {
//       toast.error('You do not have permission to delete users');
//       return false;
//     }

//     const targetUser = users.find((u) => u.id === id);
//     if (targetUser?.role === 'superadmin') {
//       toast.error('Cannot delete superadmin account');
//       return false;
//     }

//     setUsers((prev) => prev.filter((u) => u.id !== id));
//     toast.success('User deleted successfully');
//     return true;
//   };

//   const toggleUserActive = (id: string): boolean => {
//     if (!canManageUsers()) {
//       toast.error('You do not have permission to modify users');
//       return false;
//     }

//     const targetUser = users.find((u) => u.id === id);
//     if (targetUser?.role === 'superadmin') {
//       toast.error('Cannot deactivate superadmin account');
//       return false;
//     }

//     setUsers((prev) =>
//       prev.map((u) =>
//         u.id === id
//           ? { ...u, isActive: !u.isActive, updatedAt: new Date().toISOString() }
//           : u
//       )
//     );
//     toast.success('User status updated');
//     return true;
//   };

//   const canManageUsers = (): boolean => {
//     return user?.role === 'superadmin';
//   };

//   const hasModuleAccess = (module: string): boolean => {
//     if (!user) return false;
//     // All roles have access to modules 1, 2, 3
//     const moduleAccess: Record<UserRole, string[]> = {
//       superadmin: ['module1', 'module2', 'module3', 'users', 'settings'],
//       admin: ['module1', 'module2', 'module3', 'settings'],
//       subadmin: ['module1', 'module2', 'module3', 'settings'],
//     };
//     return moduleAccess[user.role]?.includes(module) ?? false;
//   };

//   return (
//     <AuthContext.Provider
//       value={{
//         user,
//         users,
//         isAuthenticated,
//         login,
//         logout,
//         createUser,
//         updateUser,
//         deleteUser,
//         toggleUserActive,
//         canManageUsers,
//         hasModuleAccess,
//       }}
//     >
//       {children}
//     </AuthContext.Provider>
//   );
// };

// export const useAuth = () => {
//   const context = useContext(AuthContext);
//   if (context === undefined) {
//     throw new Error('useAuth must be used within an AuthProvider');
//   }
//   return context;
// };




import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { User, UserRole } from '@/types';
import { toast } from 'sonner';
import api from '@/services/api';

interface AuthContextType {
  user: User | null;
  users: User[];
  isAuthenticated: boolean;
  login: (username: string, password: string) => Promise<boolean>;
  logout: () => void;
  createUser: (userData: Omit<User, '_id' | 'createdAt' | 'updatedAt'>) => Promise<boolean>;
  updateUser: (id: string, userData: Partial<User>) => Promise<boolean>;
  deleteUser: (id: string) => Promise<boolean>;
  toggleUserActive: (id: string) => Promise<boolean>;
  canManageUsers: () => boolean;
  hasModuleAccess: (module: string) => boolean;
  fetchUsers: () => void;
  loading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [users, setUsers] = useState<User[]>([]);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem('berry_token');
    const storedUser = localStorage.getItem('berry_user');

    if (token && storedUser) {
      try {
        setUser(JSON.parse(storedUser));
        setIsAuthenticated(true);
      } catch (e) {
        logout();
      }
    }
    setLoading(false);
  }, []);
  
  const fetchUsers = async () => {
    if (user?.role === 'superadmin') {
      try {
        const response = await api.get('/users');
        setUsers(response.data.data);
      } catch (error) {
        console.error("Failed to fetch users", error);
      }
    }
  };

  const login = async (username: string, password: string): Promise<boolean> => {
    try {
      const response = await api.post('/auth/login', { username, password });
      const { token, user: loggedInUser } = response.data.data;
      
      localStorage.setItem('berry_token', token);
      localStorage.setItem('berry_user', JSON.stringify(loggedInUser));
      
      setUser(loggedInUser);
      setIsAuthenticated(true);
      
      toast.success(`Welcome back, ${loggedInUser.username}!`);
      return true;
    } catch (error) {
      console.error("Login failed", error);
      return false;
    }
  };

  const logout = () => {
    setUser(null);
    setIsAuthenticated(false);
    localStorage.removeItem('berry_token');
    localStorage.removeItem('berry_user');
    if (window.location.pathname !== '/login') {
      toast.info('Logged out successfully');
      window.location.href = '/login';
    }
  };

  const createUser = async (userData: Omit<User, '_id' | 'createdAt' | 'updatedAt'>): Promise<boolean> => {
     try {
        await api.post('/users', userData);
        toast.success('User created successfully');
        await fetchUsers();
        return true;
     } catch (error) {
        return false;
     }
  };
  
  const updateUser = async (id: string, userData: Partial<User>): Promise<boolean> => {
    try {
        await api.put(`/users/${id}`, userData);
        toast.success('User updated successfully');
        await fetchUsers();
        return true;
    } catch(error) {
        return false;
    }
  };

  const deleteUser = async (id: string): Promise<boolean> => {
     try {
        await api.delete(`/users/${id}`);
        toast.success('User deleted successfully');
        await fetchUsers();
        return true;
     } catch (error) {
        return false;
     }
  };
  
  const toggleUserActive = async (id: string): Promise<boolean> => {
    try {
        await api.patch(`/users/${id}/toggle-active`);
        toast.success('User status updated');
        await fetchUsers();
        return true;
    } catch (error) {
        return false;
    }
  };
  
  const canManageUsers = (): boolean => {
    return user?.role === 'superadmin';
  };

  const hasModuleAccess = (module: string): boolean => {
    if (!user) return false;
    const moduleAccess: Record<UserRole, string[]> = {
      superadmin: ['dashboard', 'module1', 'module2', 'module3', 'users', 'settings'],
      admin: ['dashboard', 'module1', 'module2', 'module3', 'settings'],
      subadmin: ['dashboard', 'module1', 'module2', 'module3', 'settings'],
    };
    return moduleAccess[user.role]?.includes(module) ?? false;
  };

  if (loading) {
      return (
        <div className="min-h-screen flex items-center justify-center">
            <div className="h-8 w-8 border-4 border-primary border-t-transparent rounded-full animate-spin" />
        </div>
      );
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        users,
        isAuthenticated,
        login,
        logout,
        createUser,
        updateUser,
        deleteUser,
        toggleUserActive,
        canManageUsers,
        hasModuleAccess,
        fetchUsers,
        loading,
      }}
    >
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