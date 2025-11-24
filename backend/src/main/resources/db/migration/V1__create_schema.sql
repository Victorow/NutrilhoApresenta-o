-- =====================================================
-- MIGRAÇÃO V1 - CRIAÇÃO DO SCHEMA NUTRILHO
-- =====================================================
-- Este script cria todas as tabelas do sistema
-- =====================================================

-- Tabela de Usuários
CREATE TABLE IF NOT EXISTS users (
    id VARCHAR(255) PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    phone VARCHAR(255),
    role VARCHAR(255) NOT NULL CHECK (role IN ('PATIENT', 'NUTRITIONIST', 'ADMIN')),
    status VARCHAR(255) NOT NULL CHECK (status IN ('PENDING', 'APPROVED', 'REJECTED', 'INACTIVE')),
    avatar VARCHAR(255),
    email_verified BOOLEAN DEFAULT FALSE,
    verification_token VARCHAR(255),
    password_reset_token VARCHAR(255),
    password_reset_expires TIMESTAMP,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP,
    last_login TIMESTAMP
);

-- Tabela de Nutricionistas
CREATE TABLE IF NOT EXISTS nutritionists (
    id UUID PRIMARY KEY,
    user_id VARCHAR(255) NOT NULL UNIQUE REFERENCES users(id),
    crn VARCHAR(255) NOT NULL UNIQUE,
    specialty VARCHAR(255),
    bio TEXT,
    education VARCHAR(255),
    years_experience INTEGER,
    consultation_price DOUBLE PRECISION,
    accepts_new_patients BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP
);

-- Tabela de Pacientes
CREATE TABLE IF NOT EXISTS patients (
    id VARCHAR(255) PRIMARY KEY,
    user_id VARCHAR(255) NOT NULL UNIQUE REFERENCES users(id),
    nutritionist_id UUID REFERENCES nutritionists(id),
    age INTEGER,
    gender VARCHAR(255),
    date_of_birth DATE,
    height DOUBLE PRECISION,
    current_weight DOUBLE PRECISION,
    target_weight DOUBLE PRECISION,
    goal VARCHAR(255),
    activity_level VARCHAR(255),
    medical_conditions TEXT,
    allergies TEXT,
    observations TEXT,
    progress_percentage INTEGER DEFAULT 0,
    last_consultation DATE,
    next_consultation DATE,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP
);

-- Tabela de Alimentos
CREATE TABLE IF NOT EXISTS foods (
    id VARCHAR(255) PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    category VARCHAR(255),
    description TEXT,
    serving_size DOUBLE PRECISION,
    unit VARCHAR(255),
    calories DOUBLE PRECISION,
    protein DOUBLE PRECISION,
    carbs DOUBLE PRECISION,
    fats DOUBLE PRECISION,
    fiber DOUBLE PRECISION,
    sodium DOUBLE PRECISION,
    vitamins TEXT,
    minerals TEXT,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- Tabela de Receitas
CREATE TABLE IF NOT EXISTS recipes (
    id VARCHAR(255) PRIMARY KEY,
    nutritionist_id UUID REFERENCES nutritionists(id),
    title VARCHAR(255) NOT NULL,
    description TEXT,
    ingredients TEXT NOT NULL,
    instructions TEXT NOT NULL,
    category VARCHAR(255),
    difficulty VARCHAR(255),
    prep_time INTEGER,
    servings INTEGER,
    calories DOUBLE PRECISION,
    protein DOUBLE PRECISION,
    carbs DOUBLE PRECISION,
    fats DOUBLE PRECISION,
    tags TEXT,
    image_url VARCHAR(255),
    likes INTEGER DEFAULT 0,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP
);

-- Tabela de Vídeos
CREATE TABLE IF NOT EXISTS videos (
    id UUID PRIMARY KEY,
    nutritionist_id UUID REFERENCES nutritionists(id),
    title VARCHAR(255) NOT NULL,
    description TEXT,
    url TEXT NOT NULL,
    thumbnail_url VARCHAR(255),
    duration VARCHAR(255),
    category VARCHAR(255),
    instructor VARCHAR(255),
    tags TEXT,
    views INTEGER DEFAULT 0,
    likes INTEGER DEFAULT 0,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP
);

-- Tabela de Planos Alimentares
CREATE TABLE IF NOT EXISTS meal_plans (
    id VARCHAR(255) PRIMARY KEY,
    patient_id VARCHAR(255) NOT NULL REFERENCES patients(id),
    name VARCHAR(255) NOT NULL,
    description TEXT,
    start_date DATE,
    end_date DATE,
    target_calories INTEGER,
    target_protein DOUBLE PRECISION,
    target_carbs DOUBLE PRECISION,
    target_fats DOUBLE PRECISION,
    status VARCHAR(255) CHECK (status IN ('ACTIVE', 'COMPLETED', 'CANCELLED')),
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- Tabela de Refeições
CREATE TABLE IF NOT EXISTS meals (
    id VARCHAR(255) PRIMARY KEY,
    meal_plan_id VARCHAR(255) NOT NULL REFERENCES meal_plans(id),
    name VARCHAR(255) NOT NULL,
    description TEXT,
    time TIME,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- Tabela de Alimentos das Refeições
CREATE TABLE IF NOT EXISTS meal_foods (
    id VARCHAR(255) PRIMARY KEY,
    meal_id VARCHAR(255) NOT NULL REFERENCES meals(id),
    food_id VARCHAR(255) NOT NULL REFERENCES foods(id),
    quantity DOUBLE PRECISION NOT NULL,
    unit VARCHAR(255),
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- Tabela de Registros de Progresso
CREATE TABLE IF NOT EXISTS progress_records (
    id VARCHAR(255) PRIMARY KEY,
    patient_id VARCHAR(255) NOT NULL REFERENCES patients(id),
    date DATE NOT NULL,
    weight DOUBLE PRECISION,
    height DOUBLE PRECISION,
    body_fat DOUBLE PRECISION,
    muscle_mass DOUBLE PRECISION,
    waist DOUBLE PRECISION,
    hip DOUBLE PRECISION,
    chest DOUBLE PRECISION,
    arm DOUBLE PRECISION,
    leg DOUBLE PRECISION,
    notes TEXT,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- Tabela de Consultas
CREATE TABLE IF NOT EXISTS consultations (
    id VARCHAR(255) PRIMARY KEY,
    patient_id VARCHAR(255) NOT NULL REFERENCES patients(id),
    date TIMESTAMP NOT NULL,
    type VARCHAR(255),
    status VARCHAR(255) NOT NULL CHECK (status IN ('SCHEDULED', 'COMPLETED', 'CANCELLED')),
    notes TEXT,
    next_consultation DATE,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- Tabela de Exames
CREATE TABLE IF NOT EXISTS exams (
    id VARCHAR(255) PRIMARY KEY,
    patient_id VARCHAR(255) NOT NULL REFERENCES patients(id),
    name VARCHAR(255) NOT NULL,
    type VARCHAR(255),
    date DATE NOT NULL,
    results TEXT,
    observations TEXT,
    file_url TEXT,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- Tabela de Mensagens
CREATE TABLE IF NOT EXISTS messages (
    id VARCHAR(255) PRIMARY KEY,
    sender_id VARCHAR(255) NOT NULL REFERENCES users(id),
    receiver_id VARCHAR(255) NOT NULL REFERENCES users(id),
    content TEXT NOT NULL,
    read BOOLEAN DEFAULT FALSE,
    timestamp TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- Tabela de Notificações
CREATE TABLE IF NOT EXISTS notifications (
    id VARCHAR(255) PRIMARY KEY,
    user_id VARCHAR(255) NOT NULL REFERENCES users(id),
    type VARCHAR(255),
    title VARCHAR(255) NOT NULL,
    message TEXT NOT NULL,
    action_url VARCHAR(255),
    read BOOLEAN DEFAULT FALSE,
    timestamp TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- Criar índices para melhorar performance
CREATE INDEX IF NOT EXISTS idx_users_email ON users(email);
CREATE INDEX IF NOT EXISTS idx_users_role ON users(role);
CREATE INDEX IF NOT EXISTS idx_users_status ON users(status);
CREATE INDEX IF NOT EXISTS idx_nutritionists_user_id ON nutritionists(user_id);
CREATE INDEX IF NOT EXISTS idx_patients_user_id ON patients(user_id);
CREATE INDEX IF NOT EXISTS idx_patients_nutritionist_id ON patients(nutritionist_id);
CREATE INDEX IF NOT EXISTS idx_foods_category ON foods(category);
CREATE INDEX IF NOT EXISTS idx_recipes_nutritionist_id ON recipes(nutritionist_id);
CREATE INDEX IF NOT EXISTS idx_recipes_category ON recipes(category);
CREATE INDEX IF NOT EXISTS idx_videos_nutritionist_id ON videos(nutritionist_id);
CREATE INDEX IF NOT EXISTS idx_videos_category ON videos(category);
CREATE INDEX IF NOT EXISTS idx_meal_plans_patient_id ON meal_plans(patient_id);
CREATE INDEX IF NOT EXISTS idx_meals_meal_plan_id ON meals(meal_plan_id);
CREATE INDEX IF NOT EXISTS idx_progress_records_patient_id ON progress_records(patient_id);
CREATE INDEX IF NOT EXISTS idx_consultations_patient_id ON consultations(patient_id);
CREATE INDEX IF NOT EXISTS idx_exams_patient_id ON exams(patient_id);
CREATE INDEX IF NOT EXISTS idx_messages_sender_id ON messages(sender_id);
CREATE INDEX IF NOT EXISTS idx_messages_receiver_id ON messages(receiver_id);
CREATE INDEX IF NOT EXISTS idx_notifications_user_id ON notifications(user_id);
