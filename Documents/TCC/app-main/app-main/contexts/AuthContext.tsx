import React, { createContext, useContext, useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

type UserType = 'aluno' | 'diretor' | null;

interface User {
  id: string;
  nome: string;
  email: string;
  tipo: UserType;
  escolaId?: string;
  codigoEscola?: string;
}

interface AuthContextData {
  user: User | null;
  userType: UserType;
  isAuthenticated: boolean;
  login: (email: string, senha: string) => Promise<void>;
  loginAsStudent: (userData: User) => Promise<void>;
  loginAsDirector: (userData: User) => Promise<void>;
  logout: () => Promise<void>;
  isLoading: boolean;
}

const AuthContext = createContext<AuthContextData>({} as AuthContextData);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadStoredUser();
  }, []);

  const loadStoredUser = async () => {
    try {
      const storedUser = await AsyncStorage.getItem('@erclass:user');
      if (storedUser) {
        setUser(JSON.parse(storedUser));
      }
    } catch (error) {
      console.error('Erro ao carregar usuário:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const login = async (email: string, senha: string) => {
    // Aqui você faria a chamada para sua API
    // Por enquanto, vamos simular com dados locais
    try {
      // Simulação: busca no AsyncStorage ou API
      const mockUser: User = {
        id: '1',
        nome: 'Usuário Teste',
        email: email,
        tipo: 'aluno', // ou 'diretor' baseado na resposta da API
      };

      await AsyncStorage.setItem('@erclass:user', JSON.stringify(mockUser));
      setUser(mockUser);
    } catch (error) {
      throw new Error('Erro ao fazer login');
    }
  };

  const loginAsStudent = async (userData: User) => {
    const studentData = { ...userData, tipo: 'aluno' as UserType };
    await AsyncStorage.setItem('@erclass:user', JSON.stringify(studentData));
    setUser(studentData);
  };

  const loginAsDirector = async (userData: User) => {
    const directorData = { ...userData, tipo: 'diretor' as UserType };
    await AsyncStorage.setItem('@erclass:user', JSON.stringify(directorData));
    setUser(directorData);
  };

  const logout = async () => {
    await AsyncStorage.removeItem('@erclass:user');
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        userType: user?.tipo || null,
        isAuthenticated: !!user,
        login,
        loginAsStudent,
        loginAsDirector,
        logout,
        isLoading,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth deve ser usado dentro de um AuthProvider');
  }
  return context;
};