-- Nutrilho SQLite Database Schema
-- Schema completo para armazenamento local no frontend

-- ====================================
-- TABELAS DE USUÁRIOS E PERFIS
-- ====================================

-- Usuários (users)
CREATE TABLE IF NOT EXISTS users (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    email TEXT NOT NULL UNIQUE,
    password TEXT NOT NULL,
    role TEXT NOT NULL CHECK (role IN ('PATIENT', 'NUTRITIONIST', 'ADMIN')),
    status TEXT NOT NULL DEFAULT 'PENDING' CHECK (status IN ('PENDING', 'APPROVED', 'REJECTED', 'INACTIVE')),
    avatar TEXT,
    phone TEXT,
    email_verified INTEGER DEFAULT 0,
    created_at TEXT NOT NULL DEFAULT (datetime('now')),
    updated_at TEXT DEFAULT (datetime('now'))
);

-- Nutricionistas (nutritionists)
CREATE TABLE IF NOT EXISTS nutritionists (
    id TEXT PRIMARY KEY,
    user_id TEXT NOT NULL UNIQUE,
    crn TEXT NOT NULL UNIQUE,
    specialty TEXT,
    bio TEXT,
    years_experience INTEGER,
    education TEXT,
    consultation_price REAL,
    accepts_new_patients INTEGER DEFAULT 1,
    created_at TEXT NOT NULL DEFAULT (datetime('now')),
    updated_at TEXT DEFAULT (datetime('now')),
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

-- Pacientes (patients)
CREATE TABLE IF NOT EXISTS patients (
    id TEXT PRIMARY KEY,
    user_id TEXT NOT NULL UNIQUE,
    nutritionist_id TEXT,
    age INTEGER,
    gender TEXT,
    date_of_birth TEXT,
    current_weight REAL,
    target_weight REAL,
    height REAL,
    goal TEXT,
    observations TEXT,
    medical_conditions TEXT,
    allergies TEXT,
    activity_level TEXT,
    last_consultation TEXT,
    next_consultation TEXT,
    progress_percentage INTEGER DEFAULT 0,
    created_at TEXT NOT NULL DEFAULT (datetime('now')),
    updated_at TEXT DEFAULT (datetime('now')),
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (nutritionist_id) REFERENCES nutritionists(id) ON DELETE SET NULL
);

-- ====================================
-- TABELAS DE ALIMENTOS E RECEITAS
-- ====================================

-- Alimentos (foods)
CREATE TABLE IF NOT EXISTS foods (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    category TEXT,
    calories REAL,
    protein REAL,
    carbs REAL,
    fats REAL,
    fiber REAL,
    sodium REAL,
    serving_size REAL,
    unit TEXT,
    vitamins TEXT,
    minerals TEXT,
    description TEXT,
    is_local INTEGER DEFAULT 0,
    created_by TEXT,
    created_at TEXT NOT NULL DEFAULT (datetime('now')),
    FOREIGN KEY (created_by) REFERENCES users(id) ON DELETE SET NULL
);

-- Receitas (recipes)
CREATE TABLE IF NOT EXISTS recipes (
    id TEXT PRIMARY KEY,
    nutritionist_id TEXT,
    title TEXT NOT NULL,
    description TEXT,
    prep_time INTEGER,
    servings INTEGER,
    difficulty TEXT,
    category TEXT,
    ingredients TEXT NOT NULL,
    instructions TEXT NOT NULL,
    calories REAL,
    protein REAL,
    carbs REAL,
    fats REAL,
    image_url TEXT,
    likes INTEGER DEFAULT 0,
    is_local INTEGER DEFAULT 0,
    created_at TEXT NOT NULL DEFAULT (datetime('now')),
    updated_at TEXT DEFAULT (datetime('now')),
    FOREIGN KEY (nutritionist_id) REFERENCES nutritionists(id) ON DELETE SET NULL
);

-- ====================================
-- TABELAS DE PLANOS ALIMENTARES
-- ====================================

-- Planos Alimentares (meal_plans)
CREATE TABLE IF NOT EXISTS meal_plans (
    id TEXT PRIMARY KEY,
    patient_id TEXT NOT NULL,
    nutritionist_id TEXT,
    name TEXT NOT NULL,
    description TEXT,
    start_date TEXT,
    end_date TEXT,
    target_calories INTEGER,
    target_protein REAL,
    target_carbs REAL,
    target_fats REAL,
    status TEXT DEFAULT 'ACTIVE' CHECK (status IN ('ACTIVE', 'COMPLETED', 'CANCELLED')),
    created_at TEXT NOT NULL DEFAULT (datetime('now')),
    FOREIGN KEY (patient_id) REFERENCES patients(id) ON DELETE CASCADE,
    FOREIGN KEY (nutritionist_id) REFERENCES nutritionists(id) ON DELETE SET NULL
);

-- Refeições (meals)
CREATE TABLE IF NOT EXISTS meals (
    id TEXT PRIMARY KEY,
    meal_plan_id TEXT NOT NULL,
    name TEXT NOT NULL,
    time TEXT,
    description TEXT,
    order_index INTEGER DEFAULT 0,
    created_at TEXT NOT NULL DEFAULT (datetime('now')),
    FOREIGN KEY (meal_plan_id) REFERENCES meal_plans(id) ON DELETE CASCADE
);

-- Alimentos da Refeição (meal_foods)
CREATE TABLE IF NOT EXISTS meal_foods (
    id TEXT PRIMARY KEY,
    meal_id TEXT NOT NULL,
    food_id TEXT NOT NULL,
    quantity REAL NOT NULL,
    unit TEXT,
    created_at TEXT NOT NULL DEFAULT (datetime('now')),
    FOREIGN KEY (meal_id) REFERENCES meals(id) ON DELETE CASCADE,
    FOREIGN KEY (food_id) REFERENCES foods(id) ON DELETE CASCADE
);

-- ====================================
-- TABELAS DE PROGRESSO E MONITORAMENTO
-- ====================================

-- Registros de Progresso (progress_records)
CREATE TABLE IF NOT EXISTS progress_records (
    id TEXT PRIMARY KEY,
    patient_id TEXT NOT NULL,
    date TEXT NOT NULL,
    weight REAL,
    height REAL,
    waist REAL,
    hip REAL,
    arm REAL,
    leg REAL,
    chest REAL,
    body_fat REAL,
    muscle_mass REAL,
    notes TEXT,
    created_at TEXT NOT NULL DEFAULT (datetime('now')),
    FOREIGN KEY (patient_id) REFERENCES patients(id) ON DELETE CASCADE
);

-- Consultas (consultations)
CREATE TABLE IF NOT EXISTS consultations (
    id TEXT PRIMARY KEY,
    patient_id TEXT NOT NULL,
    nutritionist_id TEXT,
    date TEXT NOT NULL,
    type TEXT,
    status TEXT DEFAULT 'SCHEDULED' CHECK (status IN ('SCHEDULED', 'COMPLETED', 'CANCELLED')),
    notes TEXT,
    next_consultation TEXT,
    created_at TEXT NOT NULL DEFAULT (datetime('now')),
    FOREIGN KEY (patient_id) REFERENCES patients(id) ON DELETE CASCADE,
    FOREIGN KEY (nutritionist_id) REFERENCES nutritionists(id) ON DELETE SET NULL
);

-- Exames (exams)
CREATE TABLE IF NOT EXISTS exams (
    id TEXT PRIMARY KEY,
    patient_id TEXT NOT NULL,
    name TEXT NOT NULL,
    type TEXT,
    date TEXT NOT NULL,
    file_url TEXT,
    results TEXT,
    observations TEXT,
    created_at TEXT NOT NULL DEFAULT (datetime('now')),
    FOREIGN KEY (patient_id) REFERENCES patients(id) ON DELETE CASCADE
);

-- ====================================
-- TABELAS DE COMUNICAÇÃO
-- ====================================

-- Mensagens (messages)
CREATE TABLE IF NOT EXISTS messages (
    id TEXT PRIMARY KEY,
    sender_id TEXT NOT NULL,
    receiver_id TEXT NOT NULL,
    content TEXT NOT NULL,
    read INTEGER DEFAULT 0,
    timestamp TEXT NOT NULL DEFAULT (datetime('now')),
    FOREIGN KEY (sender_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (receiver_id) REFERENCES users(id) ON DELETE CASCADE
);

-- Notificações (notifications)
CREATE TABLE IF NOT EXISTS notifications (
    id TEXT PRIMARY KEY,
    user_id TEXT NOT NULL,
    title TEXT NOT NULL,
    message TEXT NOT NULL,
    type TEXT,
    read INTEGER DEFAULT 0,
    action_url TEXT,
    timestamp TEXT NOT NULL DEFAULT (datetime('now')),
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

-- ====================================
-- TABELAS ADICIONAIS
-- ====================================

-- Vídeos Educativos (videos)
CREATE TABLE IF NOT EXISTS videos (
    id TEXT PRIMARY KEY,
    nutritionist_id TEXT,
    title TEXT NOT NULL,
    url TEXT NOT NULL,
    duration TEXT,
    category TEXT,
    instructor TEXT,
    description TEXT,
    views INTEGER DEFAULT 0,
    likes INTEGER DEFAULT 0,
    created_at TEXT NOT NULL DEFAULT (datetime('now')),
    updated_at TEXT DEFAULT (datetime('now')),
    FOREIGN KEY (nutritionist_id) REFERENCES nutritionists(id) ON DELETE SET NULL
);

-- Histórico de Água (water_intake)
CREATE TABLE IF NOT EXISTS water_intake (
    id TEXT PRIMARY KEY,
    patient_id TEXT NOT NULL,
    date TEXT NOT NULL,
    amount_ml INTEGER NOT NULL,
    timestamp TEXT NOT NULL DEFAULT (datetime('now')),
    FOREIGN KEY (patient_id) REFERENCES patients(id) ON DELETE CASCADE
);

-- Histórico de Sono (sleep_records)
CREATE TABLE IF NOT EXISTS sleep_records (
    id TEXT PRIMARY KEY,
    patient_id TEXT NOT NULL,
    date TEXT NOT NULL,
    hours REAL NOT NULL,
    quality TEXT CHECK (quality IN ('POOR', 'FAIR', 'GOOD', 'EXCELLENT')),
    notes TEXT,
    created_at TEXT NOT NULL DEFAULT (datetime('now')),
    FOREIGN KEY (patient_id) REFERENCES patients(id) ON DELETE CASCADE
);

-- Favoritos de Receitas (recipe_favorites)
CREATE TABLE IF NOT EXISTS recipe_favorites (
    id TEXT PRIMARY KEY,
    user_id TEXT NOT NULL,
    recipe_id TEXT NOT NULL,
    created_at TEXT NOT NULL DEFAULT (datetime('now')),
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (recipe_id) REFERENCES recipes(id) ON DELETE CASCADE,
    UNIQUE(user_id, recipe_id)
);

-- ====================================
-- ÍNDICES PARA MELHOR PERFORMANCE
-- ====================================

CREATE INDEX IF NOT EXISTS idx_users_email ON users(email);
CREATE INDEX IF NOT EXISTS idx_users_role ON users(role);
CREATE INDEX IF NOT EXISTS idx_patients_user_id ON patients(user_id);
CREATE INDEX IF NOT EXISTS idx_patients_nutritionist_id ON patients(nutritionist_id);
CREATE INDEX IF NOT EXISTS idx_nutritionists_user_id ON nutritionists(user_id);
CREATE INDEX IF NOT EXISTS idx_foods_category ON foods(category);
CREATE INDEX IF NOT EXISTS idx_foods_name ON foods(name);
CREATE INDEX IF NOT EXISTS idx_recipes_category ON recipes(category);
CREATE INDEX IF NOT EXISTS idx_recipes_nutritionist_id ON recipes(nutritionist_id);
CREATE INDEX IF NOT EXISTS idx_meal_plans_patient_id ON meal_plans(patient_id);
CREATE INDEX IF NOT EXISTS idx_meals_meal_plan_id ON meals(meal_plan_id);
CREATE INDEX IF NOT EXISTS idx_meal_foods_meal_id ON meal_foods(meal_id);
CREATE INDEX IF NOT EXISTS idx_meal_foods_food_id ON meal_foods(food_id);
CREATE INDEX IF NOT EXISTS idx_progress_records_patient_id ON progress_records(patient_id);
CREATE INDEX IF NOT EXISTS idx_progress_records_date ON progress_records(date);
CREATE INDEX IF NOT EXISTS idx_consultations_patient_id ON consultations(patient_id);
CREATE INDEX IF NOT EXISTS idx_exams_patient_id ON exams(patient_id);
CREATE INDEX IF NOT EXISTS idx_messages_sender_id ON messages(sender_id);
CREATE INDEX IF NOT EXISTS idx_messages_receiver_id ON messages(receiver_id);
CREATE INDEX IF NOT EXISTS idx_notifications_user_id ON notifications(user_id);
CREATE INDEX IF NOT EXISTS idx_water_intake_patient_date ON water_intake(patient_id, date);
CREATE INDEX IF NOT EXISTS idx_sleep_records_patient_date ON sleep_records(patient_id, date);

-- ====================================
-- TRIGGERS PARA ATUALIZAÇÃO AUTOMÁTICA
-- ====================================

-- Trigger para atualizar updated_at na tabela users
CREATE TRIGGER IF NOT EXISTS update_users_timestamp 
AFTER UPDATE ON users
FOR EACH ROW
BEGIN
    UPDATE users SET updated_at = datetime('now') WHERE id = NEW.id;
END;

-- Trigger para atualizar updated_at na tabela nutritionists
CREATE TRIGGER IF NOT EXISTS update_nutritionists_timestamp 
AFTER UPDATE ON nutritionists
FOR EACH ROW
BEGIN
    UPDATE nutritionists SET updated_at = datetime('now') WHERE id = NEW.id;
END;

-- Trigger para atualizar updated_at na tabela patients
CREATE TRIGGER IF NOT EXISTS update_patients_timestamp 
AFTER UPDATE ON patients
FOR EACH ROW
BEGIN
    UPDATE patients SET updated_at = datetime('now') WHERE id = NEW.id;
END;

-- Trigger para atualizar updated_at na tabela recipes
CREATE TRIGGER IF NOT EXISTS update_recipes_timestamp 
AFTER UPDATE ON recipes
FOR EACH ROW
BEGIN
    UPDATE recipes SET updated_at = datetime('now') WHERE id = NEW.id;
END;

-- Trigger para atualizar updated_at na tabela videos
CREATE TRIGGER IF NOT EXISTS update_videos_timestamp 
AFTER UPDATE ON videos
FOR EACH ROW
BEGIN
    UPDATE videos SET updated_at = datetime('now') WHERE id = NEW.id;
END;
