# ATELIER BASE

E-commerce front-end completo em React, TypeScript, Tailwind CSS e React Router.

## Executar

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

## Rotas principais

- `/` — vitrine
- `/produtos` — catálogo, busca e filtros
- `/produto/:id` — detalhe da peça
- `/login` — entrar ou criar conta
- `/checkout` — carrinho e checkout protegido
- `/pedido-confirmado` — confirmação do pedido
- `/conta/*` — área do cliente protegida
- `/admin` — painel administrativo

Os dados são fictícios e ficam em memória durante a sessão. O checkout exige autenticação e o cartão com final `0000` simula uma recusa.