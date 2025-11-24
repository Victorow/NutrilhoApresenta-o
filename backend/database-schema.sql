-- Nutrilho Database Schema for Supabase (PostgreSQL)
-- Execute este script no SQL Editor do Supabase

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Users Table
CREATE TABLE users (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    role VARCHAR(50) NOT NULL CHECK (role IN ('PATIENT', 'NUTRITIONIST', 'ADMIN')),
    status VARCHAR(50) NOT NULL DEFAULT 'PENDING' CHECK (status IN ('PENDING', 'APPROVED', 'REJECTED', 'INACTIVE')),
    avatar TEXT,
    phone VARCHAR(20),
    email_verified BOOLEAN DEFAULT FALSE,
    verification_token VARCHAR(255),
    reset_password_token VARCHAR(255),
    reset_password_expires TIMESTAMP,
    created_at TIMESTAMP NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW()
);

-- Nutritionists Table
CREATE TABLE nutritionists (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL UNIQUE REFERENCES users(id) ON DELETE CASCADE,
    crn VARCHAR(50) NOT NULL UNIQUE,
    specialty VARCHAR(255),
    bio TEXT,
    years_experience INTEGER,
    education TEXT,
    consultation_price DECIMAL(10, 2),
    accepts_new_patients BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW()
);

-- Patients Table
CREATE TABLE patients (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL UNIQUE REFERENCES users(id) ON DELETE CASCADE,
    nutritionist_id UUID REFERENCES nutritionists(id) ON DELETE SET NULL,
    age INTEGER,
    gender VARCHAR(20),
    date_of_birth DATE,
    current_weight DECIMAL(5, 2),
    target_weight DECIMAL(5, 2),
    height DECIMAL(5, 2),
    goal TEXT,
    observations TEXT,
    medical_conditions TEXT,
    allergies TEXT,
    activity_level VARCHAR(50),
    last_consultation DATE,
    next_consultation DATE,
    progress_percentage INTEGER DEFAULT 0,
    created_at TIMESTAMP NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW()
);

-- Foods Table
CREATE TABLE foods (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name VARCHAR(255) NOT NULL,
    category VARCHAR(100),
    calories DECIMAL(8, 2),
    protein DECIMAL(8, 2),
    carbs DECIMAL(8, 2),
    fats DECIMAL(8, 2),
    fiber DECIMAL(8, 2),
    sodium DECIMAL(8, 2),
    serving_size DECIMAL(8, 2),
    unit VARCHAR(50),
    vitamins TEXT,
    minerals TEXT,
    description TEXT,
    created_at TIMESTAMP NOT NULL DEFAULT NOW()
);

-- Meal Plans Table
CREATE TABLE meal_plans (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    patient_id UUID NOT NULL REFERENCES patients(id) ON DELETE CASCADE,
    name VARCHAR(255) NOT NULL,
    description TEXT,
    start_date DATE,
    end_date DATE,
    target_calories INTEGER,
    target_protein DECIMAL(8, 2),
    target_carbs DECIMAL(8, 2),
    target_fats DECIMAL(8, 2),
    status VARCHAR(50) DEFAULT 'ACTIVE' CHECK (status IN ('ACTIVE', 'COMPLETED', 'CANCELLED')),
    created_at TIMESTAMP NOT NULL DEFAULT NOW()
);

-- Meals Table
CREATE TABLE meals (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    meal_plan_id UUID NOT NULL REFERENCES meal_plans(id) ON DELETE CASCADE,
    name VARCHAR(255) NOT NULL,
    time TIME,
    description TEXT,
    created_at TIMESTAMP NOT NULL DEFAULT NOW()
);

-- Meal Foods (Junction Table)
CREATE TABLE meal_foods (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    meal_id UUID NOT NULL REFERENCES meals(id) ON DELETE CASCADE,
    food_id UUID NOT NULL REFERENCES foods(id) ON DELETE CASCADE,
    quantity DECIMAL(8, 2) NOT NULL,
    unit VARCHAR(50),
    created_at TIMESTAMP NOT NULL DEFAULT NOW()
);

-- Recipes Table
CREATE TABLE recipes (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    nutritionist_id UUID REFERENCES nutritionists(id) ON DELETE SET NULL,
    title VARCHAR(255) NOT NULL,
    description TEXT,
    prep_time INTEGER,
    servings INTEGER,
    difficulty VARCHAR(50),
    category VARCHAR(100),
    ingredients TEXT NOT NULL,
    instructions TEXT NOT NULL,
    calories DECIMAL(8, 2),
    protein DECIMAL(8, 2),
    carbs DECIMAL(8, 2),
    fats DECIMAL(8, 2),
    image_url TEXT,
    likes INTEGER DEFAULT 0,
    created_at TIMESTAMP NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW()
);

-- Videos Table
CREATE TABLE videos (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    nutritionist_id UUID REFERENCES nutritionists(id) ON DELETE SET NULL,
    title VARCHAR(255) NOT NULL,
    url TEXT NOT NULL,
    duration VARCHAR(20),
    category VARCHAR(100),
    instructor VARCHAR(255),
    description TEXT,
    views INTEGER DEFAULT 0,
    likes INTEGER DEFAULT 0,
    created_at TIMESTAMP NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW()
);

-- Progress Records Table
CREATE TABLE progress_records (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    patient_id UUID NOT NULL REFERENCES patients(id) ON DELETE CASCADE,
    date DATE NOT NULL,
    weight DECIMAL(5, 2),
    height DECIMAL(5, 2),
    waist DECIMAL(5, 2),
    hip DECIMAL(5, 2),
    arm DECIMAL(5, 2),
    leg DECIMAL(5, 2),
    chest DECIMAL(5, 2),
    body_fat DECIMAL(5, 2),
    muscle_mass DECIMAL(5, 2),
    notes TEXT,
    created_at TIMESTAMP NOT NULL DEFAULT NOW()
);

-- Consultations Table
CREATE TABLE consultations (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    patient_id UUID NOT NULL REFERENCES patients(id) ON DELETE CASCADE,
    date TIMESTAMP NOT NULL,
    type VARCHAR(100),
    status VARCHAR(50) DEFAULT 'SCHEDULED' CHECK (status IN ('SCHEDULED', 'COMPLETED', 'CANCELLED')),
    notes TEXT,
    next_consultation DATE,
    created_at TIMESTAMP NOT NULL DEFAULT NOW()
);

-- Exams Table
CREATE TABLE exams (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    patient_id UUID NOT NULL REFERENCES patients(id) ON DELETE CASCADE,
    name VARCHAR(255) NOT NULL,
    type VARCHAR(100),
    date DATE NOT NULL,
    file_url TEXT,
    results TEXT,
    observations TEXT,
    created_at TIMESTAMP NOT NULL DEFAULT NOW()
);

-- Messages Table
CREATE TABLE messages (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    sender_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    receiver_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    content TEXT NOT NULL,
    read BOOLEAN DEFAULT FALSE,
    timestamp TIMESTAMP NOT NULL DEFAULT NOW()
);

-- Notifications Table
CREATE TABLE notifications (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    title VARCHAR(255) NOT NULL,
    message TEXT NOT NULL,
    type VARCHAR(50),
    read BOOLEAN DEFAULT FALSE,
    action_url TEXT,
    timestamp TIMESTAMP NOT NULL DEFAULT NOW()
);

-- Create Indexes for better performance
CREATE INDEX idx_users_email ON users(email);
CREATE INDEX idx_users_role ON users(role);
CREATE INDEX idx_patients_user_id ON patients(user_id);
CREATE INDEX idx_patients_nutritionist_id ON patients(nutritionist_id);
CREATE INDEX idx_nutritionists_user_id ON nutritionists(user_id);
CREATE INDEX idx_meal_plans_patient_id ON meal_plans(patient_id);
CREATE INDEX idx_meals_meal_plan_id ON meals(meal_plan_id);
CREATE INDEX idx_meal_foods_meal_id ON meal_foods(meal_id);
CREATE INDEX idx_meal_foods_food_id ON meal_foods(food_id);
CREATE INDEX idx_recipes_nutritionist_id ON recipes(nutritionist_id);
CREATE INDEX idx_videos_nutritionist_id ON videos(nutritionist_id);
CREATE INDEX idx_progress_records_patient_id ON progress_records(patient_id);
CREATE INDEX idx_consultations_patient_id ON consultations(patient_id);
CREATE INDEX idx_exams_patient_id ON exams(patient_id);
CREATE INDEX idx_messages_sender_id ON messages(sender_id);
CREATE INDEX idx_messages_receiver_id ON messages(receiver_id);
CREATE INDEX idx_notifications_user_id ON notifications(user_id);

-- Create updated_at trigger function
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ language 'plpgsql';

-- Apply trigger to tables with updated_at
CREATE TRIGGER update_users_updated_at BEFORE UPDATE ON users FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_nutritionists_updated_at BEFORE UPDATE ON nutritionists FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_patients_updated_at BEFORE UPDATE ON patients FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_recipes_updated_at BEFORE UPDATE ON recipes FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_videos_updated_at BEFORE UPDATE ON videos FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- Insert sample foods
INSERT INTO foods (name, category, calories, protein, carbs, fats, fiber, serving_size, unit) VALUES
('Arroz integral cozido', 'Grãos', 112, 2.6, 23.5, 0.9, 1.8, 100, 'g'),
('Peito de frango grelhado', 'Proteínas', 165, 31, 0, 3.6, 0, 100, 'g'),
('Brócolis cozido', 'Vegetais', 35, 2.4, 7, 0.4, 2.6, 100, 'g'),
('Batata doce cozida', 'Carboidratos', 90, 2, 20.7, 0.2, 3.3, 100, 'g'),
('Ovo cozido', 'Proteínas', 155, 13, 1.1, 11, 0, 100, 'g'),
('Banana', 'Frutas', 89, 1.1, 23, 0.3, 2.6, 100, 'g'),
('Aveia', 'Grãos', 389, 16.9, 66.3, 6.9, 10.6, 100, 'g'),
('Salmão grelhado', 'Proteínas', 206, 22, 0, 13, 0, 100, 'g'),
('Feijão preto cozido', 'Leguminosas', 132, 8.9, 23.7, 0.5, 8.3, 100, 'g'),
('Azeite de oliva', 'Gorduras', 884, 0, 0, 100, 0, 100, 'ml');

-- Create admin user (password: admin123 - change in production!)
-- Password hash for 'admin123' using BCrypt
INSERT INTO users (name, email, password, role, status, email_verified) VALUES
('Admin', 'admin@nutrilho.com', '$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhWy', 'ADMIN', 'APPROVED', TRUE);

COMMENT ON TABLE users IS 'Tabela principal de usuários do sistema';
COMMENT ON TABLE patients IS 'Perfis de pacientes';
COMMENT ON TABLE nutritionists IS 'Perfis de nutricionistas';
COMMENT ON TABLE meal_plans IS 'Planos alimentares dos pacientes';
COMMENT ON TABLE foods IS 'Base de dados de alimentos';
COMMENT ON TABLE recipes IS 'Receitas compartilhadas';
COMMENT ON TABLE videos IS 'Vídeos educativos';

-- Enable Row Level Security (RLS) - Opcional mas recomendado
-- ALTER TABLE users ENABLE ROW LEVEL SECURITY;
-- ALTER TABLE patients ENABLE ROW LEVEL SECURITY;
-- ALTER TABLE nutritionists ENABLE ROW LEVEL SECURITY;

-- Policies examples (customize according to your needs)
-- Descomente e ajuste as políticas abaixo quando configurar autenticação do Supabase
-- CREATE POLICY "Users can view their own data" ON users FOR SELECT USING (auth.uid() = id);
-- CREATE POLICY "Patients can view their own data" ON patients FOR SELECT USING (auth.uid() = user_id);
-- CREATE POLICY "Nutritionists can view their patients" ON patients FOR SELECT USING (
--     EXISTS (SELECT 1 FROM nutritionists WHERE nutritionists.user_id = auth.uid() AND nutritionists.id = patients.nutritionist_id)
-- );

-- NOTA: As políticas RLS acima estão comentadas porque usamos JWT no Spring Boot
-- Se você quiser usar autenticação do Supabase em vez do JWT, descomente as linhas acima
