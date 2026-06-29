# Marmovar — Website

Website institucional da **Marmovar Concept, Lda** (marca **Marmovar**), empresa de aplicação e
colocação de pedra natural — granito, mármore, quartzo, cerâmico e quartzito — sediada em Ovar (Aveiro).

- **Stack:** [Astro](https://astro.build) 5 + TypeScript (saída 100% estática)
- **Alojamento:** GitHub Pages → `https://renatovalente5.github.io/Marmovar/`
- **Idioma:** Português de Portugal (pt-PT)
- **Objetivo de conversão:** *Pedir orçamento*

---

## Índice

1. [Requisitos](#requisitos)
2. [Instalação e desenvolvimento](#instalação-e-desenvolvimento)
3. [Build de produção](#build-de-produção)
4. [Publicação (GitHub Pages)](#publicação-github-pages)
5. [Estrutura do projeto](#estrutura-do-projeto)
6. [Como atualizar conteúdos](#como-atualizar-conteúdos)
7. [Decisões técnicas](#decisões-técnicas)
8. [Dados por confirmar pelo cliente](#dados-por-confirmar-pelo-cliente)
9. [Limitações conhecidas](#limitações-conhecidas)
10. [Checklist antes de publicar](#checklist-antes-de-publicar)

---

## Requisitos

- **Node.js 20+** e **npm**.

## Instalação e desenvolvimento

```bash
npm install        # instalar dependências
npm run dev        # servidor de desenvolvimento → http://localhost:4321/Marmovar/
```

Comandos disponíveis:

| Comando | Ação |
|---|---|
| `npm run dev` | Servidor local com recarga automática |
| `npm run build` | Build de produção para `dist/` |
| `npm run preview` | Pré-visualizar o build de produção |
| `npm run check` | Verificação de tipos (Astro/TypeScript) |

## Build de produção

```bash
npm run build      # gera o site estático em dist/ (imagens otimizadas em AVIF/WebP)
npm run preview    # serve dist/ localmente para validação final
```

## Publicação (GitHub Pages)

A publicação usa o **GitHub Actions** (ver `.github/workflows/deploy.yml`). Para ir para o ar:

1. No GitHub: **Settings → Pages → Build and deployment → Source = GitHub Actions**.
2. Publicar uma vez: separador **Actions → "Deploy para GitHub Pages" → Run workflow**.
   O site fica em `https://renatovalente5.github.io/Marmovar/` (HTTPS automático).
3. **Publicação automática em cada `push`** (opcional): no `deploy.yml`, descomentar o gatilho
   `push: branches: [main]`. A partir daí, cada `push` para `main` republica o site.

> O gatilho automático vem **desativado de propósito** para o site não ir para o ar antes de tempo.

> **Domínio próprio:** quando existir, defina-o em **Settings → Pages**, crie um ficheiro `public/CNAME`
> com o domínio, e em `astro.config.mjs` altere `site` para o domínio e remova/ajuste `base` (passa a `/`).
> Atualize também os URLs absolutos em `public/robots.txt` e `public/site.webmanifest`.

## Estrutura do projeto

```
Marmovar/
├─ .github/workflows/deploy.yml   # CI/CD para GitHub Pages
├─ astro.config.mjs               # config (site, base, sitemap, imagens)
├─ public/                        # assets servidos tal-qual (favicons, robots, og, manifest)
├─ src/
│  ├─ assets/
│  │  ├─ brand/                   # logo.png (cabeçalho), logo-mark.png (rodapé)
│  │  └─ projetos/                # fotografias dos trabalhos (otimizadas no build)
│  ├─ components/                 # Header, Footer, PageHero, CtaFinal, Icone, BaseHead
│  ├─ data/                       # ★ DADOS EDITÁVEIS (ver abaixo)
│  ├─ layouts/BaseLayout.astro    # esqueleto HTML + <head> + header/footer
│  ├─ lib/                        # url.ts (base-path) e schema.ts (dados estruturados)
│  ├─ pages/                      # uma página por ficheiro .astro
│  └─ styles/global.css           # design tokens + estilos globais
└─ README.md
```

## Como atualizar conteúdos

Quase tudo o que muda no dia-a-dia está em **`src/data/`** (ficheiros TypeScript simples e comentados):

| Ficheiro | O que contém |
|---|---|
| `src/data/empresa.ts` | **Contactos, morada, horário, NIF, identificação legal, redes sociais.** Fonte única — muda em todo o site. |
| `src/data/servicos.ts` | Serviços (título, resumo, descrição, aplicações, ícone). |
| `src/data/materiais.ts` | Materiais (aparência, características, aplicações, cuidados). |
| `src/data/projetos.ts` | Portefólio (imagem, título, material, categoria, texto alternativo). |
| `src/data/faq.ts` | Perguntas frequentes. |
| `src/data/navegacao.ts` | Itens do menu principal e legal. |

**Atualizar contactos:** editar `src/data/empresa.ts`. Quando os contactos forem reais, mudar
`contactosConfirmados` para `true` (isso passa a incluir telefone/e-mail nos dados estruturados).
Se o número for de telemóvel (9xx), mudar `telefoneTipo` para `'movel'` (ajusta a nota de custo de chamada).

**Adicionar um projeto ao portefólio:**
1. Colocar a fotografia em `src/assets/projetos/` (JPG de boa qualidade).
2. Em `src/data/projetos.ts`: importar a imagem no topo e acrescentar uma entrada ao array `projetos`
   (`imagem`, `titulo`, `material`, `categoria`, `alt` descritivo).

**Substituir imagens:** substituir o ficheiro em `src/assets/projetos/` (mantendo o nome) ou importar o novo
ficheiro. A otimização (AVIF/WebP, tamanhos responsivos) é feita automaticamente no build.

## Decisões técnicas

- **Astro + TypeScript:** otimização de imagens nativa (`astro:assets` → AVIF/WebP + `srcset`),
  componentes reutilizáveis e dados editáveis tipados, com saída estática ideal para GitHub Pages.
- **Sem backend / sem formulário:** o pedido de orçamento usa botões diretos (telefone, WhatsApp, e-mail
  pré-preenchido). Não há recolha de dados em servidor próprio.
- **Sem cookies e sem terceiros automáticos:** tipografias alojadas localmente ([Fontsource](https://fontsource.org)),
  sem Google Analytics, sem Google Fonts via CDN, mapa por *link* (sem *embed*). Por isso **não há banner de cookies**.
- **Tipografia:** *Fraunces* (títulos, serif) + *Inter* (corpo), ambas com licença aberta (OFL), auto-alojadas.
- **Acessibilidade:** desenvolvido para WCAG 2.2 AA (HTML semântico, foco visível, contraste, teclado).
- **SEO:** títulos/descrições únicos, canónicos, Open Graph, `sitemap`, `robots.txt`, dados estruturados Schema.org.

## Dados por confirmar pelo cliente

> Os valores abaixo estão como **placeholders** (marcados com `TODO(cliente)` em `src/data/empresa.ts`).
> **Substituir pelos reais antes de divulgar o site.**

- [ ] **Telefone** (e indicar se é fixo ou telemóvel)
- [ ] **WhatsApp**
- [ ] **E-mail** (e garantir que a caixa existe e funciona)
- [ ] **Horário de atendimento**
- [ ] **Capital social** (valor exato)
- [ ] **Conservatória do Registo Comercial** e **n.º de matrícula**
- [ ] **Área geográfica de atuação** (confirmar)
- [ ] Estatuto de **microempresa** e eventual licenciamento (IMPIC) — ver compliance

## Limitações conhecidas

- **Vulnerabilidades de dependências (`npm audit`):** os avisos existentes referem-se a ferramentas de
  *desenvolvimento/build* (ex.: servidor de dev do `esbuild`, `@astrojs/check`). **Não afetam o site publicado**,
  que é estático e não inclui dependências de execução. Por isso, **não correr `npm audit fix --force`** (atualizaria
  o Astro para uma versão *major* com alterações disruptivas).
- O conteúdo legal (Privacidade, Termos, Acessibilidade) é uma base de boa-fé e **deve ser validado pela empresa
  ou por um profissional jurídico** antes da divulgação. Não constitui certificação de conformidade.
- Algumas fotografias do portefólio devem ser confirmadas quanto à autoria/autorização de utilização.

## Checklist antes de publicar

- [ ] Substituir todos os contactos e dados legais reais em `src/data/empresa.ts` (`contactosConfirmados = true`).
- [ ] `npm run check` sem erros e `npm run build` com sucesso.
- [ ] Validar visualmente em telemóvel, tablet e computador.
- [ ] Confirmar que os botões de contacto funcionam (telefone, WhatsApp, e-mail).
- [ ] Validação jurídica dos textos legais.
- [ ] Ativar GitHub Pages (Source = GitHub Actions) e confirmar o URL público + HTTPS.
- [ ] Confirmar partilha social (imagem Open Graph) e a página 404.
