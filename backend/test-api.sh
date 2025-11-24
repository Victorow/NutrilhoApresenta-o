#!/bin/bash

# Script para testar as APIs do Nutrilho

BASE_URL="http://localhost:8080"
echo "🧪 Testando APIs do Nutrilho Backend"
echo "====================================="
echo ""

# Aguardar servidor iniciar
echo "⏳ Aguardando servidor iniciar (30s)..."
sleep 30

echo "✅ Servidor pronto! Iniciando testes..."
echo ""

# Teste 1: Registrar Paciente
echo "📝 Teste 1: Registrar Paciente"
echo "------------------------------"
PATIENT_RESPONSE=$(curl -s -X POST "$BASE_URL/api/auth/register" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "João Silva",
    "email": "joao@example.com",
    "password": "senha123",
    "role": "PATIENT"
  }')
echo "$PATIENT_RESPONSE" | jq .
PATIENT_TOKEN=$(echo "$PATIENT_RESPONSE" | jq -r '.token // empty')
echo ""

# Teste 2: Registrar Nutricionista
echo "📝 Teste 2: Registrar Nutricionista"
echo "-----------------------------------"
NUTRITIONIST_RESPONSE=$(curl -s -X POST "$BASE_URL/api/auth/register" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Dra. Maria Santos",
    "email": "maria@example.com",
    "password": "senha123",
    "role": "NUTRITIONIST",
    "crn": "CRN-3/12345",
    "specialty": "Nutrição Esportiva"
  }')
echo "$NUTRITIONIST_RESPONSE" | jq .
NUTRITIONIST_TOKEN=$(echo "$NUTRITIONIST_RESPONSE" | jq -r '.token // empty')
echo ""

# Teste 3: Login Paciente
echo "🔐 Teste 3: Login Paciente"
echo "--------------------------"
LOGIN_RESPONSE=$(curl -s -X POST "$BASE_URL/api/auth/login" \
  -H "Content-Type: application/json" \
  -d '{
    "email": "joao@example.com",
    "password": "senha123"
  }')
echo "$LOGIN_RESPONSE" | jq .
echo ""

# Teste 4: Criar Alimento (Nutricionista)
if [ -n "$NUTRITIONIST_TOKEN" ]; then
  echo "🍎 Teste 4: Criar Alimento"
  echo "--------------------------"
  FOOD_RESPONSE=$(curl -s -X POST "$BASE_URL/api/foods" \
    -H "Content-Type: application/json" \
    -H "Authorization: Bearer $NUTRITIONIST_TOKEN" \
    -d '{
      "name": "Banana",
      "category": "Fruta",
      "calories": 105,
      "protein": 1.3,
      "carbs": 27,
      "fats": 0.3,
      "fiber": 3.1,
      "servingSize": 100,
      "unit": "g",
      "description": "Banana nanica madura"
    }')
  echo "$FOOD_RESPONSE" | jq .
  echo ""
fi

# Teste 5: Listar Alimentos
echo "📋 Teste 5: Listar Alimentos"
echo "----------------------------"
curl -s -X GET "$BASE_URL/api/foods" | jq .
echo ""

# Teste 6: Criar Receita (Nutricionista)
if [ -n "$NUTRITIONIST_TOKEN" ]; then
  echo "👨‍🍳 Teste 6: Criar Receita"
  echo "--------------------------"
  RECIPE_RESPONSE=$(curl -s -X POST "$BASE_URL/api/recipes" \
    -H "Content-Type: application/json" \
    -H "Authorization: Bearer $NUTRITIONIST_TOKEN" \
    -d '{
      "title": "Smoothie de Banana",
      "description": "Smoothie nutritivo pós-treino",
      "ingredients": "1 banana\n200ml leite\n1 colher de whey",
      "instructions": "Bata todos os ingredientes no liquidificador",
      "category": "Bebidas",
      "difficulty": "Fácil",
      "prepTime": 5,
      "servings": 1,
      "calories": 200,
      "protein": 25,
      "carbs": 30,
      "fats": 3
    }')
  echo "$RECIPE_RESPONSE" | jq .
  echo ""
fi

# Teste 7: Listar Receitas
echo "📋 Teste 7: Listar Receitas"
echo "---------------------------"
curl -s -X GET "$BASE_URL/api/recipes" | jq .
echo ""

# Teste 8: Criar Vídeo (Nutricionista)
if [ -n "$NUTRITIONIST_TOKEN" ]; then
  echo "🎥 Teste 8: Criar Vídeo"
  echo "----------------------"
  VIDEO_RESPONSE=$(curl -s -X POST "$BASE_URL/api/videos" \
    -H "Content-Type: application/json" \
    -H "Authorization: Bearer $NUTRITIONIST_TOKEN" \
    -d '{
      "title": "Como preparar refeições saudáveis",
      "description": "Dicas práticas de meal prep",
      "url": "https://youtube.com/watch?v=example",
      "category": "Educação Nutricional",
      "duration": "10:30",
      "instructor": "Dra. Maria Santos"
    }')
  echo "$VIDEO_RESPONSE" | jq .
  echo ""
fi

# Teste 9: Listar Vídeos
echo "📋 Teste 9: Listar Vídeos"
echo "-------------------------"
curl -s -X GET "$BASE_URL/api/videos" | jq .
echo ""

echo "✅ Testes concluídos!"
echo "===================="
