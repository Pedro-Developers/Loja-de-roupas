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
- `/login` — login separado dos clientes
- `/checkout` — carrinho e checkout protegido
- `/pedido-confirmado` — confirmação do pedido
- `/conta/*` — área do cliente protegida
- `/admin/login` — login separado dos administradores
- `/admin` — painel administrativo protegido

No `/admin/login`, informe o colaborador, o e-mail e a senha.
O Admin geral libera todas as áreas. Os funcionários cadastrados entram com
seu e-mail e senha, e recebem apenas as permissões definidas pelo Admin geral.
O Admin geral pode cadastrar funcionários em **Funcionários**, definir o setor
principal e escolher permissões de visualizar, criar, editar e exportar.
As configurações da loja ficam persistidas no navegador e a exportação de dados
gera um arquivo `.csv` compatível com Excel.

Os dados são fictícios. Funcionários e configurações ficam persistidos no
navegador; o checkout exige autenticação e o cartão com final `0000` simula
uma recusa.