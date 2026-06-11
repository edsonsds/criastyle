#!/bin/bash

# ────────────────────────────────────────────────────────
# CRIA STYLE — Script de setup Git + GitHub
# ────────────────────────────────────────────────────────
# Como usar:
#   1. Crie um repositório VAZIO no GitHub chamado "cria-style"
#   2. Edite a variável GITHUB_USER abaixo com seu usuário
#   3. Execute: chmod +x setup-git.sh && ./setup-git.sh
# ────────────────────────────────────────────────────────

GITHUB_USER="SEU_USUARIO_GITHUB"
REPO_NAME="cria-style"

echo ""
echo "🚀 CRIA STYLE — Inicializando repositório Git"
echo "──────────────────────────────────────────────"

# Init
git init
git add .
git commit -m "feat: initial commit — CRIA STYLE e-commerce

- Next.js 15 + TypeScript + Tailwind CSS
- Prisma schema com Product, Category, Order, Banner, User
- API Routes: /api/produtos, /api/upload, /api/admin/auth
- Landing page pixel-faithful ao design da marca
- Painel admin com login JWT
- Cloudinary para upload de imagens
- Configuração Render (render.yaml)
- README com instruções completas"

# Remote
git branch -M main
git remote add origin "https://github.com/${GITHUB_USER}/${REPO_NAME}.git"

echo ""
echo "✅ Pronto! Agora execute:"
echo ""
echo "   git push -u origin main"
echo ""
echo "Depois no Render:"
echo "  1. New → Web Service → conecte o repositório"
echo "  2. New → PostgreSQL → copie a Internal URL"
echo "  3. Configure as env vars (veja README.md)"
echo ""
