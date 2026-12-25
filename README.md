# ATELIER BASE

E-commerce front-end completo em React, TypeScript, Tailwind CSS e React Router.

## Executar

```bash
npm install
npm run dev
```

Abra `http://127.0.0.1:5173`. Não abra `index.html` pelo Live Server na porta 5500:
o navegador não consegue transformar o arquivo TypeScript/TSX diretamente.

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
- `/login` — login separado dos clientes
- `/admin/login` — login separado dos administradores
- `/admin` — painel administrativo protegido

No `/admin/login`, informe o colaborador, o e-mail, a senha e o setor de trabalho.
O setor limita o menu disponível. A opção "Admin geral" libera todas as áreas.
As configurações da loja ficam persistidas no navegador e a exportação de dados
gera um arquivo `.csv` compatível com Excel.

Os dados são fictícios e ficam em memória durante a sessão. O checkout exige autenticação e o cartão com final `0000` simula uma recusa.