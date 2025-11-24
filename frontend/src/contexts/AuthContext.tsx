import React, { createContext, useContext, useState, useEffect } from 'react'
import { UserRepository, PatientRepository, NutritionistRepository } from '../database'

interface User {
  id: string
  name: string
  email: string
  role: 'patient' | 'nutritionist'
  avatar?: string
  crn?: string
  status?: 'pending' | 'approved' | 'rejected'
  phone?: string
  birth_date?: string
  city?: string
  state?: string
}

interface AuthContextType {
  user: User | null
  login: (email: string, password: string) => Promise<void>
  logout: () => void
  register: (userData: any) => Promise<void>
  updateProfile: (data: Partial<User>) => Promise<void>
  isAuthenticated: boolean
  isLoading: boolean
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // Verificar se há um usuário salvo no localStorage (apenas ID)
    const savedUserId = localStorage.getItem('nutrilho_user_id')
    if (savedUserId) {
      try {
        // Buscar dados completos do banco
        const userData = UserRepository.findById(savedUserId)
        if (userData) {
          // Buscar dados adicionais do perfil
          let additionalData = {}
          if (userData.role === 'NUTRITIONIST') {
            const nutriData = NutritionistRepository.findByUserId(savedUserId)
            if (nutriData) {
              additionalData = { crn: nutriData.crn }
            }
          }

          setUser({
            id: userData.id,
            name: userData.name,
            email: userData.email,
            role: userData.role.toLowerCase() as 'patient' | 'nutritionist',
            avatar: userData.avatar || undefined,
            status: userData.status.toLowerCase() as any,
            ...additionalData
          })
        } else {
          // Usuário não encontrado, limpar localStorage
          localStorage.removeItem('nutrilho_user_id')
        }
      } catch (error) {
        console.error('Erro ao carregar usuário:', error)
        localStorage.removeItem('nutrilho_user_id')
      }
    }
    setIsLoading(false)
  }, [])

  const login = async (email: string, password: string) => {
    setIsLoading(true)
    try {
      // Buscar usuário por email no banco
      const userData = UserRepository.findByEmail(email)
      
      if (!userData) {
        throw new Error('Email ou senha incorretos')
      }

      // TODO: Implementar hash de senha antes de produção
      // Por ora, comparação direta (INSEGURO - apenas para desenvolvimento)
      if (userData.password !== password) {
        throw new Error('Email ou senha incorretos')
      }

      // Verificar status de aprovação para nutricionistas
      if (userData.role === 'NUTRITIONIST' && userData.status === 'PENDING') {
        throw new Error('Sua conta ainda está aguardando aprovação')
      }

      if (userData.status === 'REJECTED') {
        throw new Error('Sua conta foi rejeitada')
      }

      // Buscar dados adicionais do perfil
      let additionalData = {}
      if (userData.role === 'NUTRITIONIST') {
        const nutriData = NutritionistRepository.findByUserId(userData.id)
        if (nutriData) {
          additionalData = { crn: nutriData.crn }
        }
      }

      // Salvar ID no localStorage
      localStorage.setItem('nutrilho_user_id', userData.id)
      
      // Atualizar estado
      setUser({
        id: userData.id,
        name: userData.name,
        email: userData.email,
        role: userData.role.toLowerCase() as 'patient' | 'nutritionist',
        avatar: userData.avatar || undefined,
        status: userData.status.toLowerCase() as any,
        ...additionalData
      })
      
    } catch (error) {
      console.error('Erro ao fazer login:', error)
      throw error
    } finally {
      setIsLoading(false)
    }
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem('nutrilho_user_id')
  }

  const register = async (userData: any) => {
    setIsLoading(true)
    try {
      // Verificar se email já existe
      const existingUser = UserRepository.findByEmail(userData.email)
      if (existingUser) {
        throw new Error('Este email já está cadastrado')
      }

      // Criar usuário
      const userId = UserRepository.create({
        name: userData.name,
        email: userData.email,
        password: userData.password, // TODO: Hash password antes de produção
        role: userData.role.toUpperCase(),
        status: userData.role === 'patient' ? 'APPROVED' : 'PENDING',
        phone: userData.phone,
        avatar: userData.avatar,
        email_verified: 0
      })

      // Criar perfil específico (rollback manual se falhar)
      try {
        if (userData.role === 'patient') {
          PatientRepository.create({
            user_id: userId,
            age: userData.age || 0,
            gender: userData.gender || 'OTHER',
            current_weight: userData.weight || 0,
            target_weight: userData.targetWeight || 0,
            height: userData.height || 0,
            goal: userData.goal || 'Melhorar saúde',
            activity_level: userData.activityLevel || 'MODERATE',
            progress_percentage: 0
          })
        } else if (userData.role === 'nutritionist') {
          NutritionistRepository.create({
            user_id: userId,
            crn: userData.crn,
            specialty: userData.specialty,
            bio: userData.bio,
            years_experience: userData.experience || 0,
            accepts_new_patients: 1,
            rating: 0
          })
        }
      } catch (profileError) {
        // Rollback: deletar usuário se falhar ao criar perfil
        UserRepository.delete(userId)
        throw new Error('Erro ao criar perfil: ' + profileError)
      }

      // Auto-login após registro (apenas se aprovado)
      if (userData.role === 'patient') {
        localStorage.setItem('nutrilho_user_id', userId)
        const newUser = UserRepository.findById(userId)
        if (newUser) {
          setUser({
            id: newUser.id,
            name: newUser.name,
            email: newUser.email,
            role: 'patient',
            avatar: newUser.avatar || undefined,
            status: 'approved'
          })
        }
      } else {
        // Nutricionista aguarda aprovação
        setUser(null)
      }
      
    } catch (error) {
      console.error('Erro ao registrar:', error)
      throw error
    } finally {
      setIsLoading(false)
    }
  }

  const updateProfile = async (data: Partial<User>) => {
    if (!user) return

    try {
      // Atualizar na tabela users
      const updateData: any = {}
      if (data.name) updateData.name = data.name
      if (data.email) updateData.email = data.email
      if (data.avatar) updateData.avatar = data.avatar

      if (Object.keys(updateData).length > 0) {
        UserRepository.update(user.id, updateData)
      }

      // Atualizar estado local
      setUser({ ...user, ...data })

      // Buscar dados atualizados do banco
      const userData = UserRepository.findById(user.id)
      if (userData) {
        setUser({
          ...user,
          name: userData.name,
          email: userData.email,
          avatar: userData.avatar || undefined
        })
      }
    } catch (error) {
      console.error('Erro ao atualizar perfil:', error)
      throw error
    }
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        login,
        logout,
        register,
        updateProfile,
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
