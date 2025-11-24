import React, { createContext, useContext, useState, useEffect } from 'react'

interface User {
  id: string
  name: string
  email: string
  role: 'patient' | 'nutritionist'
  avatar?: string
  crn?: string
  status?: 'pending' | 'approved' | 'rejected'
}

interface AuthContextType {
  user: User | null
  login: (email: string, password: string) => Promise<void>
  logout: () => void
  register: (userData: any) => Promise<void>
  isAuthenticated: boolean
  isLoading: boolean
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // Verificar se há um usuário salvo no localStorage
    const savedUser = localStorage.getItem('nutrilho_user')
    if (savedUser) {
      setUser(JSON.parse(savedUser))
    }
    setIsLoading(false)
  }, [])

  const login = async (email: string, _password: string) => {
    setIsLoading(true)
    try {
      // Simulação de login - substituir por API real
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      const mockUser: User = {
        id: '1',
        name: 'Usuário Teste',
        email,
        role: email.includes('nutri') ? 'nutritionist' : 'patient',
        avatar: 'https://ui-avatars.com/api/?name=' + encodeURIComponent('Usuário Teste'),
        status: 'approved'
      }
      
      setUser(mockUser)
      localStorage.setItem('nutrilho_user', JSON.stringify(mockUser))
    } catch (error) {
      throw new Error('Erro ao fazer login')
    } finally {
      setIsLoading(false)
    }
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem('nutrilho_user')
  }

  const register = async (userData: any) => {
    setIsLoading(true)
    try {
      // Simulação de registro - substituir por API real
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      const newUser: User = {
        id: Date.now().toString(),
        name: userData.name,
        email: userData.email,
        role: userData.role,
        avatar: 'https://ui-avatars.com/api/?name=' + encodeURIComponent(userData.name),
        crn: userData.crn,
        status: userData.role === 'nutritionist' ? 'pending' : 'approved'
      }
      
      setUser(newUser)
      localStorage.setItem('nutrilho_user', JSON.stringify(newUser))
    } catch (error) {
      throw new Error('Erro ao criar conta')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        login,
        logout,
        register,
        isAuthenticated: !!user,
        isLoading,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}
