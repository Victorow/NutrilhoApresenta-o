# Sistema de Notificações Toast - Nutrilho

## 🎯 Funcionalidade Implementada

Foi implementado um sistema completo de notificações toast (mensagens flutuantes) no frontend do Nutrilho, com integração na página de criação de planos alimentares.

## ✨ Características

### 1. Componente Toast
- **Localização**: `/src/components/Toast.tsx`
- **Tipos de notificação**:
  - ✅ **Success** (Verde) - Para ações bem-sucedidas
  - ❌ **Error** (Vermelho) - Para erros
  - ⚠️ **Warning** (Laranja) - Para avisos
  - ℹ️ **Info** (Azul) - Para informações gerais

- **Características**:
  - Animação suave de entrada (slide from right)
  - Duração configurável (padrão: 3 segundos)
  - Botão de fechar manual
  - Ícones contextuais
  - Design responsivo

### 2. Hook useToast
- **Localização**: `/src/hooks/useToast.ts`
- **Funções disponíveis**:
  ```typescript
  const {
    toasts,           // Array de toasts ativos
    showToast,        // Mostrar toast genérico
    showSuccess,      // Mostrar toast de sucesso
    showError,        // Mostrar toast de erro
    showWarning,      // Mostrar toast de aviso
    showInfo,         // Mostrar toast de informação
    removeToast,      // Remover toast específico
  } = useToast();
  ```

### 3. ToastContainer
- **Localização**: `/src/components/ToastContainer.tsx`
- Gerencia múltiplos toasts simultaneamente
- Empilha toasts verticalmente
- Posicionamento fixo no canto superior direito

## 🚀 Funcionalidade na Criação de Plano Alimentar

### Página: CreateMealPlan.tsx

#### 1. Salvar Rascunho
```typescript
const handleSaveDraft = () => {
  // Salva o plano no localStorage
  localStorage.setItem('meal_plan_draft', JSON.stringify(meals));
  showSuccess('Rascunho salvo com sucesso!');
};
```

**Comportamento**:
- Clique no botão "Salvar Rascunho"
- Plano é salvo no localStorage
- Toast de sucesso aparece
- Usuário permanece na página

#### 2. Enviar ao Paciente
```typescript
const handleSendToPatient = () => {
  // Valida se há alimentos no plano
  const hasFood = meals.some(meal => meal.foods.length > 0);
  
  if (!hasFood) {
    showError('Adicione pelo menos um alimento antes de enviar o plano.');
    return;
  }

  // Salva o plano completo
  const savedPlans = JSON.parse(localStorage.getItem('meal_plans') || '[]');
  savedPlans.push({
    id: Date.now().toString(),
    meals,
    createdAt: new Date().toISOString(),
    totals: calculateTotals()
  });
  localStorage.setItem('meal_plans', JSON.stringify(savedPlans));

  // Mostra toast de sucesso
  showSuccess('Plano alimentar enviado com sucesso ao paciente! 🎉');

  // Redireciona após 1.5 segundos
  setTimeout(() => {
    navigate('/nutritionist/dashboard');
  }, 1500);
};
```

**Comportamento**:
1. **Validação**: Verifica se há pelo menos um alimento no plano
2. **Erro**: Se não houver alimentos, mostra toast de erro
3. **Sucesso**: Se válido:
   - Salva o plano no localStorage
   - Mostra toast de sucesso com emoji 🎉
   - Aguarda 1,5 segundos
   - Redireciona para o dashboard do nutricionista

## 📱 Interface Visual

### Toast de Sucesso
```
┌────────────────────────────────────┐
│ ✓  Plano alimentar enviado com     │
│    sucesso ao paciente! 🎉    [X]  │
└────────────────────────────────────┘
```

### Toast de Erro
```
┌────────────────────────────────────┐
│ ✗  Adicione pelo menos um          │
│    alimento antes de enviar.  [X]  │
└────────────────────────────────────┘
```

## 🎨 Estilos CSS

**Localização**: `/src/components/Toast.css`

### Principais características:
- Border-left colorido conforme tipo
- Sombra suave
- Animação de entrada
- Transições suaves
- Responsivo (ajusta em mobile)

### Cores:
- Success: `#10b981` (Verde)
- Error: `#ef4444` (Vermelho)
- Warning: `#f59e0b` (Laranja)
- Info: `#3b82f6` (Azul)

## 💻 Como Usar em Outros Componentes

### Exemplo 1: Toast Simples
```typescript
import { useToast } from '../../hooks/useToast';

function MeuComponente() {
  const { showSuccess, showError } = useToast();

  const handleSave = () => {
    try {
      // Lógica de salvamento
      showSuccess('Dados salvos com sucesso!');
    } catch (error) {
      showError('Erro ao salvar dados.');
    }
  };

  return <button onClick={handleSave}>Salvar</button>;
}
```

### Exemplo 2: Toast com Duração Customizada
```typescript
const { showInfo } = useToast();

// Toast que fica 5 segundos
showInfo('Processando sua solicitação...', 5000);
```

### Exemplo 3: Múltiplos Toasts
```typescript
const { toasts, showSuccess, removeToast } = useToast();

return (
  <div>
    <ToastContainer toasts={toasts} removeToast={removeToast} />
    {/* Resto do componente */}
  </div>
);
```

## 🔄 Fluxo de Envio do Plano Alimentar

```
┌─────────────────────┐
│ Usuário clica em    │
│ "Enviar ao Paciente"│
└──────────┬──────────┘
           │
           ▼
┌─────────────────────┐
│ Validação:          │
│ Há alimentos?       │
└──────┬──────────────┘
       │
       ├─── NÃO ──→ Toast de Erro
       │
       └─── SIM ──→ ┌──────────────────┐
                    │ Salva plano no   │
                    │ localStorage     │
                    └─────────┬────────┘
                              │
                              ▼
                    ┌──────────────────┐
                    │ Mostra Toast     │
                    │ de Sucesso 🎉   │
                    └─────────┬────────┘
                              │
                              ▼
                    ┌──────────────────┐
                    │ Aguarda 1.5s     │
                    └─────────┬────────┘
                              │
                              ▼
                    ┌──────────────────┐
                    │ Redireciona para │
                    │ Dashboard        │
                    └──────────────────┘
```

## 📦 Arquivos Criados/Modificados

### Novos Arquivos:
1. `/src/components/Toast.tsx` - Componente de toast
2. `/src/components/Toast.css` - Estilos do toast
3. `/src/components/ToastContainer.tsx` - Container de toasts
4. `/src/hooks/useToast.ts` - Hook para gerenciar toasts

### Arquivos Modificados:
1. `/src/pages/nutritionist/CreateMealPlan.tsx` - Adicionada funcionalidade de toast e redirecionamento

## ✅ Build Status

```bash
npm run build
```

**Resultado**: ✅ Build concluído com sucesso!
- 2232 módulos transformados
- Bundle final: 772.95 kB
- CSS: 135.16 kB
- Tempo de build: 2.33s

## 🎯 Próximos Passos

1. **Integração com Backend**: Substituir localStorage por chamadas à API
2. **Notificações Push**: Adicionar suporte a notificações do navegador
3. **Histórico**: Implementar histórico de notificações
4. **Customização**: Permitir usuário escolher posição dos toasts
5. **Ações**: Adicionar botões de ação nos toasts (Desfazer, Ver detalhes, etc.)

## 🐛 Debug e Testes

### Testar Toast de Sucesso:
1. Acesse `/nutritionist/create-meal-plan`
2. Adicione pelo menos um alimento a uma refeição
3. Clique em "Enviar ao Paciente"
4. Toast verde deve aparecer
5. Após 1,5s, redireciona para dashboard

### Testar Toast de Erro:
1. Acesse `/nutritionist/create-meal-plan`
2. **Não** adicione nenhum alimento
3. Clique em "Enviar ao Paciente"
4. Toast vermelho deve aparecer com mensagem de erro

### Testar Salvar Rascunho:
1. Adicione alguns alimentos
2. Clique em "Salvar Rascunho"
3. Toast verde aparece
4. Abra DevTools → Application → LocalStorage
5. Verifique `meal_plan_draft` foi salvo

---

**Desenvolvido para Nutrilho - Sistema de Gestão Nutricional** 🥗
