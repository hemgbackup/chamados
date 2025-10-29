# Chamados TI - Hospital Estância Morro Grande

Sistema web completo de gerenciamento de chamados de TI desenvolvido para o Hospital Estância Morro Grande. Permite que colaboradores abram chamados sem necessidade de login através de QR Code, com painel administrativo para gerenciamento.

## 📋 Visão Geral

**Data de Criação**: 29 de Outubro de 2025
**Status**: MVP Completo e Testado
**Tipo**: Sistema de Helpdesk Interno

## 🏗️ Arquitetura

### Stack Tecnológico
- **Frontend**: React 18 + TypeScript + TailwindCSS + Wouter (routing)
- **Backend**: Node.js + Express + TypeScript
- **Banco de Dados**: MemStorage (armazenamento em memória)
- **Bibliotecas Principais**:
  - React Query (gerenciamento de estado servidor)
  - React Hook Form + Zod (validação de formulários)
  - date-fns (formatação de datas)
  - qrcode (geração de QR codes)
  - shadcn/ui (componentes UI)

### Estrutura do Projeto
```
├── client/                    # Frontend React
│   ├── src/
│   │   ├── pages/            # Páginas da aplicação
│   │   │   ├── abrir-chamado.tsx
│   │   │   └── admin.tsx
│   │   ├── components/       # Componentes reutilizáveis
│   │   │   ├── ui/          # Componentes shadcn
│   │   │   └── qr-code-display.tsx
│   │   ├── lib/             # Utilitários
│   │   ├── App.tsx          # Configuração de rotas
│   │   └── index.css        # Estilos globais
│   └── index.html
├── server/                   # Backend Express
│   ├── storage.ts           # Interface e implementação de storage
│   ├── routes.ts            # Rotas da API
│   └── index.ts             # Servidor Express
├── shared/                   # Código compartilhado
│   └── schema.ts            # Schemas e tipos TypeScript
└── design_guidelines.md     # Diretrizes de design
```

## ✨ Funcionalidades Implementadas

### 1. Página de Abertura de Chamados (`/abrir`)
- ✅ Formulário intuitivo e validado
- ✅ Campos: Nome, Setor, Tipo de Problema, Descrição
- ✅ Validação em tempo real com mensagens de erro
- ✅ Feedback visual de sucesso após envio
- ✅ Reset automático do formulário
- ✅ Design responsivo (mobile/tablet/desktop)

### 2. Painel Administrativo (`/admin`)
- ✅ Listagem de todos os chamados
- ✅ Tabela completa no desktop com colunas: Nº, Colaborador, Setor, Tipo, Data/Hora, Status, Ações
- ✅ Layout de cards no mobile para melhor experiência
- ✅ Funcionalidade de marcar chamados como resolvidos
- ✅ Auto-refresh a cada 10 segundos
- ✅ Indicador visual de última atualização
- ✅ Estado vazio quando não há chamados
- ✅ Badges de status coloridos (Aberto/Resolvido)

### 3. Sistema de QR Code
- ✅ Geração automática de QR Code apontando para `/abrir`
- ✅ Botão flutuante no painel admin
- ✅ Card expansível com QR Code
- ✅ Funcionalidade de download do QR Code
- ✅ Design não intrusivo

### 4. Backend Robusto
- ✅ API RESTful com Express
- ✅ Validação de dados com Zod
- ✅ Tratamento de erros apropriado
- ✅ Ordenação de chamados por data (mais recentes primeiro)
- ✅ Geração dinâmica de QR Code

## 🎨 Design System

### Cores (Tema Hospitalar)
- **Primary**: Azul ciano profissional (`200 95% 38%`) - usado para elementos principais
- **Background**: Tons neutros claros para conforto visual
- **Status Aberto**: Azul (badge primary)
- **Status Resolvido**: Verde (badge secondary)
- **Destructive**: Vermelho para ações críticas

### Tipografia
- **Fonte**: Inter (clean, profissional, legível)
- **Hierarquia**: Títulos em bold/semibold, corpo em regular
- **Tamanhos**: De text-xs a text-3xl com uso consistente

### Componentes
- Cards com sombras sutis (`shadow-md`)
- Botões com estados hover/active/disabled
- Inputs com altura de 48px (h-12) para facilitar toque
- Badges arredondados (`rounded-full`) com indicadores de status
- Responsividade first-mobile

## 🔌 API Endpoints

### `GET /api/chamados`
Retorna lista de todos os chamados ordenados por data (mais recentes primeiro)
```typescript
Response: Chamado[]
```

### `POST /api/chamados`
Cria novo chamado
```typescript
Request Body: {
  nomeColaborador: string (min 3 chars)
  setor: "Administração" | "Enfermagem" | "Psicologia" | "Farmácia" | "Refeitório" | "Manutenção" | "Financeiro"
  tipoproblema: "Computador" | "Impressora" | "Internet" | "Sistema" | "Outro"
  descricao: string (min 10 chars)
}
Response: Chamado (201 Created)
```

### `PATCH /api/chamados/:id/resolver`
Marca chamado como resolvido
```typescript
Response: Chamado (200 OK)
```

### `GET /api/qrcode`
Gera QR Code apontando para a página de abertura
```typescript
Response: {
  url: string
  qrCodeDataUrl: string (base64)
  message: string
}
```

## 📊 Modelo de Dados

### Chamado
```typescript
{
  id: string              // UUID gerado automaticamente
  nomeColaborador: string // Nome do colaborador
  setor: string          // Setor de atuação
  tipoproblema: string   // Tipo do problema
  descricao: string      // Descrição detalhada
  dataHora: Date         // Timestamp de criação (automático)
  status: string         // "aberto" | "resolvido"
}
```

## 🚀 Como Executar

O projeto já está configurado e rodando. O workflow "Start application" executa:
```bash
npm run dev
```

Acesse:
- **Frontend**: http://localhost:5000
- **Página de Abertura**: http://localhost:5000/abrir
- **Painel Admin**: http://localhost:5000/admin

## 🧪 Testes

✅ Todos os testes end-to-end foram executados com sucesso, incluindo:
- Criação de chamados via formulário
- Visualização no painel administrativo
- Marcação de chamados como resolvidos
- Auto-refresh funcionando corretamente
- Exibição e download de QR Code
- Responsividade em diferentes dispositivos

## 📱 Responsividade

### Mobile (< 768px)
- Layout de cards para lista de chamados
- Formulário em coluna única
- Botões full-width
- QR Code em posição sticky no topo

### Tablet/Desktop (≥ 768px)
- Tabela completa com todas as colunas
- Formulário com espaçamento generoso
- QR Code fixo no canto inferior direito
- Melhor aproveitamento do espaço horizontal

## 🔐 Segurança

- Validação de entrada com Zod em todas as operações
- Sanitização de dados no backend
- Tratamento apropriado de erros sem expor detalhes internos
- Sem necessidade de autenticação (por design - uso interno via QR Code)

## 📈 Melhorias Futuras Sugeridas

1. **Persistência de Dados**: Migrar de MemStorage para banco de dados real (PostgreSQL)
2. **Notificações**: Adicionar sistema de notificações para novos chamados
3. **Filtros Avançados**: Implementar filtros por setor, tipo e data no admin
4. **Histórico**: Adicionar comentários e timeline de atualizações
5. **Dashboard**: Criar visualizações e métricas (chamados por setor, tempo médio)
6. **Priorização**: Sistema de prioridades (baixa, média, alta, urgente)
7. **Anexos**: Permitir upload de imagens/documentos
8. **Autenticação Admin**: Proteger painel administrativo com login

## 👥 Uso Recomendado

1. **Imprimir QR Codes**: Acessar `/admin`, clicar no ícone de QR Code, baixar e imprimir
2. **Distribuir QR Codes**: Colocar em locais estratégicos (recepção, salas, corredores)
3. **Monitoramento**: Manter painel admin aberto para visualização em tempo real
4. **Atendimento**: Resolver chamados conforme prioridade e tipo

## 📝 Notas Técnicas

- **Storage**: Atualmente usando MemStorage (dados são perdidos ao reiniciar)
- **Auto-refresh**: Implementado com React Query `refetchInterval: 10000`
- **QR Code**: Gerado dinamicamente com base na URL do servidor
- **Timezone**: Datas formatadas em pt-BR com date-fns
- **Performance**: Otimizado para até centenas de chamados simultâneos

## ✅ Status do Projeto

**MVP Completo**: Todas as funcionalidades solicitadas foram implementadas e testadas com sucesso. O sistema está pronto para uso em ambiente de produção (recomenda-se adicionar persistência de dados antes do deploy final).

---

**Desenvolvido para**: Hospital Estância Morro Grande  
**Data**: Outubro 2025  
**Stack**: React + TypeScript + Express + TailwindCSS
