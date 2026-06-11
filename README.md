# CRIA STYLE — Streetwear Urbano Premium

> Plataforma de e-commerce completa para a marca CRIA STYLE.  
> Stack: Next.js 15 · TypeScript · Prisma · PostgreSQL · Cloudinary · Framer Motion

---

## 🚀 Setup Local

### Pré-requisitos
- Node.js 18+
- PostgreSQL 14+
- Conta no [Cloudinary](https://cloudinary.com) (gratuita)

### 1. Clone o repositório
```bash
git clone https://github.com/SEU-USUARIO/cria-style.git
cd cria-style
```

### 2. Instale as dependências
```bash
npm install
```

### 3. Configure as variáveis de ambiente
```bash
cp .env.example .env
# Edite o .env com suas credenciais
```

### 4. Configure o banco de dados
```bash
# Suba as tabelas
npm run db:push

# Popule com dados iniciais (admin + categorias + produtos de exemplo)
npm run db:seed
```

### 5. Inicie o servidor de desenvolvimento
```bash
npm run dev
```

Acesse: http://localhost:3000  
Admin: http://localhost:3000/admin  
Login padrão: `admin@criastyle.com.br` / `admin123`

> ⚠️ **Troque a senha padrão após o primeiro acesso!**

---

## 🌐 Deploy no Render

### 1. Crie o banco PostgreSQL no Render
- No painel Render → **New → PostgreSQL**
- Copie a **Internal Database URL**

### 2. Crie o Web Service
- **New → Web Service** → conecte seu repositório GitHub
- Configurações:
  - **Environment:** Node
  - **Build Command:** `npm install && npm run build`
  - **Start Command:** `npm run start`
  - **Node Version:** 18

### 3. Variáveis de ambiente no Render
```
DATABASE_URL         → Internal Database URL do PostgreSQL criado
JWT_SECRET           → string longa e aleatória
CLOUDINARY_CLOUD_NAME
CLOUDINARY_API_KEY
CLOUDINARY_API_SECRET
NEXT_PUBLIC_APP_URL  → https://seu-app.onrender.com
```

### 4. Rode o seed no Render
No painel do Web Service → **Shell**:
```bash
npm run db:seed
```

---

## 📁 Estrutura do Projeto

```
cria-style/
├── prisma/
│   ├── schema.prisma      # Modelos do banco
│   └── seed.ts            # Dados iniciais
├── public/
│   └── index.html         # Preview estático
├── src/
│   ├── app/
│   │   ├── admin/         # Painel administrativo
│   │   ├── api/           # API Routes
│   │   ├── produto/       # Página de produto
│   │   └── produtos/      # Listagem
│   ├── components/
│   │   ├── shop/          # Componentes da loja
│   │   ├── ui/            # Componentes genéricos
│   │   └── layout/        # Header, Footer
│   ├── lib/
│   │   ├── prisma.ts      # Cliente Prisma
│   │   ├── auth.ts        # JWT helpers
│   │   └── cloudinary.ts  # Upload de imagens
│   ├── hooks/             # Custom hooks
│   └── types/             # TypeScript types
├── .env.example
├── next.config.js
└── tailwind.config.ts
```

---

## 🔐 Admin

| Rota | Descrição |
|------|-----------|
| `/admin` | Login |
| `/admin/dashboard` | Painel principal |
| `/admin/produtos` | Gerenciar produtos |
| `/admin/categorias` | Gerenciar categorias |
| `/admin/banners` | Gerenciar banners |
| `/admin/pedidos` | Visualizar pedidos |

---

## 💳 Pagamentos (preparado para integração futura)

A estrutura do banco já suporta:
- `Order.paymentMethod` — método de pagamento
- `Order.paymentId` — ID da transação (Mercado Pago / Stripe)
- `Order.shippingFee` — custo de frete
- `Order.shippingAddress` — endereço em JSON

Para ativar Mercado Pago, adicione as variáveis `MERCADOPAGO_ACCESS_TOKEN` e `MERCADOPAGO_PUBLIC_KEY` no `.env`.

---

## 📦 Scripts

| Comando | Descrição |
|---------|-----------|
| `npm run dev` | Servidor de desenvolvimento |
| `npm run build` | Build de produção |
| `npm run start` | Iniciar em produção |
| `npm run db:push` | Sincronizar schema com banco |
| `npm run db:seed` | Popular banco com dados iniciais |
| `npm run db:studio` | Abrir Prisma Studio |
