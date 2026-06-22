# ⚽🏆 Álbum da Copa 2026

Aplicação interativa de álbum de figurinhas da Copa do Mundo FIFA 2026, desenvolvida com React + Vite. Complete seu álbum virtual colando figurinhas dos jogadores, acompanhe seu progresso e confira as últimas notícias sobre o torneio.

---

## Funcionalidades

- Álbum interativo com 6 seleções e 68 jogadores
- Clique na figurinha para colar, clique novamente para remover
- Efeito holográfico nas figurinhas coladas
- Badge especial para jogadores lendários
- Progresso salvo automaticamente no navegador
- Filtro por grupo (A ao F)
- Aba de notícias com as últimas da Copa

---

## Como rodar o projeto

**Pré-requisitos:** Node.js v18 ou superior

```bash
npm install
npm run dev
```

Acesse em: http://localhost:5173

---

## Bibliotecas utilizadas

| Biblioteca | Uso |
|---|---|
| react | Biblioteca principal para construir a interface |
| react-dom | Renderiza o React no navegador |
| vite | Ferramenta de build |
| axios | Requisições HTTP para as APIs |

---

## APIs utilizadas

| API | URL | Uso |
|---|---|---|
| RSS2JSON | https://api.rss2json.com | Converte o RSS do Google News em JSON |
| Google News RSS | https://news.google.com/rss | Notícias sobre a Copa em português |
| FlagCDN | https://flagcdn.com | Imagens das bandeiras dos países |

---

## Estrutura do projeto

```
album-copa-2026/
├── src/
│   ├── components/
│   │   ├── Figurinha.jsx
│   │   ├── Figurinha.module.css
│   │   ├── Header.jsx
│   │   ├── Header.module.css
│   │   ├── Noticias.jsx
│   │   ├── Noticias.module.css
│   │   ├── PaginaSelecao.jsx
│   │   └── PaginaSelecao.module.css
│   ├── data/
│   │   └── players.js
│   ├── hooks/
│   │   └── useAlbum.js
│   ├── App.jsx
│   ├── App.module.css
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
└── README.md
```

---

Desenvolvido como projeto da disciplina de **Desenvolvimento Front End 1**.
