# Plataforma ONG — Entrega I (Fundamentos)

Estrutura base com HTML5 semântico, formulários com validação e máscaras (CPF, CEP, telefone), páginas obrigatórias e organização de pastas.

## Páginas
- `index.html`: missão, visão, valores, equipe e contatos.
- `projetos.html`: projetos, voluntariado, doações e links de transparência.
- `cadastro.html`: formulário com campos obrigatórios, agrupamento lógico e máscaras.

## Pastas
```
ong-plataforma/
├── index.html
├── projetos.html
├── cadastro.html
├── css/styles.css
├── js/masks.js
└── img/placeholder-*.jpg, logo-ong.png
```

## Validação
- Atributos nativos: `required`, `pattern`, `type`, `min`, `max`.
- Máscaras JS: CPF, CEP, telefone (arquivo `js/masks.js`).

## Como abrir
Basta abrir `index.html` no navegador. Para publicar, envie tudo para um repositório **público** no GitHub (incluindo pastas `css/`, `js/` e `img/`). Ative o GitHub Pages se desejar visualizar online.