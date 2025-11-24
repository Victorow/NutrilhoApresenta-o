/**
 * Repositórios Adicionais - Nutrilho Database
 * Complementa repositories.ts com entidades de comunicação, agendamentos e conteúdo
 */

import db from './dbService';

// ====================================
// CONSULTATIONS REPOSITORY
// ====================================

export interface Consultation {
  id: string;
  patient_id: string;
  nutritionist_id?: string;
  date: string;
  type?: string;
  status: 'SCHEDULED' | 'COMPLETED' | 'CANCELLED';
  notes?: string;
  next_consultation?: string;
  created_at: string;
}

export const ConsultationRepository = {
  create(data: Omit<Consultation, 'id' | 'created_at'>): string {
    return db.insert('consultations', data);
  },

  findById(id: string): Consultation | null {
    return db.queryOne<Consultation>('SELECT * FROM consultations WHERE id = ?', [id]);
  },

  findByPatientId(patientId: string): Consultation[] {
    return db.query<Consultation>(
      'SELECT * FROM consultations WHERE patient_id = ? ORDER BY date DESC',
      [patientId]
    );
  },

  findByNutritionistId(nutritionistId: string): Consultation[] {
    return db.query<Consultation>(
      'SELECT * FROM consultations WHERE nutritionist_id = ? ORDER BY date DESC',
      [nutritionistId]
    );
  },

  findUpcoming(patientId: string): Consultation[] {
    return db.query<Consultation>(
      `SELECT * FROM consultations 
       WHERE patient_id = ? AND status = 'SCHEDULED' AND date >= date('now') 
       ORDER BY date ASC`,
      [patientId]
    );
  },

  update(id: string, data: Partial<Consultation>): boolean {
    return db.update('consultations', id, data);
  },

  delete(id: string): boolean {
    return db.delete('consultations', id);
  }
};

// ====================================
// EXAMS REPOSITORY
// ====================================

export interface Exam {
  id: string;
  patient_id: string;
  name: string;
  type?: string;
  date: string;
  file_url?: string;
  results?: string;
  observations?: string;
  created_at: string;
}

export const ExamRepository = {
  create(data: Omit<Exam, 'id' | 'created_at'>): string {
    return db.insert('exams', data);
  },

  findById(id: string): Exam | null {
    return db.queryOne<Exam>('SELECT * FROM exams WHERE id = ?', [id]);
  },

  findByPatientId(patientId: string): Exam[] {
    return db.query<Exam>(
      'SELECT * FROM exams WHERE patient_id = ? ORDER BY date DESC',
      [patientId]
    );
  },

  findByType(patientId: string, type: string): Exam[] {
    return db.query<Exam>(
      'SELECT * FROM exams WHERE patient_id = ? AND type = ? ORDER BY date DESC',
      [patientId, type]
    );
  },

  update(id: string, data: Partial<Exam>): boolean {
    return db.update('exams', id, data);
  },

  delete(id: string): boolean {
    return db.delete('exams', id);
  }
};

// ====================================
// MESSAGES REPOSITORY
// ====================================

export interface Message {
  id: string;
  sender_id: string;
  receiver_id: string;
  content: string;
  read: number;
  is_read?: number;
  timestamp: string;
}

export const MessageRepository = {
  create(data: Omit<Message, 'id' | 'timestamp'>): string {
    return db.insert('messages', { ...data, read: 0, is_read: 0 });
  },

  findById(id: string): Message | null {
    return db.queryOne<Message>('SELECT * FROM messages WHERE id = ?', [id]);
  },

  findConversation(userId1: string, userId2: string): Message[] {
    return db.query<Message>(
      `SELECT * FROM messages 
       WHERE (sender_id = ? AND receiver_id = ?) OR (sender_id = ? AND receiver_id = ?)
       ORDER BY timestamp ASC`,
      [userId1, userId2, userId2, userId1]
    );
  },

  findByUserId(userId: string): Message[] {
    return db.query<Message>(
      'SELECT * FROM messages WHERE sender_id = ? OR receiver_id = ? ORDER BY timestamp DESC',
      [userId, userId]
    );
  },

  markAsRead(messageId: string): boolean {
    return db.update('messages', messageId, { read: 1 });
  },

  markAllAsRead(userId: string, senderId: string): void {
    db.exec(
      'UPDATE messages SET read = 1 WHERE receiver_id = ? AND sender_id = ?',
      [userId, senderId]
    );
  },

  getUnreadCount(userId: string): number {
    const result = db.query<{ count: number }>(
      'SELECT COUNT(*) as count FROM messages WHERE receiver_id = ? AND read = 0',
      [userId]
    );
    return result[0]?.count || 0;
  },

  delete(id: string): boolean {
    return db.delete('messages', id);
  }
};

// ====================================
// NOTIFICATIONS REPOSITORY
// ====================================

export interface Notification {
  id: string;
  user_id: string;
  title: string;
  message: string;
  type?: string;
  link?: string;
  is_read: number;
  created_at: string;
}

export const NotificationRepository = {
  create(data: Omit<Notification, 'id' | 'created_at'>): string {
    return db.insert('notifications', data);
  },

  findById(id: string): Notification | null {
    return db.queryOne<Notification>('SELECT * FROM notifications WHERE id = ?', [id]);
  },

  findByUserId(userId: string, limit = 50): Notification[] {
    return db.query<Notification>(
      'SELECT * FROM notifications WHERE user_id = ? ORDER BY created_at DESC LIMIT ?',
      [userId, limit]
    );
  },

  findUnread(userId: string): Notification[] {
    return db.query<Notification>(
      'SELECT * FROM notifications WHERE user_id = ? AND is_read = 0 ORDER BY created_at DESC',
      [userId]
    );
  },

  markAsRead(notificationId: string): boolean {
    return db.update('notifications', notificationId, { is_read: 1 });
  },

  markAllAsRead(userId: string): void {
    db.exec('UPDATE notifications SET is_read = 1 WHERE user_id = ?', [userId]);
  },

  getUnreadCount(userId: string): number {
    const result = db.query<{ count: number }>(
      'SELECT COUNT(*) as count FROM notifications WHERE user_id = ? AND is_read = 0',
      [userId]
    );
    return result[0]?.count || 0;
  },

  delete(id: string): boolean {
    return db.delete('notifications', id);
  },

  deleteAll(userId: string): void {
    db.exec('DELETE FROM notifications WHERE user_id = ?', [userId]);
  }
};

// ====================================
// VIDEOS REPOSITORY
// ====================================

export interface Video {
  id: string;
  nutritionist_id?: string;
  title: string;
  url: string;
  duration?: string;
  category?: string;
  instructor?: string;
  description?: string;
  views: number;
  likes: number;
  created_at: string;
  updated_at: string;
}

export const VideoRepository = {
  create(data: Omit<Video, 'id' | 'created_at' | 'updated_at' | 'views' | 'likes'>): string {
    return db.insert('videos', { ...data, views: 0, likes: 0 });
  },

  findById(id: string): Video | null {
    return db.queryOne<Video>('SELECT * FROM videos WHERE id = ?', [id]);
  },

  findAll(): Video[] {
    return db.query<Video>('SELECT * FROM videos ORDER BY created_at DESC');
  },

  findByCategory(category: string): Video[] {
    return db.query<Video>(
      'SELECT * FROM videos WHERE category = ? ORDER BY created_at DESC',
      [category]
    );
  },

  findPopular(limit = 10): Video[] {
    return db.query<Video>(
      'SELECT * FROM videos ORDER BY views DESC, likes DESC LIMIT ?',
      [limit]
    );
  },

  incrementViews(id: string): void {
    db.exec('UPDATE videos SET views = views + 1 WHERE id = ?', [id]);
  },

  incrementLikes(id: string): void {
    db.exec('UPDATE videos SET likes = likes + 1 WHERE id = ?', [id]);
  },

  decrementLikes(id: string): void {
    db.exec('UPDATE videos SET likes = likes - 1 WHERE id = ? AND likes > 0', [id]);
  },

  update(id: string, data: Partial<Video>): boolean {
    return db.update('videos', id, data);
  },

  delete(id: string): boolean {
    return db.delete('videos', id);
  }
};

// ====================================
// RECIPE FAVORITES REPOSITORY
// ====================================

export interface RecipeFavorite {
  id: string;
  user_id: string;
  recipe_id: string;
  created_at: string;
}

export const RecipeFavoriteRepository = {
  create(userId: string, recipeId: string): string {
    return db.insert('recipe_favorites', { user_id: userId, recipe_id: recipeId });
  },

  findByUserId(userId: string): RecipeFavorite[] {
    return db.query<RecipeFavorite>(
      'SELECT * FROM recipe_favorites WHERE user_id = ? ORDER BY created_at DESC',
      [userId]
    );
  },

  findByUserIdWithRecipes(userId: string): any[] {
    return db.query(
      `SELECT rf.*, r.* FROM recipe_favorites rf
       JOIN recipes r ON rf.recipe_id = r.id
       WHERE rf.user_id = ?
       ORDER BY rf.created_at DESC`,
      [userId]
    );
  },

  isFavorite(userId: string, recipeId: string): boolean {
    const result = db.query<{ count: number }>(
      'SELECT COUNT(*) as count FROM recipe_favorites WHERE user_id = ? AND recipe_id = ?',
      [userId, recipeId]
    );
    return (result[0]?.count || 0) > 0;
  },

  toggle(userId: string, recipeId: string): boolean {
    if (this.isFavorite(userId, recipeId)) {
      return this.remove(userId, recipeId);
    } else {
      this.create(userId, recipeId);
      return true;
    }
  },

  remove(userId: string, recipeId: string): boolean {
    const result = db.query<RecipeFavorite>(
      'SELECT id FROM recipe_favorites WHERE user_id = ? AND recipe_id = ?',
      [userId, recipeId]
    );
    if (result.length > 0) {
      return db.delete('recipe_favorites', result[0].id);
    }
    return false;
  }
};

// ====================================
// APPOINTMENTS REPOSITORY (Bonus)
// ====================================

export interface Appointment {
  id: string;
  patient_id: string;
  nutritionist_id: string;
  date: string;
  time: string;
  duration: number;
  type: 'FIRST_CONSULTATION' | 'FOLLOW_UP' | 'ONLINE' | 'IN_PERSON';
  status: 'SCHEDULED' | 'CONFIRMED' | 'COMPLETED' | 'CANCELLED';
  notes?: string;
  created_at: string;
}

export const AppointmentRepository = {
  create(data: Omit<Appointment, 'id' | 'created_at'>): string {
    return db.insert('consultations', {
      patient_id: data.patient_id,
      nutritionist_id: data.nutritionist_id,
      date: `${data.date} ${data.time}`,
      type: data.type,
      status: data.status,
      notes: data.notes
    });
  },

  findById(id: string): Appointment | null {
    const consultation = db.queryOne<Consultation>('SELECT * FROM consultations WHERE id = ?', [id]);
    if (!consultation) return null;
    
    const [date, time] = consultation.date.split(' ');
    return {
      id: consultation.id,
      patient_id: consultation.patient_id,
      nutritionist_id: consultation.nutritionist_id || '',
      date,
      time: time || '00:00',
      duration: 60,
      type: (consultation.type as any) || 'FOLLOW_UP',
      status: consultation.status,
      notes: consultation.notes,
      created_at: consultation.created_at
    };
  },

  findByPatientId(patientId: string): Appointment[] {
    const consultations = db.query<Consultation>(
      'SELECT * FROM consultations WHERE patient_id = ? ORDER BY date DESC',
      [patientId]
    );
    return consultations.map((c: Consultation) => {
      const [date, time] = c.date.split(' ');
      return {
        id: c.id,
        patient_id: c.patient_id,
        nutritionist_id: c.nutritionist_id || '',
        date,
        time: time || '00:00',
        duration: 60,
        type: (c.type as any) || 'FOLLOW_UP',
        status: c.status,
        notes: c.notes,
        created_at: c.created_at
      };
    });
  },

  findByNutritionistId(nutritionistId: string): Appointment[] {
    const consultations = db.query<Consultation>(
      'SELECT * FROM consultations WHERE nutritionist_id = ? ORDER BY date DESC',
      [nutritionistId]
    );
    return consultations.map((c: Consultation) => {
      const [date, time] = c.date.split(' ');
      return {
        id: c.id,
        patient_id: c.patient_id,
        nutritionist_id: c.nutritionist_id || '',
        date,
        time: time || '00:00',
        duration: 60,
        type: (c.type as any) || 'FOLLOW_UP',
        status: c.status,
        notes: c.notes,
        created_at: c.created_at
      };
    });
  },

  update(id: string, data: Partial<Appointment>): boolean {
    const updateData: Partial<Consultation> = {};
    if (data.date && data.time) updateData.date = `${data.date} ${data.time}`;
    if (data.status) {
      // Mapear status de Appointment para Consultation
      const statusMap: Record<string, Consultation['status']> = {
        'SCHEDULED': 'SCHEDULED',
        'CONFIRMED': 'SCHEDULED',
        'COMPLETED': 'COMPLETED',
        'CANCELLED': 'CANCELLED'
      };
      updateData.status = statusMap[data.status] || 'SCHEDULED';
    }
    if (data.notes !== undefined) updateData.notes = data.notes;
    if (data.type) updateData.type = data.type;
    
    return db.update('consultations', id, updateData);
  },

  delete(id: string): boolean {
    return db.delete('consultations', id);
  }
};

// ====================================
// PATIENT REQUESTS REPOSITORY
// ====================================

export interface PatientRequest {
  id: string;
  patient_id: string;
  nutritionist_id: string;
  status: 'PENDING' | 'ACCEPTED' | 'REJECTED';
  message?: string;
  created_at: string;
  updated_at?: string;
}

export const PatientRequestRepository = {
  create(data: Omit<PatientRequest, 'id' | 'created_at' | 'updated_at'>): string {
    return db.insert('patient_requests', data);
  },

  findById(id: string): PatientRequest | null {
    return db.queryOne<PatientRequest>('SELECT * FROM patient_requests WHERE id = ?', [id]);
  },

  findByNutritionistId(nutritionistId: string): PatientRequest[] {
    return db.query<PatientRequest>(
      'SELECT * FROM patient_requests WHERE nutritionist_id = ? ORDER BY created_at DESC',
      [nutritionistId]
    );
  },

  findPendingByNutritionistId(nutritionistId: string): PatientRequest[] {
    return db.query<PatientRequest>(
      `SELECT * FROM patient_requests 
       WHERE nutritionist_id = ? AND status = 'PENDING' 
       ORDER BY created_at DESC`,
      [nutritionistId]
    );
  },

  findByPatientId(patientId: string): PatientRequest[] {
    return db.query<PatientRequest>(
      'SELECT * FROM patient_requests WHERE patient_id = ? ORDER BY created_at DESC',
      [patientId]
    );
  },

  updateStatus(id: string, status: 'ACCEPTED' | 'REJECTED'): boolean {
    return db.update('patient_requests', id, { 
      status, 
      updated_at: new Date().toISOString() 
    });
  },

  acceptRequest(requestId: string): boolean {
    const request = this.findById(requestId);
    if (!request || request.status !== 'PENDING') return false;

    // Atualizar status da solicitação
    const statusUpdated = this.updateStatus(requestId, 'ACCEPTED');
    if (!statusUpdated) return false;

    // Vincular paciente ao nutricionista
    const PatientRepository = require('./repositories').PatientRepository;
    const patientUpdated = PatientRepository.update(request.patient_id, {
      nutritionist_id: request.nutritionist_id,
      updated_at: new Date().toISOString()
    });

    return patientUpdated;
  },

  rejectRequest(requestId: string): boolean {
    return this.updateStatus(requestId, 'REJECTED');
  },

  delete(id: string): boolean {
    return db.delete('patient_requests', id);
  }
};

export default {
  ConsultationRepository,
  ExamRepository,
  MessageRepository,
  NotificationRepository,
  VideoRepository,
  RecipeFavoriteRepository,
  AppointmentRepository,
  PatientRequestRepository
};
