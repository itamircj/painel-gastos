# 📊 Painel de Gastos Mensais

Controle seus gastos fixos, parcelas e assinaturas em um painel web privado, hospedado na sua própria conta Google.

**Cada pessoa tem a sua própria instância — seus dados ficam isolados na sua planilha.**

---

## ⚡ Como configurar (5 minutos)

### 1. Crie a planilha
- Acesse [sheets.google.com](https://sheets.google.com)
- Crie uma planilha em branco e chame de **"Painel de Gastos"**

### 2. Abra o Apps Script
- No menu da planilha: **Extensões → Apps Script**

### 3. Cole os dois arquivos

**Arquivo 1 — `Code.gs`**
- O editor já abre com um arquivo `Código.gs` vazio
- Apague tudo e cole o conteúdo de `Code.gs`

**Arquivo 2 — `index.html`**
- Clique em **+** ao lado de "Arquivos" → escolha **HTML**
- Nomeie exatamente `index` (sem `.html`)
- Apague o conteúdo padrão e cole o conteúdo de `index.html`

### 4. Salve e implante
- Salve tudo com `Ctrl+S`
- Clique em **Implantar → Nova implantação**
- Configure assim:
  - **Tipo:** App da Web
  - **Executar como:** Eu (seu e-mail)
  - **Quem tem acesso:** Somente eu ← mantém seus dados privados
- Clique em **Implantar**
- Autorize quando pedir permissão
- **Copie a URL gerada** — ela é o seu painel

### 5. Acesse
- Abra a URL copiada no navegador
- Funciona no computador e no celular
- Salva automaticamente na sua planilha

---

## 🔒 Privacidade

- Seus dados ficam **exclusivamente na sua conta Google**
- Nenhuma informação é enviada para servidores externos
- O acesso **"Somente eu"** garante que só você consegue abrir o painel
- Cada pessoa que usar este projeto terá sua própria planilha separada

---

## 📋 Funcionalidades

- **Lista completa** de despesas com filtros por categoria e tipo
- **4 tipos de recorrência:** Recorrente · Semi-fixo · Parcela · Único
- **Gráficos** de gastos por categoria e por tipo
- **Projeção futura** mostrando como os gastos caem conforme parcelas encerram
- **Importar extrato** — cole o texto do seu banco/cartão e as transações são detectadas automaticamente
- **Categorias personalizáveis** com cores
- **Export CSV** para análise no Excel/Sheets
- Salva automaticamente na planilha a cada edição

---

## 🆕 Atualizações futuras

Para atualizar o painel com novas versões:
1. Substitua o conteúdo dos arquivos no Apps Script
2. Vá em **Implantar → Gerenciar implantações**
3. Clique no lápis ✏️ → versão **"Nova versão"** → **Implantar**

Seus dados na planilha não são afetados pelas atualizações.
