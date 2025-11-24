# 🥗 INTEGRAÇÃO TACO API - Tabela Brasileira de Composição de Alimentos

## 📋 Descrição

A **TACO API** é uma API GraphQL que fornece acesso à Tabela Brasileira de Composição de Alimentos, mantida pela UNICAMP. Ela contém informações nutricionais detalhadas de centenas de alimentos brasileiros.

**Repositório**: https://github.com/lvieirajr/taco-api

---

## 🚀 INSTALAÇÃO E CONFIGURAÇÃO

### Pré-requisitos
- **Bun** (gerenciador de pacotes JavaScript ultrarrápido)
- Node.js 18+ (caso não use Bun)

### Passo 1: Instalar Bun (Recomendado)

#### Windows (PowerShell)
```powershell
powershell -c "irm bun.sh/install.ps1 | iex"
```

#### Linux/Mac
```bash
curl -fsSL https://bun.sh/install | bash
```

Após a instalação, reinicie o terminal.

### Passo 2: Clonar o Repositório TACO API

```bash
# Navegue até uma pasta de projetos
cd C:\Projetos

# Clone o repositório
git clone https://github.com/lvieirajr/taco-api.git

# Entre na pasta
cd taco-api
```

### Passo 3: Instalar Dependências

```bash
bun install
```

**Alternativa com npm**:
```bash
npm install
```

### Passo 4: Rodar o Servidor

```bash
bun run dev --filter=taco-api
```

**Alternativa com npm**:
```bash
npm run dev --filter=taco-api
```

O servidor será iniciado em:
```
🚀 http://localhost:4000/graphql
```

---

## ✅ VERIFICAÇÃO

### Teste no Navegador

Abra seu navegador e acesse:
```
http://localhost:4000/graphql
```

Você verá o **GraphQL Playground** onde pode testar queries.

### Query de Teste

Cole esta query no playground:

```graphql
query {
  foods(search: "arroz", limit: 5) {
    id
    description
    category {
      name
    }
    attributes {
      energy {
        kcal
      }
      protein
      carbohydrate
      lipid
    }
  }
}
```

**Resultado Esperado**: Lista de alimentos com "arroz" no nome.

---

## 🎯 USO NO NUTRILHO

### Verificação Automática

O Nutrilho verifica automaticamente se a TACO API está disponível ao carregar a página de **Banco de Alimentos**.

### Interface

#### Servidor Online ✅
- Botão **"Importar da TACO"** aparece no topo da página
- Permite buscar e importar alimentos brasileiros

#### Servidor Offline ❌
- Botão **"TACO API Offline"** aparece
- Ao clicar, abre a documentação no GitHub

### Como Importar Alimentos

1. **Inicie o servidor TACO API** (conforme Passo 4 acima)
2. **Acesse**: `/nutritionist/food-database`
3. **Clique**: "Importar da TACO"
4. **Digite**: Nome do alimento (ex: "arroz", "feijão", "frango")
5. **Clique**: "Buscar"
6. **Selecione**: Os alimentos desejados (checkbox)
7. **Clique**: "Importar (N)" onde N é a quantidade selecionada
8. **Pronto**: Alimentos foram adicionados ao banco local!

---

## 📊 EXEMPLOS DE QUERIES GRAPHQL

### Buscar Alimentos por Nome
```graphql
query {
  foods(search: "feijão", limit: 10) {
    id
    description
    category {
      id
      name
    }
    attributes {
      base_qty
      base_unit
      energy {
        kcal
        kj
      }
      protein
      carbohydrate
      lipid
      fiber
    }
  }
}
```

### Listar Categorias
```graphql
query {
  categories {
    id
    name
  }
}
```

### Alimentos por Categoria
```graphql
query {
  foodsByCategory(categoryId: 1, limit: 20) {
    id
    description
    attributes {
      energy {
        kcal
      }
      protein
    }
  }
}
```

### Alimento Específico
```graphql
query {
  food(id: 1) {
    id
    description
    category {
      name
    }
    attributes {
      base_qty
      base_unit
      energy {
        kcal
      }
      protein
      carbohydrate
      lipid
      fiber
    }
  }
}
```

---

## 🔧 ARQUITETURA DA INTEGRAÇÃO

### Arquivos Criados

#### `src/services/tacoApi.ts`
Serviço principal que:
- Conecta com a API GraphQL
- Verifica disponibilidade do servidor
- Busca alimentos por termo
- Busca por categorias
- Converte dados TACO para formato local

#### `src/pages/nutritionist/FoodDatabase.tsx` (Modificado)
Interface que:
- Detecta servidor TACO
- Mostra modal de busca
- Permite seleção múltipla
- Importa para banco SQLite local

---

## 🗄️ ESTRUTURA DE DADOS

### Formato TACO (API)
```typescript
interface TacoFood {
  id: number;
  description: string;
  category: {
    id: number;
    name: string;
  };
  attributes: {
    base_qty: number;        // Quantidade base (ex: 100)
    base_unit: string;       // Unidade (ex: "g")
    energy: {
      kcal: number;          // Calorias em kcal
      kj: number;            // Calorias em kJ
    };
    protein: number;         // Proteínas (g)
    carbohydrate: number;    // Carboidratos (g)
    lipid: number;           // Gorduras (g)
    fiber: number;           // Fibras (g)
  };
}
```

### Formato Local (SQLite)
```typescript
interface Food {
  id: string;
  name: string;              // description
  category: string;          // category.name
  serving_size: number;      // base_qty
  unit: string;              // base_unit
  calories: number;          // energy.kcal
  protein: number;           // protein
  carbs: number;             // carbohydrate
  fats: number;              // lipid
  fiber: number;             // fiber
  is_local: 0 | 1;          // 0 = TACO, 1 = Manual
  source: 'TACO' | null;    // Origem
}
```

---

## 🎨 INTERFACE DO USUÁRIO

### Modal de Importação

```
┌─────────────────────────────────────────┐
│  Importar da TACO API               [X] │
├─────────────────────────────────────────┤
│                                         │
│  [ℹ️] Tabela Brasileira de Composição  │
│      Base de dados oficial...          │
│                                         │
│  [🔍 Buscar alimento...] [Buscar]      │
│                                         │
│  15 alimento(s) encontrado(s)          │
│  3 selecionado(s)                      │
│                                         │
│  ┌───────────────────────────────────┐ │
│  │ ☑ Arroz, integral, cozido        │ │
│  │   Cereais e derivados            │ │
│  │   🔥 124 kcal  🥩 2.6g  🌾 25.8g │ │
│  │   Base: 100g                     │ │
│  ├───────────────────────────────────┤ │
│  │ ☑ Feijão, preto, cozido          │ │
│  │   Leguminosas                    │ │
│  │   🔥 77 kcal  🥩 4.5g  🌾 14g    │ │
│  └───────────────────────────────────┘ │
│                                         │
│  [Cancelar]         [Importar (3)]     │
└─────────────────────────────────────────┘
```

---

## ⚙️ CONFIGURAÇÕES AVANÇADAS

### Mudar Porta da API

Edite `src/services/tacoApi.ts`:

```typescript
private baseUrl = 'http://localhost:4000/graphql';
// Mude para:
private baseUrl = 'http://localhost:NOVA_PORTA/graphql';
```

### Aumentar Limite de Resultados

No método `searchFoods()`:

```typescript
async searchFoods(searchTerm: string, limit = 50) // Padrão: 50
// Mude para:
async searchFoods(searchTerm: string, limit = 100) // Novo: 100
```

### Deploy em Produção

Para usar a TACO API em produção:

1. **Faça deploy** do servidor TACO em um servidor (Heroku, Railway, etc)
2. **Atualize** a URL no `tacoApi.ts`
3. **Configure CORS** no servidor TACO

---

## 🐛 TROUBLESHOOTING

### Erro: "TACO API não está disponível"

**Causas**:
- Servidor não está rodando
- Porta 4000 já está em uso
- Firewall bloqueando conexão

**Soluções**:
```bash
# Verificar se o servidor está rodando
curl http://localhost:4000/graphql

# Matar processo na porta 4000 (Windows)
netstat -ano | findstr :4000
taskkill /PID <PID> /F

# Rodar servidor novamente
cd C:\Projetos\taco-api
bun run dev --filter=taco-api
```

### Erro: "Nenhum alimento encontrado"

**Causas**:
- Termo de busca muito específico
- Erro de digitação

**Soluções**:
- Use termos genéricos (ex: "arroz" ao invés de "arroz integral cozido")
- Verifique ortografia
- Teste no GraphQL Playground primeiro

### Erro: "Alimento já existe"

**Comportamento Normal**: O sistema evita duplicatas checando o nome do alimento.

**Solução**: Se quiser reimportar, delete o alimento existente primeiro.

---

## 📚 RECURSOS ADICIONAIS

### Links Úteis
- **Repositório TACO API**: https://github.com/lvieirajr/taco-api
- **Documentação TACO UNICAMP**: http://www.nepa.unicamp.br/taco/
- **GraphQL Docs**: https://graphql.org/learn/
- **Bun**: https://bun.sh/

### Categorias Disponíveis na TACO

1. Cereais e derivados
2. Verduras, hortaliças e derivados
3. Frutas e derivados
4. Gorduras e óleos
5. Pescados e frutos do mar
6. Carnes e derivados
7. Leite e derivados
8. Bebidas (alcoólicas e não alcoólicas)
9. Ovos e derivados
10. Produtos açucarados
11. Miscelâneas
12. Industrializados
13. Preparados
14. Leguminosas e derivados
15. Nozes e sementes

---

## ✅ CHECKLIST DE INTEGRAÇÃO

- [x] Serviço `tacoApi.ts` criado
- [x] Interface integrada em `FoodDatabase.tsx`
- [x] Modal de importação implementado
- [x] Estilos CSS adicionados
- [x] Verificação automática de servidor
- [x] Conversão de dados TACO → SQLite
- [x] Prevenção de duplicatas
- [x] Busca por termo
- [x] Seleção múltipla
- [x] Indicador visual de selecionados
- [x] Botão de importação em lote
- [x] Feedback de sucesso/erro
- [x] Documentação completa

---

## 🎉 PRONTO PARA USO!

A integração está **100% funcional**. Basta:

1. ✅ Instalar e rodar o servidor TACO API
2. ✅ Acessar Banco de Alimentos no Nutrilho
3. ✅ Clicar em "Importar da TACO"
4. ✅ Buscar e importar alimentos brasileiros!

**Desenvolvido por**: GitHub Copilot + Claude Sonnet 4.5  
**Data**: 24/11/2025  
**Status**: ✅ **PRODUÇÃO READY**
