-- =====================================================
-- MIGRAÇÃO DE DADOS DE TESTE - NUTRILHO
-- =====================================================
-- Este script popula o banco com dados de teste para
-- todas as entidades do sistema
-- =====================================================

-- =====================================================
-- 1. USUÁRIOS (Users)
-- =====================================================

-- Usuários Pacientes
INSERT INTO users (id, name, email, password, role, status, email_verified, created_at, updated_at) VALUES
('550e8400-e29b-41d4-a716-446655440001', 'Maria Silva', 'maria.silva@email.com', '$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhWy', 'PATIENT', 'APPROVED', true, NOW(), NOW()),
('550e8400-e29b-41d4-a716-446655440002', 'João Santos', 'joao.santos@email.com', '$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhWy', 'PATIENT', 'APPROVED', true, NOW(), NOW()),
('550e8400-e29b-41d4-a716-446655440003', 'Ana Costa', 'ana.costa@email.com', '$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhWy', 'PATIENT', 'APPROVED', true, NOW(), NOW()),
('550e8400-e29b-41d4-a716-446655440004', 'Pedro Oliveira', 'pedro.oliveira@email.com', '$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhWy', 'PATIENT', 'APPROVED', true, NOW(), NOW()),
('550e8400-e29b-41d4-a716-446655440005', 'Carla Mendes', 'carla.mendes@email.com', '$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhWy', 'PATIENT', 'APPROVED', true, NOW(), NOW()),
('550e8400-e29b-41d4-a716-446655440006', 'Ricardo Lima', 'ricardo.lima@email.com', '$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhWy', 'PATIENT', 'PENDING', false, NOW(), NOW()),
('550e8400-e29b-41d4-a716-446655440007', 'Juliana Ferreira', 'juliana.ferreira@email.com', '$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhWy', 'PATIENT', 'APPROVED', true, NOW(), NOW()),
('550e8400-e29b-41d4-a716-446655440008', 'Fernando Rocha', 'fernando.rocha@email.com', '$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhWy', 'PATIENT', 'APPROVED', true, NOW(), NOW());

-- Usuários Nutricionistas
INSERT INTO users (id, name, email, password, role, status, email_verified, created_at, updated_at) VALUES
('550e8400-e29b-41d4-a716-446655440101', 'Dra. Laura Martins', 'laura.martins@nutri.com', '$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhWy', 'NUTRITIONIST', 'APPROVED', true, NOW(), NOW()),
('550e8400-e29b-41d4-a716-446655440102', 'Dr. Carlos Eduardo', 'carlos.eduardo@nutri.com', '$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhWy', 'NUTRITIONIST', 'APPROVED', true, NOW(), NOW()),
('550e8400-e29b-41d4-a716-446655440103', 'Dra. Beatriz Alves', 'beatriz.alves@nutri.com', '$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhWy', 'NUTRITIONIST', 'APPROVED', true, NOW(), NOW()),
('550e8400-e29b-41d4-a716-446655440104', 'Dr. Roberto Silva', 'roberto.silva@nutri.com', '$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhWy', 'NUTRITIONIST', 'PENDING', false, NOW(), NOW());

-- =====================================================
-- 2. NUTRICIONISTAS (Nutritionists)
-- =====================================================

INSERT INTO nutritionists (id, user_id, crn, specialty, bio, education, years_experience, consultation_price, accepts_new_patients, created_at, updated_at) VALUES
('650e8400-e29b-41d4-a716-446655440101', '550e8400-e29b-41d4-a716-446655440101', 'CRN-3/12345', 'Nutrição Esportiva', 
'Especialista em nutrição para atletas de alto rendimento. Mais de 10 anos de experiência trabalhando com times profissionais.', 
'Pós-graduação em Nutrição Esportiva - USP', 10, 250.00, true, NOW(), NOW()),

('650e8400-e29b-41d4-a716-446655440102', '550e8400-e29b-41d4-a716-446655440102', 'CRN-3/23456', 'Nutrição Clínica', 
'Atendimento especializado em diabetes, hipertensão e obesidade. Tratamento humanizado e personalizado.', 
'Mestrado em Nutrição Clínica - UNIFESP', 8, 200.00, true, NOW(), NOW()),

('650e8400-e29b-41d4-a716-446655440103', '550e8400-e29b-41d4-a716-446655440103', 'CRN-3/34567', 'Nutrição Materno-Infantil', 
'Especialista em gestantes, lactantes e alimentação infantil. Acompanhamento nutricional desde a gestação até a adolescência.', 
'Especialização em Nutrição Materno-Infantil - UFRJ', 6, 220.00, true, NOW(), NOW()),

('650e8400-e29b-41d4-a716-446655440104', '550e8400-e29b-41d4-a716-446655440104', 'CRN-3/45678', 'Nutrição Funcional', 
'Abordagem integrativa focada em saúde intestinal, detoxificação e longevidade.', 
'Pós-graduação em Nutrição Funcional - VP', 5, 280.00, false, NOW(), NOW());

-- =====================================================
-- 3. PACIENTES (Patients)
-- =====================================================

INSERT INTO patients (id, user_id, nutritionist_id, age, gender, date_of_birth, height, current_weight, target_weight, goal, activity_level, medical_conditions, allergies, observations, progress_percentage, created_at, updated_at) VALUES
('750e8400-e29b-41d4-a716-446655440001', '550e8400-e29b-41d4-a716-446655440001', '650e8400-e29b-41d4-a716-446655440101', 28, 'Feminino', '1996-05-15', 1.65, 68.5, 62.0, 'Emagrecimento', 'Moderado', 
'Nenhuma', 'Lactose', 'Pratica corrida 3x por semana', 35, NOW(), NOW()),

('750e8400-e29b-41d4-a716-446655440002', '550e8400-e29b-41d4-a716-446655440002', '650e8400-e29b-41d4-a716-446655440101', 35, 'Masculino', '1989-08-22', 1.78, 85.0, 78.0, 'Ganho de massa muscular', 'Alto', 
'Nenhuma', 'Nenhuma', 'Treina musculação 5x por semana', 60, NOW(), NOW()),

('750e8400-e29b-41d4-a716-446655440003', '550e8400-e29b-41d4-a716-446655440003', '650e8400-e29b-41d4-a716-446655440102', 42, 'Feminino', '1982-03-10', 1.60, 78.0, 65.0, 'Controle de diabetes', 'Leve', 
'Diabetes tipo 2, Hipertensão', 'Glúten', 'Caminhadas diárias', 20, NOW(), NOW()),

('750e8400-e29b-41d4-a716-446655440004', '550e8400-e29b-41d4-a716-446655440004', '650e8400-e29b-41d4-a716-446655440102', 51, 'Masculino', '1973-11-05', 1.72, 92.0, 80.0, 'Emagrecimento', 'Sedentário', 
'Colesterol alto, Hipertensão', 'Frutos do mar', 'Precisa iniciar atividade física', 10, NOW(), NOW()),

('750e8400-e29b-41d4-a716-446655440005', '550e8400-e29b-41d4-a716-446655440005', '650e8400-e29b-41d4-a716-446655440103', 29, 'Feminino', '1995-07-20', 1.68, 65.0, 65.0, 'Gestação saudável', 'Leve', 
'Gestante - 3º trimestre', 'Nenhuma', '28 semanas de gestação', 75, NOW(), NOW()),

('750e8400-e29b-41d4-a716-446655440007', '550e8400-e29b-41d4-a716-446655440007', '650e8400-e29b-41d4-a716-446655440103', 24, 'Feminino', '2000-02-14', 1.62, 58.0, 62.0, 'Ganho de peso saudável', 'Moderado', 
'Nenhuma', 'Amendoim', 'Quer ganhar massa magra', 40, NOW(), NOW()),

('750e8400-e29b-41d4-a716-446655440008', '550e8400-e29b-41d4-a716-446655440008', '650e8400-e29b-41d4-a716-446655440101', 31, 'Masculino', '1993-09-30', 1.75, 70.0, 75.0, 'Hipertrofia', 'Muito Alto', 
'Nenhuma', 'Nenhuma', 'Atleta amador de crossfit', 50, NOW(), NOW());

-- =====================================================
-- 4. ALIMENTOS (Foods)
-- =====================================================

INSERT INTO foods (id, name, category, description, serving_size, unit, calories, protein, carbs, fats, fiber, sodium, vitamins, minerals, created_at) VALUES
-- Proteínas
('850e8400-e29b-41d4-a716-446655440001', 'Frango Grelhado', 'Proteínas', 'Peito de frango sem pele grelhado', 100, 'g', 165, 31.0, 0.0, 3.6, 0.0, 74, 'B3, B6', 'Fósforo, Selênio', NOW()),
('850e8400-e29b-41d4-a716-446655440002', 'Ovo Cozido', 'Proteínas', 'Ovo de galinha cozido', 50, 'g', 78, 6.3, 0.6, 5.3, 0.0, 62, 'A, D, B12', 'Ferro, Zinco', NOW()),
('850e8400-e29b-41d4-a716-446655440003', 'Salmão Grelhado', 'Proteínas', 'Filé de salmão grelhado', 100, 'g', 206, 22.0, 0.0, 13.0, 0.0, 59, 'D, B12', 'Ômega 3, Selênio', NOW()),
('850e8400-e29b-41d4-a716-446655440004', 'Tilápia Grelhada', 'Proteínas', 'Filé de tilápia grelhado', 100, 'g', 128, 26.0, 0.0, 2.7, 0.0, 56, 'B12', 'Fósforo, Selênio', NOW()),
('850e8400-e29b-41d4-a716-446655440005', 'Peito de Peru', 'Proteínas', 'Peito de peru fatiado light', 50, 'g', 54, 11.0, 1.0, 0.5, 0.0, 450, 'B3, B6', 'Zinco', NOW()),

-- Carboidratos
('850e8400-e29b-41d4-a716-446655440011', 'Arroz Integral', 'Carboidratos', 'Arroz integral cozido', 100, 'g', 123, 2.6, 25.6, 0.9, 1.6, 1, 'B1, B3', 'Magnésio, Fósforo', NOW()),
('850e8400-e29b-41d4-a716-446655440012', 'Batata Doce', 'Carboidratos', 'Batata doce cozida', 100, 'g', 86, 1.6, 20.1, 0.1, 3.0, 36, 'A, C', 'Potássio, Manganês', NOW()),
('850e8400-e29b-41d4-a716-446655440013', 'Aveia', 'Carboidratos', 'Aveia em flocos', 50, 'g', 194, 8.5, 33.0, 3.5, 5.0, 2, 'B1, B5', 'Magnésio, Ferro', NOW()),
('850e8400-e29b-41d4-a716-446655440014', 'Pão Integral', 'Carboidratos', 'Pão integral de forma', 50, 'g', 127, 5.5, 22.0, 1.5, 3.5, 250, 'B1, B3', 'Ferro, Zinco', NOW()),
('850e8400-e29b-41d4-a716-446655440015', 'Macarrão Integral', 'Carboidratos', 'Macarrão integral cozido', 100, 'g', 148, 5.0, 30.0, 0.8, 4.0, 1, 'B1, B3', 'Ferro, Magnésio', NOW()),

-- Frutas
('850e8400-e29b-41d4-a716-446655440021', 'Banana', 'Frutas', 'Banana nanica madura', 100, 'g', 89, 1.1, 22.8, 0.3, 2.6, 1, 'C, B6', 'Potássio, Magnésio', NOW()),
('850e8400-e29b-41d4-a716-446655440022', 'Maçã', 'Frutas', 'Maçã vermelha com casca', 150, 'g', 78, 0.4, 20.8, 0.3, 3.6, 2, 'C', 'Potássio', NOW()),
('850e8400-e29b-41d4-a716-446655440023', 'Morango', 'Frutas', 'Morangos frescos', 100, 'g', 32, 0.7, 7.7, 0.3, 2.0, 1, 'C', 'Manganês', NOW()),
('850e8400-e29b-41d4-a716-446655440024', 'Abacate', 'Frutas', 'Abacate maduro', 100, 'g', 160, 2.0, 8.5, 14.7, 6.7, 7, 'E, K, C', 'Potássio, Magnésio', NOW()),
('850e8400-e29b-41d4-a716-446655440025', 'Mamão', 'Frutas', 'Mamão papaya', 100, 'g', 43, 0.5, 11.0, 0.1, 1.7, 8, 'A, C', 'Potássio', NOW()),

-- Vegetais
('850e8400-e29b-41d4-a716-446655440031', 'Brócolis', 'Vegetais', 'Brócolis cozido no vapor', 100, 'g', 35, 2.4, 7.0, 0.4, 2.6, 41, 'C, K', 'Cálcio, Ferro', NOW()),
('850e8400-e29b-41d4-a716-446655440032', 'Cenoura', 'Vegetais', 'Cenoura crua', 100, 'g', 41, 0.9, 9.6, 0.2, 2.8, 69, 'A', 'Potássio', NOW()),
('850e8400-e29b-41d4-a716-446655440033', 'Alface', 'Vegetais', 'Alface americana', 100, 'g', 15, 1.4, 2.9, 0.2, 1.3, 28, 'A, K', 'Potássio', NOW()),
('850e8400-e29b-41d4-a716-446655440034', 'Tomate', 'Vegetais', 'Tomate maduro', 100, 'g', 18, 0.9, 3.9, 0.2, 1.2, 5, 'C, A', 'Potássio', NOW()),
('850e8400-e29b-41d4-a716-446655440035', 'Espinafre', 'Vegetais', 'Espinafre cru', 100, 'g', 23, 2.9, 3.6, 0.4, 2.2, 79, 'A, K, C', 'Ferro, Cálcio', NOW()),

-- Laticínios
('850e8400-e29b-41d4-a716-446655440041', 'Iogurte Natural', 'Laticínios', 'Iogurte natural integral', 150, 'ml', 90, 5.0, 7.0, 3.5, 0.0, 70, 'B12, B2', 'Cálcio, Fósforo', NOW()),
('850e8400-e29b-41d4-a716-446655440042', 'Leite Desnatado', 'Laticínios', 'Leite desnatado UHT', 200, 'ml', 68, 6.6, 9.6, 0.4, 0.0, 100, 'D, B12', 'Cálcio, Fósforo', NOW()),
('850e8400-e29b-41d4-a716-446655440043', 'Queijo Cottage', 'Laticínios', 'Queijo cottage light', 100, 'g', 98, 11.0, 3.4, 4.3, 0.0, 406, 'B12', 'Cálcio, Fósforo', NOW()),
('850e8400-e29b-41d4-a716-446655440044', 'Requeijão Light', 'Laticínios', 'Requeijão cremoso light', 30, 'g', 48, 2.4, 1.5, 3.6, 0.0, 180, 'A', 'Cálcio', NOW()),

-- Gorduras Saudáveis
('850e8400-e29b-41d4-a716-446655440051', 'Azeite de Oliva', 'Gorduras', 'Azeite extra virgem', 10, 'ml', 90, 0.0, 0.0, 10.0, 0.0, 0, 'E', 'Nenhum', NOW()),
('850e8400-e29b-41d4-a716-446655440052', 'Castanha do Pará', 'Gorduras', 'Castanha do Pará', 10, 'g', 66, 1.4, 1.2, 6.7, 0.7, 0, 'E', 'Selênio, Magnésio', NOW()),
('850e8400-e29b-41d4-a716-446655440053', 'Amendoim', 'Gorduras', 'Amendoim torrado', 30, 'g', 166, 7.8, 4.8, 14.0, 2.4, 5, 'E, B3', 'Magnésio, Fósforo', NOW()),
('850e8400-e29b-41d4-a716-446655440054', 'Abacate', 'Gorduras', 'Polpa de abacate', 50, 'g', 80, 1.0, 4.3, 7.4, 3.4, 4, 'E, K', 'Potássio', NOW());

-- =====================================================
-- 5. RECEITAS (Recipes)
-- =====================================================

INSERT INTO recipes (id, nutritionist_id, title, description, ingredients, instructions, category, difficulty, prep_time, servings, calories, protein, carbs, fats, tags, likes, created_at, updated_at) VALUES
('950e8400-e29b-41d4-a716-446655440001', '650e8400-e29b-41d4-a716-446655440101', 
'Smoothie Pós-Treino', 
'Smoothie rico em proteínas perfeito para recuperação muscular',
'1 banana
200ml leite desnatado
1 scoop whey protein
1 colher aveia
1 colher pasta amendoim',
'1. Coloque todos os ingredientes no liquidificador
2. Bata por 2 minutos até ficar homogêneo
3. Sirva imediatamente',
'Bebidas', 'Fácil', 5, 1, 350, 35.0, 40.0, 8.0, 'pós-treino,proteína,smoothie', 142, NOW(), NOW()),

('950e8400-e29b-41d4-a716-446655440002', '650e8400-e29b-41d4-a716-446655440101',
'Frango com Batata Doce',
'Refeição completa para ganho de massa muscular',
'200g peito de frango
200g batata doce
1 colher azeite
Temperos a gosto
Brócolis',
'1. Tempere o frango e grelhe
2. Cozinhe a batata doce
3. Refogue o brócolis no vapor
4. Monte o prato',
'Almoço', 'Médio', 30, 1, 450, 45.0, 50.0, 10.0, 'hipertrofia,proteína,almoço', 238, NOW(), NOW()),

('950e8400-e29b-41d4-a716-446655440003', '650e8400-e29b-41d4-a716-446655440102',
'Salada Detox Completa',
'Salada nutritiva e refrescante',
'Alface
Tomate
Cenoura ralada
Pepino
Grão de bico
Azeite e limão',
'1. Lave bem todos os vegetais
2. Pique em pedaços médios
3. Adicione o grão de bico cozido
4. Tempere com azeite e limão',
'Saladas', 'Fácil', 15, 2, 220, 12.0, 30.0, 8.0, 'detox,vegetariano,salada', 189, NOW(), NOW()),

('950e8400-e29b-41d4-a716-446655440004', '650e8400-e29b-41d4-a716-446655440103',
'Panqueca de Banana',
'Panqueca saudável para o café da manhã',
'2 ovos
1 banana amassada
2 colheres aveia
Canela',
'1. Misture todos os ingredientes
2. Aqueça uma frigideira antiaderente
3. Despeje a massa e espere dourar
4. Vire e finalize',
'Café da Manhã', 'Fácil', 10, 1, 280, 15.0, 35.0, 8.0, 'café,panqueca,saudável', 425, NOW(), NOW()),

('950e8400-e29b-41d4-a716-446655440005', '650e8400-e29b-41d4-a716-446655440102',
'Salmão com Legumes',
'Jantar leve e nutritivo',
'150g salmão
Brócolis
Cenoura
Abobrinha
Azeite e ervas',
'1. Tempere o salmão com ervas
2. Grelhe por 8 minutos cada lado
3. Cozinhe os legumes no vapor
4. Finalize com azeite',
'Jantar', 'Médio', 25, 1, 380, 35.0, 15.0, 22.0, 'jantar,peixe,saudável', 312, NOW(), NOW());

-- =====================================================
-- 6. VÍDEOS (Videos)
-- =====================================================

INSERT INTO videos (id, nutritionist_id, title, description, url, thumbnail_url, duration, category, instructor, tags, views, likes, created_at, updated_at) VALUES
('a50e8400-e29b-41d4-a716-446655440001', '650e8400-e29b-41d4-a716-446655440101',
'Nutrição Esportiva - Fundamentos',
'Aprenda os fundamentos da nutrição para atletas',
'https://youtube.com/watch?v=exemplo1',
'https://img.youtube.com/vi/exemplo1/maxresdefault.jpg',
'15:30',
'Educação Nutricional',
'Dra. Laura Martins',
'esporte,nutrição,atletas',
1547, 89, NOW(), NOW()),

('a50e8400-e29b-41d4-a716-446655440002', '650e8400-e29b-41d4-a716-446655440102',
'Diabetes - Como Controlar pela Alimentação',
'Estratégias nutricionais para controle glicêmico',
'https://youtube.com/watch?v=exemplo2',
'https://img.youtube.com/vi/exemplo2/maxresdefault.jpg',
'22:15',
'Saúde',
'Dr. Carlos Eduardo',
'diabetes,saúde,glicemia',
2341, 156, NOW(), NOW()),

('a50e8400-e29b-41d4-a716-446655440003', '650e8400-e29b-41d4-a716-446655440103',
'Alimentação na Gestação',
'Guia completo de nutrição para gestantes',
'https://youtube.com/watch?v=exemplo3',
'https://img.youtube.com/vi/exemplo3/maxresdefault.jpg',
'18:45',
'Gestação',
'Dra. Beatriz Alves',
'gestação,gravidez,bebê',
3125, 234, NOW(), NOW()),

('a50e8400-e29b-41d4-a716-446655440004', '650e8400-e29b-41d4-a716-446655440101',
'Suplementação - O Que Realmente Funciona',
'Verdades e mitos sobre suplementos',
'https://youtube.com/watch?v=exemplo4',
'https://img.youtube.com/vi/exemplo4/maxresdefault.jpg',
'20:00',
'Suplementação',
'Dra. Laura Martins',
'suplementos,whey,creatina',
4521, 312, NOW(), NOW()),

('a50e8400-e29b-41d4-a716-446655440005', '650e8400-e29b-41d4-a716-446655440102',
'Emagrecimento Saudável',
'Como perder peso de forma sustentável',
'https://youtube.com/watch?v=exemplo5',
'https://img.youtube.com/vi/exemplo5/maxresdefault.jpg',
'25:30',
'Emagrecimento',
'Dr. Carlos Eduardo',
'emagrecimento,dieta,saúde',
5632, 421, NOW(), NOW());

-- =====================================================
-- 7. PLANOS ALIMENTARES (Meal Plans)
-- =====================================================

INSERT INTO meal_plans (id, patient_id, name, description, start_date, end_date, target_calories, target_protein, target_carbs, target_fats, status, created_at) VALUES
('b50e8400-e29b-41d4-a716-446655440001', '750e8400-e29b-41d4-a716-446655440001',
'Plano Emagrecimento - Maria',
'Plano focado em déficit calórico moderado com 3 refeições principais',
CURRENT_DATE - INTERVAL '30 days',
CURRENT_DATE + INTERVAL '30 days',
1500, 100.0, 150.0, 50.0, 'ACTIVE', NOW()),

('b50e8400-e29b-41d4-a716-446655440002', '750e8400-e29b-41d4-a716-446655440002',
'Plano Hipertrofia - João',
'Plano hipercalórico para ganho de massa muscular',
CURRENT_DATE - INTERVAL '15 days',
CURRENT_DATE + INTERVAL '75 days',
3200, 180.0, 400.0, 90.0, 'ACTIVE', NOW()),

('b50e8400-e29b-41d4-a716-446655440003', '750e8400-e29b-41d4-a716-446655440003',
'Plano Controle Diabetes - Ana',
'Plano com baixo índice glicêmico e controle de carboidratos',
CURRENT_DATE - INTERVAL '60 days',
CURRENT_DATE + INTERVAL '30 days',
1600, 90.0, 160.0, 55.0, 'ACTIVE', NOW());

-- =====================================================
-- 8. REFEIÇÕES (Meals)
-- =====================================================

-- Refeições do Plano 1
INSERT INTO meals (id, meal_plan_id, name, description, time, created_at) VALUES
('c50e8400-e29b-41d4-a716-446655440001', 'b50e8400-e29b-41d4-a716-446655440001',
'Café da Manhã', 'Refeição matinal leve e nutritiva', '07:00:00', NOW()),

('c50e8400-e29b-41d4-a716-446655440002', 'b50e8400-e29b-41d4-a716-446655440001',
'Almoço', 'Refeição principal do dia', '12:00:00', NOW()),

('c50e8400-e29b-41d4-a716-446655440003', 'b50e8400-e29b-41d4-a716-446655440001',
'Jantar', 'Refeição leve da noite', '19:00:00', NOW());

-- Refeições do Plano 2
INSERT INTO meals (id, meal_plan_id, name, description, time, created_at) VALUES
('c50e8400-e29b-41d4-a716-446655440011', 'b50e8400-e29b-41d4-a716-446655440002',
'Café da Manhã', 'Primeira refeição do dia', '06:30:00', NOW()),

('c50e8400-e29b-41d4-a716-446655440012', 'b50e8400-e29b-41d4-a716-446655440002',
'Lanche Pré-Treino', 'Energia para o treino', '09:00:00', NOW()),

('c50e8400-e29b-41d4-a716-446655440013', 'b50e8400-e29b-41d4-a716-446655440002',
'Almoço', 'Refeição rica em proteínas', '12:30:00', NOW()),

('c50e8400-e29b-41d4-a716-446655440014', 'b50e8400-e29b-41d4-a716-446655440002',
'Lanche Pós-Treino', 'Recuperação muscular', '16:00:00', NOW()),

('c50e8400-e29b-41d4-a716-446655440015', 'b50e8400-e29b-41d4-a716-446655440002',
'Jantar', 'Última refeição do dia', '20:00:00', NOW());

-- =====================================================
-- 9. ALIMENTOS DAS REFEIÇÕES (Meal Foods)
-- =====================================================

-- Café da Manhã - Plano 1
INSERT INTO meal_foods (id, meal_id, food_id, quantity, unit, created_at) VALUES
('d50e8400-e29b-41d4-a716-446655440001', 'c50e8400-e29b-41d4-a716-446655440001', '850e8400-e29b-41d4-a716-446655440013', 50, 'g', NOW()),
('d50e8400-e29b-41d4-a716-446655440002', 'c50e8400-e29b-41d4-a716-446655440001', '850e8400-e29b-41d4-a716-446655440021', 100, 'g', NOW()),
('d50e8400-e29b-41d4-a716-446655440003', 'c50e8400-e29b-41d4-a716-446655440001', '850e8400-e29b-41d4-a716-446655440042', 200, 'ml', NOW());

-- Almoço - Plano 1
INSERT INTO meal_foods (id, meal_id, food_id, quantity, unit, created_at) VALUES
('d50e8400-e29b-41d4-a716-446655440011', 'c50e8400-e29b-41d4-a716-446655440002', '850e8400-e29b-41d4-a716-446655440001', 150, 'g', NOW()),
('d50e8400-e29b-41d4-a716-446655440012', 'c50e8400-e29b-41d4-a716-446655440002', '850e8400-e29b-41d4-a716-446655440011', 100, 'g', NOW()),
('d50e8400-e29b-41d4-a716-446655440013', 'c50e8400-e29b-41d4-a716-446655440002', '850e8400-e29b-41d4-a716-446655440031', 100, 'g', NOW()),
('d50e8400-e29b-41d4-a716-446655440014', 'c50e8400-e29b-41d4-a716-446655440002', '850e8400-e29b-41d4-a716-446655440033', 50, 'g', NOW());

-- =====================================================
-- 10. REGISTROS DE PROGRESSO (Progress Records)
-- =====================================================

INSERT INTO progress_records (id, patient_id, date, weight, height, body_fat, muscle_mass, waist, hip, chest, arm, leg, notes, created_at) VALUES
-- Maria Silva - Progresso
('e50e8400-e29b-41d4-a716-446655440001', '750e8400-e29b-41d4-a716-446655440001', CURRENT_DATE - INTERVAL '30 days', 70.0, 1.65, 32.0, 43.0, 78.0, 98.0, 88.0, 28.0, 55.0, 'Medidas iniciais', NOW()),
('e50e8400-e29b-41d4-a716-446655440002', '750e8400-e29b-41d4-a716-446655440001', CURRENT_DATE - INTERVAL '15 days', 69.0, 1.65, 31.0, 43.5, 76.0, 97.0, 87.0, 27.5, 54.5, 'Boa evolução', NOW()),
('e50e8400-e29b-41d4-a716-446655440003', '750e8400-e29b-41d4-a716-446655440001', CURRENT_DATE, 68.5, 1.65, 30.5, 44.0, 75.0, 96.0, 86.0, 27.0, 54.0, 'Continuando evolução', NOW()),

-- João Santos - Progresso
('e50e8400-e29b-41d4-a716-446655440011', '750e8400-e29b-41d4-a716-446655440002', CURRENT_DATE - INTERVAL '15 days', 83.0, 1.78, 15.0, 68.0, 82.0, 102.0, 105.0, 38.0, 60.0, 'Início do bulking', NOW()),
('e50e8400-e29b-41d4-a716-446655440012', '750e8400-e29b-41d4-a716-446655440002', CURRENT_DATE, 85.0, 1.78, 15.5, 69.5, 83.0, 103.0, 107.0, 39.0, 61.0, 'Ganho de massa', NOW());

-- =====================================================
-- 11. CONSULTAS (Consultations)
-- =====================================================

INSERT INTO consultations (id, patient_id, date, type, status, notes, next_consultation, created_at) VALUES
('f50e8400-e29b-41d4-a716-446655440001', '750e8400-e29b-41d4-a716-446655440001', CURRENT_DATE - INTERVAL '30 days', 'Avaliação Inicial', 'COMPLETED', 
'Paciente com objetivo de emagrecimento. IMC 25.2. Iniciado plano com déficit calórico de 300kcal.', CURRENT_DATE + INTERVAL '15 days', NOW()),

('f50e8400-e29b-41d4-a716-446655440002', '750e8400-e29b-41d4-a716-446655440001', CURRENT_DATE - INTERVAL '15 days', 'Retorno', 'COMPLETED',
'Perdeu 1.5kg. Relatou mais disposição. Ajuste no plano com aumento de proteínas.', CURRENT_DATE + INTERVAL '15 days', NOW()),

('f50e8400-e29b-41d4-a716-446655440003', '750e8400-e29b-41d4-a716-446655440001', CURRENT_DATE + INTERVAL '15 days', 'Retorno', 'SCHEDULED',
'Consulta de acompanhamento agendada.', NULL, NOW()),

('f50e8400-e29b-41d4-a716-446655440011', '750e8400-e29b-41d4-a716-446655440002', CURRENT_DATE - INTERVAL '15 days', 'Avaliação Inicial', 'COMPLETED',
'Atleta com objetivo de hipertrofia. Plano hipercalórico +500kcal. Suplementação com whey e creatina.', CURRENT_DATE + INTERVAL '30 days', NOW());

-- =====================================================
-- 12. EXAMES (Exams)
-- =====================================================

INSERT INTO exams (id, patient_id, name, type, date, results, observations, file_url, created_at) VALUES
('g50e8400-e29b-41d4-a716-446655440001', '750e8400-e29b-41d4-a716-446655440003', 
'Hemograma Completo', 'Sangue', CURRENT_DATE - INTERVAL '45 days',
'Todos os valores dentro da normalidade',
'Exame realizado em jejum de 12h',
'https://storage.example.com/exams/hemograma-001.pdf', NOW()),

('g50e8400-e29b-41d4-a716-446655440002', '750e8400-e29b-41d4-a716-446655440003',
'Glicemia em Jejum', 'Sangue', CURRENT_DATE - INTERVAL '45 days',
'Glicemia: 142 mg/dL (elevada)',
'Confirma diabetes tipo 2',
'https://storage.example.com/exams/glicemia-001.pdf', NOW()),

('g50e8400-e29b-41d4-a716-446655440003', '750e8400-e29b-41d4-a716-446655440003',
'Hemoglobina Glicada', 'Sangue', CURRENT_DATE - INTERVAL '45 days',
'HbA1c: 7.2% (acima do ideal)',
'Necessário controle rigoroso',
'https://storage.example.com/exams/hba1c-001.pdf', NOW());

-- =====================================================
-- 13. MENSAGENS (Messages)
-- =====================================================

INSERT INTO messages (id, sender_id, receiver_id, content, timestamp, read) VALUES
-- Conversa Maria x Nutricionista Laura
('h50e8400-e29b-41d4-a716-446655440001', '550e8400-e29b-41d4-a716-446655440001', '550e8400-e29b-41d4-a716-446655440101',
'Olá Dra. Laura! Estou com dúvida sobre a quantidade de água que devo beber por dia.', CURRENT_DATE - INTERVAL '2 days', true),

('h50e8400-e29b-41d4-a716-446655440002', '550e8400-e29b-41d4-a716-446655440101', '550e8400-e29b-41d4-a716-446655440001',
'Olá Maria! O ideal é consumir pelo menos 35ml por kg de peso corporal. No seu caso, seria cerca de 2,4 litros por dia.', CURRENT_DATE - INTERVAL '2 days', true),

('h50e8400-e29b-41d4-a716-446655440003', '550e8400-e29b-41d4-a716-446655440001', '550e8400-e29b-41d4-a716-446655440101',
'Entendi! E posso contar chás e sucos naturais nessa quantidade?', CURRENT_DATE - INTERVAL '1 day', true),

('h50e8400-e29b-41d4-a716-446655440004', '550e8400-e29b-41d4-a716-446655440101', '550e8400-e29b-41d4-a716-446655440001',
'Chás sem açúcar sim! Sucos naturais com moderação, pois têm frutose. Priorize sempre a água pura.', CURRENT_DATE - INTERVAL '1 day', false),

-- Conversa João x Nutricionista Laura  
('h50e8400-e29b-41d4-a716-446655440011', '550e8400-e29b-41d4-a716-446655440002', '550e8400-e29b-41d4-a716-446655440101',
'Dra., está certo tomar whey antes de dormir?', CURRENT_DATE, false);

-- =====================================================
-- 14. NOTIFICAÇÕES (Notifications)
-- =====================================================

INSERT INTO notifications (id, user_id, type, title, message, action_url, read, timestamp) VALUES
-- Notificações Maria
('i50e8400-e29b-41d4-a716-446655440001', '550e8400-e29b-41d4-a716-446655440001', 'CONSULTA',
'Consulta Agendada', 'Sua consulta foi agendada para ' || TO_CHAR(CURRENT_DATE + INTERVAL '15 days', 'DD/MM/YYYY') || ' às 14:00',
'/consultas', false, NOW()),

('i50e8400-e29b-41d4-a716-446655440002', '550e8400-e29b-41d4-a716-446655440001', 'MENSAGEM',
'Nova Mensagem', 'Você recebeu uma mensagem da Dra. Laura Martins',
'/mensagens', false, CURRENT_DATE - INTERVAL '1 day'),

('i50e8400-e29b-41d4-a716-446655440003', '550e8400-e29b-41d4-a716-446655440001', 'PROGRESSO',
'Parabéns!', 'Você atingiu 35% do seu objetivo! Continue assim!',
'/progresso', true, CURRENT_DATE - INTERVAL '2 days'),

-- Notificações João
('i50e8400-e29b-41d4-a716-446655440011', '550e8400-e29b-41d4-a716-446655440002', 'PLANO',
'Novo Plano Alimentar', 'Seu plano de hipertrofia foi atualizado',
'/planos', true, CURRENT_DATE - INTERVAL '15 days'),

('i50e8400-e29b-41d4-a716-446655440012', '550e8400-e29b-41d4-a716-446655440002', 'RECEITA',
'Nova Receita', 'Dra. Laura adicionou uma nova receita pós-treino para você',
'/receitas', false, NOW()),

-- Notificações Ana
('i50e8400-e29b-41d4-a716-446655440021', '550e8400-e29b-41d4-a716-446655440003', 'EXAME',
'Resultados de Exames', 'Seus resultados de exames estão disponíveis',
'/exames', false, CURRENT_DATE - INTERVAL '1 day');

-- =====================================================
-- FIM DA MIGRAÇÃO
-- =====================================================
