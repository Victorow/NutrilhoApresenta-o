# Nutrilho Backend API

Backend completo desenvolvido em Java 17 com Spring Boot 3 para o sistema de gerenciamento nutricional Nutrilho.

## 🚀 Tecnologias

- **Java 17**
- **Spring Boot 3.2.0**
- **Spring Data JPA**
- **Spring Security + JWT**
- **PostgreSQL** (Supabase)
- **Lombok**
- **MapStruct**
- **Swagger/OpenAPI 3**
- **Maven**

## 📋 Pré-requisitos

- Java 17 ou superior
- Maven 3.6+
- Conta Supabase (PostgreSQL)
- IDE (IntelliJ IDEA, Eclipse, VS Code)

## ⚙️ Configuração

### 1. Clone o repositório

```bash
cd backend
```

### 2. Configure o Supabase

1. Crie um projeto no [Supabase](https://supabase.com)
2. Copie as credenciais do banco de dados
3. Crie um arquivo `.env` ou configure as variáveis de ambiente:

```properties
SUPABASE_DB_URL=jdbc:postgresql://db.your-project.supabase.co:5432/postgres
SUPABASE_DB_USER=postgres
SUPABASE_DB_PASSWORD=your-secure-password
JWT_SECRET=your-256-bit-secret-key-change-in-production
```

### 3. Atualize o `application.properties`

```properties
spring.datasource.url=${SUPABASE_DB_URL}
spring.datasource.username=${SUPABASE_DB_USER}
spring.datasource.password=${SUPABASE_DB_PASSWORD}
jwt.secret=${JWT_SECRET}
```

### 4. Execute a aplicação

```bash
mvn clean install
mvn spring-boot:run
```

A API estará disponível em `http://localhost:8080`

## 📚 Estrutura do Projeto

```
backend/
├── src/
│   ├── main/
│   │   ├── java/com/nutrilho/
│   │   │   ├── config/           # Configurações (Security, CORS, Swagger)
│   │   │   ├── controller/       # REST Controllers
│   │   │   ├── dto/              # Data Transfer Objects
│   │   │   │   ├── request/      # DTOs de requisição
│   │   │   │   └── response/     # DTOs de resposta
│   │   │   ├── exception/        # Exceções customizadas
│   │   │   ├── model/            # Entidades JPA
│   │   │   ├── repository/       # Repositórios JPA
│   │   │   ├── security/         # JWT e filtros de segurança
│   │   │   ├── service/          # Lógica de negócio
│   │   │   └── util/             # Classes utilitárias
│   │   └── resources/
│   │       └── application.properties
│   └── test/                     # Testes unitários e integração
├── pom.xml
└── README.md
```

## 🗄️ Modelo de Dados

### Entidades Principais

#### User
- `id` (UUID)
- `name`, `email`, `password`
- `role` (PATIENT, NUTRITIONIST, ADMIN)
- `status` (PENDING, APPROVED, REJECTED, INACTIVE)
- `emailVerified`, `avatar`, `phone`
- Relacionamento: 1:1 com Patient ou Nutritionist

#### Patient
- `id` (UUID)
- `user_id` (FK User)
- `nutritionist_id` (FK Nutritionist)
- `age`, `gender`, `dateOfBirth`
- `currentWeight`, `targetWeight`, `height`
- `goal`, `observations`, `medicalConditions`, `allergies`
- `activityLevel`, `lastConsultation`, `nextConsultation`
- `progressPercentage`
- Relacionamentos: 1:N com MealPlan, ProgressRecord, Consultation, Exam

#### Nutritionist
- `id` (UUID)
- `user_id` (FK User)
- `crn` (Registro Profissional)
- `specialty`, `bio`, `yearsExperience`
- `education`, `consultationPrice`
- `acceptsNewPatients`
- Relacionamentos: 1:N com Patient, Recipe, Video

#### MealPlan
- `id` (UUID)
- `patient_id` (FK Patient)
- `name`, `description`
- `startDate`, `endDate`
- `targetCalories`, `targetProtein`, `targetCarbs`, `targetFats`
- `status` (ACTIVE, COMPLETED, CANCELLED)
- Relacionamento: 1:N com Meal

#### Meal
- `id` (UUID)
- `mealPlan_id` (FK MealPlan)
- `name`, `time`, `description`
- Relacionamento: 1:N com MealFood

#### Food
- `id` (UUID)
- `name`, `category`
- `calories`, `protein`, `carbs`, `fats`
- `servingSize`, `unit`
- `vitamins`, `minerals`

#### Recipe
- `id` (UUID)
- `nutritionist_id` (FK Nutritionist)
- `title`, `description`
- `prepTime`, `servings`
- `difficulty`, `category`
- `ingredients`, `instructions`
- `calories`, `protein`, `carbs`, `fats`
- `imageUrl`

#### Video
- `id` (UUID)
- `nutritionist_id` (FK Nutritionist)
- `title`, `url`, `duration`
- `category`, `instructor`, `description`
- `views`, `likes`

#### ProgressRecord
- `id` (UUID)
- `patient_id` (FK Patient)
- `date`, `weight`, `height`
- `waist`, `hip`, `arm`, `leg`, `chest`
- `bodyFat`, `muscleMass`
- `notes`

#### Consultation
- `id` (UUID)
- `patient_id` (FK Patient)
- `date`, `type`, `status`
- `notes`, `nextConsultation`

#### Exam
- `id` (UUID)
- `patient_id` (FK Patient)
- `name`, `type`, `date`
- `fileUrl`, `results`
- `observations`

#### Message
- `id` (UUID)
- `sender_id`, `receiver_id` (FK User)
- `content`, `read`
- `timestamp`

#### Notification
- `id` (UUID)
- `user_id` (FK User)
- `title`, `message`, `type`
- `read`, `actionUrl`
- `timestamp`

## 🔐 Autenticação e Autorização

### Endpoints Públicos
- `POST /api/auth/register` - Registro de usuário
- `POST /api/auth/login` - Login
- `POST /api/auth/forgot-password` - Recuperação de senha
- `GET /api/auth/verify-email` - Verificação de email

### Endpoints Protegidos

Todos requerem header: `Authorization: Bearer {token}`

#### Patient Endpoints
- `GET /api/patients/profile` - Perfil do paciente
- `PUT /api/patients/profile` - Atualizar perfil
- `GET /api/patients/meal-plans` - Planos alimentares
- `GET /api/patients/progress` - Histórico de progresso
- `POST /api/patients/progress` - Registrar progresso
- `GET /api/patients/consultations` - Consultas
- `GET /api/patients/exams` - Exames
- `GET /api/patients/nutritionist` - Nutricionista

#### Nutritionist Endpoints
- `GET /api/nutritionists/profile` - Perfil do nutricionista
- `PUT /api/nutritionists/profile` - Atualizar perfil
- `GET /api/nutritionists/patients` - Listar pacientes
- `POST /api/nutritionists/patients` - Cadastrar paciente
- `GET /api/nutritionists/patients/{id}` - Detalhes do paciente
- `PUT /api/nutritionists/patients/{id}` - Atualizar paciente

#### Meal Plan Endpoints
- `POST /api/meal-plans` - Criar plano alimentar
- `GET /api/meal-plans/{id}` - Detalhes do plano
- `PUT /api/meal-plans/{id}` - Atualizar plano
- `DELETE /api/meal-plans/{id}` - Deletar plano
- `POST /api/meal-plans/{id}/meals` - Adicionar refeição
- `PUT /api/meal-plans/meals/{mealId}` - Atualizar refeição
- `DELETE /api/meal-plans/meals/{mealId}` - Remover refeição

#### Food Database Endpoints
- `GET /api/foods` - Listar alimentos
- `GET /api/foods/{id}` - Detalhes do alimento
- `POST /api/foods` - Cadastrar alimento
- `PUT /api/foods/{id}` - Atualizar alimento
- `DELETE /api/foods/{id}` - Deletar alimento
- `GET /api/foods/search` - Buscar alimentos

#### Recipe Endpoints
- `GET /api/recipes` - Listar receitas
- `GET /api/recipes/{id}` - Detalhes da receita
- `POST /api/recipes` - Cadastrar receita (Nutricionista)
- `PUT /api/recipes/{id}` - Atualizar receita
- `DELETE /api/recipes/{id}` - Deletar receita
- `POST /api/recipes/{id}/like` - Curtir receita

#### Video Endpoints
- `GET /api/videos` - Listar vídeos
- `GET /api/videos/{id}` - Detalhes do vídeo
- `POST /api/videos` - Cadastrar vídeo (Nutricionista)
- `PUT /api/videos/{id}` - Atualizar vídeo
- `DELETE /api/videos/{id}` - Deletar vídeo
- `POST /api/videos/{id}/view` - Registrar visualização

#### Messages Endpoints
- `GET /api/messages` - Listar conversas
- `GET /api/messages/{userId}` - Mensagens com usuário
- `POST /api/messages` - Enviar mensagem
- `PUT /api/messages/{id}/read` - Marcar como lida

#### Notifications Endpoints
- `GET /api/notifications` - Listar notificações
- `PUT /api/notifications/{id}/read` - Marcar como lida
- `PUT /api/notifications/read-all` - Marcar todas como lidas

## 📖 Documentação da API

Após iniciar a aplicação, acesse:

- **Swagger UI**: http://localhost:8080/swagger-ui.html
- **API Docs JSON**: http://localhost:8080/api-docs

## 🧪 Testes

```bash
# Executar todos os testes
mvn test

# Executar com cobertura
mvn clean test jacoco:report
```

## 📦 Build para Produção

```bash
# Gerar JAR
mvn clean package

# Executar JAR
java -jar target/nutrilho-backend-1.0.0.jar
```

## 🔒 Segurança

- **Passwords**: Criptografados com BCrypt
- **JWT**: Tokens com expiração de 24h
- **CORS**: Configurado para frontend (localhost:5173, 5174)
- **SQL Injection**: Protegido por JPA/Hibernate
- **XSS**: Sanitização de inputs

## 🌐 Variáveis de Ambiente

Criar arquivo `.env` na raiz:

```env
SUPABASE_DB_URL=jdbc:postgresql://db.xxxx.supabase.co:5432/postgres
SUPABASE_DB_USER=postgres
SUPABASE_DB_PASSWORD=your_password
JWT_SECRET=your_256_bit_secret_key
CORS_ORIGINS=http://localhost:5173,http://localhost:5174
```

## 📊 Monitoramento

- **Health Check**: http://localhost:8080/actuator/health
- **Metrics**: http://localhost:8080/actuator/metrics
- **Info**: http://localhost:8080/actuator/info

## 🤝 Contribuindo

1. Fork o projeto
2. Crie uma branch (`git checkout -b feature/NovaFuncionalidade`)
3. Commit suas mudanças (`git commit -m 'Add: Nova funcionalidade'`)
4. Push para a branch (`git push origin feature/NovaFuncionalidade`)
5. Abra um Pull Request

## 📝 Licença

Este projeto está sob a licença MIT.

## 👥 Autores

- **Victor** - Desenvolvimento Full Stack

## 📞 Suporte

Para suporte, envie um email para suporte@nutrilho.com ou abra uma issue no GitHub.

---

Desenvolvido com ❤️ por Victor
