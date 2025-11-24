# 🥗 Nutrilho - Plataforma de Nutrição Social

Uma plataforma moderna e responsiva para democratizar o acesso à nutrição de qualidade, conectando pacientes a nutricionistas voluntários.

![Nutrilho](https://img.shields.io/badge/Status-Em_Desenvolvimento-yellow)
![React](https://img.shields.io/badge/React-18.2-blue)
![TypeScript](https://img.shields.io/badge/TypeScript-5.2-blue)
![Vite](https://img.shields.io/badge/Vite-5.0-purple)

## 🎯 Sobre o Projeto

O Nutrilho é uma iniciativa social que visa tornar a nutrição acessível para todos, independente da condição social. A plataforma conecta nutricionistas voluntários a pessoas que precisam de acompanhamento nutricional mas não têm recursos financeiros.

## ✨ Funcionalidades

### Para Pacientes
- 📊 **Dashboard Personalizado** - Acompanhe seu progresso em tempo real
- 🍽️ **Plano Alimentar** - Receba planos personalizados do seu nutricionista
- 📈 **Registro de Progresso** - Monitore peso, medidas e evolução
- 👨‍⚕️ **Conexão com Nutricionista** - Chat e acompanhamento profissional
- 🥗 **Receitas Saudáveis** - Acesso a receitas nutritivas e deliciosas
- 📱 **100% Responsivo** - Acesse de qualquer dispositivo

### Para Nutricionistas
- 👥 **Gestão de Pacientes** - Gerencie todos seus pacientes em um só lugar
- 📋 **Criação de Planos** - Crie planos alimentares personalizados
- 🗄️ **Banco de Alimentos** - Acesso a banco completo de alimentos e nutrientes
- 📊 **Relatórios** - Visualize estatísticas e evolução dos pacientes
- 💬 **Chat Integrado** - Comunicação direta com pacientes
- 📄 **Visualização de Exames** - Analise exames enviados pelos pacientes

## 🚀 Tecnologias

- **React 18** - Biblioteca JavaScript para interfaces
- **TypeScript** - Tipagem estática para JavaScript
- **Vite** - Build tool moderna e rápida
- **React Router** - Roteamento e navegação
- **Lucide React** - Ícones modernos
- **Recharts** - Gráficos e visualizações
- **CSS3** - Estilização moderna com variáveis CSS
- **sql.js** - SQLite compilado para WebAssembly (banco de dados local)
- **TACO API** - Tabela Brasileira de Composição de Alimentos (integração)

## 📦 Instalação e Uso

### Pré-requisitos
- Node.js 18+ 
- NPM ou Yarn

### Instalação

```bash
# Clone o repositório
git clone https://github.com/Victorow/Designdetelasparaapp.git

# Entre na pasta do frontend
cd Nutrilho/frontend

# Instale as dependências
npm install

# Inicie o servidor de desenvolvimento
npm run dev
```

O projeto estará disponível em `http://localhost:5173`

### 🥗 TACO API (Opcional - Banco de Alimentos Brasileiro)

Para importar alimentos da Tabela Brasileira de Composição de Alimentos:

#### Opção 1: Script Automático (Windows)
```powershell
# Execute o script de setup
.\setup-taco-api.ps1
```

#### Opção 2: Manual
```bash
# Instalar Bun
powershell -c "irm bun.sh/install.ps1 | iex"

# Clonar repositório TACO
cd C:\Projetos
git clone https://github.com/lvieirajr/taco-api.git
cd taco-api

# Instalar dependências
bun install

# Iniciar servidor
bun run dev --filter=taco-api
```

O servidor TACO estará disponível em `http://localhost:4000/graphql`

📖 **Documentação completa**: `TACO_API_INTEGRATION.md`

### Builds

```bash
# Build de produção
npm run build

# Preview do build
npm run preview

# Lint
npm run lint
```

## 📁 Estrutura do Projeto

```
frontend/
├── src/
│   ├── components/          # Componentes reutilizáveis
│   │   ├── Header.tsx
│   │   ├── Button.tsx
│   │   ├── Input.tsx
│   │   └── ProtectedRoute.tsx
│   ├── contexts/            # Contextos React
│   │   └── AuthContext.tsx
│   ├── pages/               # Páginas da aplicação
│   │   ├── public/          # Páginas públicas
│   │   │   ├── LandingPage.tsx
│   │   │   ├── Login.tsx
│   │   │   ├── RegisterPatient.tsx
│   │   │   └── RegisterNutritionist.tsx
│   │   ├── patient/         # Páginas do paciente
│   │   │   ├── Dashboard.tsx
│   │   │   ├── MealPlan.tsx
│   │   │   └── ProgressTracking.tsx
│   │   ├── nutritionist/    # Páginas do nutricionista
│   │   │   ├── Dashboard.tsx
│   │   │   ├── PatientManagement.tsx
│   │   │   └── CreateMealPlan.tsx
│   │   └── shared/          # Páginas compartilhadas
│   │       ├── Settings.tsx
│   │       ├── Notifications.tsx
│   │       └── Chat.tsx
│   ├── styles/              # Estilos globais
│   │   └── global.css
│   ├── App.tsx              # Componente principal
│   └── main.tsx             # Entry point
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts
└── README.md
```

## 🎨 Design System

### Cores Principais
- **Primary**: `#8B5CF6` (Roxo vibrante)
- **Secondary**: `#5DD9C1` (Verde-água)
- **Success**: `#10B981` 
- **Warning**: `#F59E0B`
- **Error**: `#EF4444`

### Componentes Base
- Botões (Primary, Secondary, Outline, Ghost, Danger)
- Inputs com ícones e validação
- Cards responsivos
- Badges de status
- Modais e alertas

## 🔐 Autenticação

O sistema possui dois tipos de usuários:

1. **Pacientes** - Acesso completo ao acompanhamento nutricional
2. **Nutricionistas** - Ferramentas profissionais de gestão

### Rotas Protegidas
- Autenticação obrigatória para dashboards
- Verificação de role (paciente/nutricionista)
- Aprovação necessária para nutricionistas

## 📱 Responsividade

O projeto é totalmente responsivo, com breakpoints para:
- 📱 Mobile: 480px
- 📱 Tablet: 768px
- 💻 Desktop: 1024px+

## 🌐 Rotas Principais

### Públicas
- `/` - Landing Page
- `/login` - Tela de Login
- `/cadastro/paciente` - Cadastro de Paciente
- `/cadastro/nutricionista` - Cadastro de Nutricionista
- `/recuperar-senha` - Recuperação de Senha

### Paciente (Autenticadas)
- `/paciente/dashboard` - Dashboard do Paciente
- `/paciente/plano-alimentar` - Plano Alimentar
- `/paciente/progresso` - Registro de Progresso
- `/paciente/perfil` - Perfil
- `/paciente/nutricionista` - Informações do Nutricionista

### Nutricionista (Autenticadas)
- `/nutricionista/dashboard` - Dashboard do Nutricionista
- `/nutricionista/pacientes` - Gestão de Pacientes
- `/nutricionista/planos/novo` - Criar Plano Alimentar
- `/nutricionista/alimentos` - Banco de Alimentos
- `/nutricionista/relatorios` - Relatórios

### Compartilhadas (Autenticadas)
- `/configuracoes` - Configurações
- `/notificacoes` - Notificações
- `/ajuda` - Ajuda e FAQ

## 🥗 Integração TACO API

O Nutrilho possui integração completa com a **TACO (Tabela Brasileira de Composição de Alimentos)**, permitindo importar alimentos oficiais com informações nutricionais precisas.

### Funcionalidades
- ✅ **Busca de alimentos** por nome (ex: "arroz", "feijão", "frango")
- ✅ **Seleção múltipla** para importação em lote
- ✅ **Prevenção de duplicatas** automática
- ✅ **Informações nutricionais completas** (calorias, proteínas, carboidratos, gorduras, fibras)
- ✅ **Categorização** automática dos alimentos
- ✅ **Detecção automática** de servidor TACO disponível

### Como Usar

1. **Inicie o servidor TACO** (veja instruções de instalação acima)
2. **Acesse**: Banco de Alimentos (`/nutricionista/alimentos`)
3. **Clique**: "Importar da TACO"
4. **Busque**: Digite o nome do alimento
5. **Selecione**: Marque os alimentos desejados
6. **Importe**: Clique em "Importar (N)"

### Arquivos Relacionados
- `src/services/tacoApi.ts` - Serviço de integração
- `src/pages/nutritionist/FoodDatabase.tsx` - Interface de importação
- `TACO_API_INTEGRATION.md` - Documentação completa
- `setup-taco-api.ps1` - Script de instalação automática

---

## 🚧 Status do Desenvolvimento

### ✅ Completo (100%)
- [x] **Estrutura base** do projeto (Vite + React + TypeScript)
- [x] **Sistema de rotas** com React Router
- [x] **Banco de dados SQLite** local (sql.js) com 19 tabelas
- [x] **15 repositórios CRUD** completos
- [x] **Autenticação** e contextos
- [x] **Componentes compartilhados** (Button, Input, Header, Toast, etc)
- [x] **Landing Page** completa e moderna
- [x] **Sistema de Login/Registro** funcional
- [x] **Dashboard do Paciente** completo
- [x] **Dashboard do Nutricionista** completo
- [x] **Banco de Alimentos** com CRUD + **TACO API** ⭐
- [x] **Criação de Planos Alimentares** complexos
- [x] **Visualização de Plano Alimentar** ativo
- [x] **Registro de Progresso** com gráficos
- [x] **Gestão de Pacientes** detalhada
- [x] **Relatórios e Estatísticas** reais
- [x] **Sistema de Chat** integrado
- [x] **Central de Notificações** completa
- [x] **Receitas com Favoritos**
- [x] **Perfis Editáveis** (Paciente e Nutricionista)
- [x] **Sistema de Backup/Reset**
- [x] Design 100% responsivo
- [x] **Paleta de cores** oficial

### 🎯 Integrações Completas
- [x] **21/21 componentes** integrados com SQLite
- [x] **Persistência total** de dados (offline-first)
- [x] **Relacionamentos** entre entidades funcionais
- [x] **TACO API** para importação de alimentos brasileiros

### 📋 Melhorias Futuras (Opcional)
- [ ] Backend REST API (sincronização cloud)
- [ ] Autenticação JWT com refresh tokens
- [ ] Hash de senhas (bcrypt)
- [ ] Notificações push
- [ ] Videochamadas integradas
- [ ] Upload de fotos de progresso
- [ ] Exportação de relatórios em PDF
- [ ] Multi-idioma (i18n)
- [ ] Testes unitários e E2E
- [ ] Deploy em produção

## 🤝 Contribuindo

Contribuições são bem-vindas! Para contribuir:

1. Fork o projeto
2. Crie uma branch para sua feature (`git checkout -b feature/NovaFeature`)
3. Commit suas mudanças (`git commit -m 'Adiciona nova feature'`)
4. Push para a branch (`git push origin feature/NovaFeature`)
5. Abra um Pull Request

## 📄 Licença

Este projeto está sob a licença MIT. Veja o arquivo [LICENSE](LICENSE) para mais detalhes.

## 👨‍💻 Autor

**Victor**

## 🙏 Agradecimentos

- Design inspirado nas melhores práticas de UX/UI
- Comunidade React e TypeScript
- Todos que contribuem para democratizar o acesso à saúde

---

⭐ Se este projeto te ajudou, deixe uma estrela!

🌟 **Nutrilho** - Democratizando o acesso à nutrição de qualidade
