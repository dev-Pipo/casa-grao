# Casa Grão — Site Institucional & Catálogo

Site oficial e protótipo da **Casa Grão** (São Paulo, SP), desenvolvido pela **Agência SCLM**.

> **Nota para continuidade de desenvolvimento (contexto do projeto):** este arquivo reúne todo o briefing, identidade visual, decisões técnicas e pendências para que qualquer sessão/chat continue o trabalho exatamente de onde paramos.

---

## 1. Sobre o Cliente & Objetivo

- **Marca:** Casa Grão
- **Localização:** São Paulo, SP (Brasil)
- **Segmento:** Padaria e pizzaria artesanal — pães, pizzas, focaccias, bolos e confeitaria **100% sem glúten**, **sem lactose** e com **opções veganas**.
- **Formato de venda atual:** Todos os produtos são vendidos **congelados** (congelamento artesanal, prontos para finalizar no forno, airfryer ou torradeira em casa; não prometer pão entregue quente/assado na hora).
- **Objetivos do site:**
  1. Dar visibilidade profissional e identidade marcante para a marca.
  2. Mostrar credibilidade com os pontos de venda/empórios onde a Casa Grão já está presente em São Paulo.
  3. Facilitar o contato direto via **WhatsApp** tanto para **clientes finais (encomendas)** quanto para **mercados, empórios e cafeterias (atacado / B2B)**.

---

## 2. Identidade Visual (Aprovada)

**Paleta de cores (MANTER — aprovada pelo cliente):**
- **Bege principal (fundo):** `#F6F1E7`
- **Bege areia (superfícies/rodapé):** `#EBE2D2`
- **Marfim / cartões:** `#FCF9F3`
- **Verde pastel clarito (protagonista):** `#CBE0CC`
- **Verde pastel suave (tint/badges):** `#E3EFE2` e `#DCEAD9`
- **Verde sálvia médio (detalhes/ícones):** `#6E9072` / `#5D7F61`
- **Verde bosque (textos principais e CTAs):** `#2C3E2F`
- **Texto secundário:** `#5B665A`
- **Detalhe trigo/crosta (sutil):** `#C59B6D`

**Tipografia:**
- Títulos / Display editorial: `Cormorant Garamond` (serif)
- Corpo / Interface: `Plus Jakarta Sans`

**Logo Vectorizado (SVG):**
- Arquivo standalone: `public/logo-casa-grao.svg`
- Componente Astro responsivo (`horizontal`, `stacked`, `mark`): `src/components/CasaGraoLogo.astro`

---

## 3. Pontos de Venda em São Paulo (Já Carregados)

1. **Casa Santa Luzia** (Jardins · SP)
2. **Master Supermercados**
3. **Empório Singular**
4. **Veg Sim Moema**
5. **Veg Sim Mooca**
6. **Chef Congelados**
7. **Mercado Veg**
8. **V Marché**

---

## 4. O Que Já Foi Feito

- Repositório público independente criado em `https://github.com/dev-Pipo/casa-grao` (branches `main` e `dev`).
- Deploy automático configurado para **GitHub Pages** em `.github/workflows/deploy.yml` (Node 22): `https://dev-pipo.github.io/casa-grao/`.
- Também pronto para **Cloudflare Pages** (`npm run build`, saída `dist`, `NODE_VERSION=22`).
- **Redesign editorial (v2):**
  - Hero editorial assimétrico com colagem fotográfica + selo circular botânico giratório (`SEM GLÚTEN · SEM LACTOSE · SÃO PAULO`).
  - Marquee botânico em verde pastel.
  - Cardápio **"A Fornada"** em layout Bento com filtros interativos (`Todos`, `Pães`, `Pizzas`, `Focaccias`, `Bolos`, `Veganos`) e botão de WhatsApp por produto.
  - Diretório **"Onde Encontrar"** com os 8 empórios/mercados parceiros de SP.
  - Seção **"Nossa Cozinha"** estilo manifesto editorial.
  - Bloco duplo de contato WhatsApp (**Cliente Final** + **Atacado & Empórios**) + botão flutuante.
- **Correção mobile aplicada:** logo SVG responsivo e `overflow-x: clip` para evitar quebra horizontal em telas estreitas.

---

## 5. Pendências / Próximos Passos

- [ ] **Imagens reais:** substituir as fotos ilustrativas (Unsplash) pelas fotos reais dos produtos da Casa Grão assim que o cliente enviar.
- [ ] **WhatsApp oficial:** substituir o placeholder `WHATSAPP_NUMBER = '5511999999999'` em `src/pages/index.astro` pelo número real da Casa Grão.
- [ ] **Redes sociais / links extras:** adicionar Instagram oficial e endereços/links dos mercados se desejado.
- [ ] **Cardápio real completo:** atualizar nomes exatos, pesos, descrições e sabores oficiais dos produtos.
- [ ] **Ajustes finos de design & mobile:** revisar após validação no celular e feedback visual.
- [ ] **Publicação final:** remover `<meta name="robots" content="noindex, nofollow" />` quando for para produção definitiva e conectar domínio próprio.

---

## 6. Stack & Notas Técnicas

- **Framework:** Astro 5 (`static`) + Tailwind CSS v4 (`@tailwindcss/vite`).
- **Node local (Windows):** `v20.11.0` — manter `"vite": "^6.4.6"` fixado em `devDependencies` enquanto o Node local não for atualizado para Node 22 LTS.
- **Idioma & Tom:**
  - Conversa com o usuário (Benicio): **espanhol**.
  - Textos do site: **português do Brasil (`pt-BR`)**, acolhedor, artesanal, sem jargão técnico e sem travessões (`—`).
- **Fluxo Git:** desenvolver na branch `dev` e fazer merge em `main` quando quiser publicar no GitHub Pages.

### Comandos

```bash
npm install
npm run dev
npm run build
```
