# Kit v2 · Plataforma Sittax

Kit da nova linha de produtos (Plataforma), com a nova identidade extraída da proposta A. Convive com o kit atual (`../kit/`), que não é alterado.

## Uso

```html
<link rel="stylesheet" href="../kit/tokens.css">      <!-- tokens do Mandala DS -->
<link rel="stylesheet" href="../kit/componentes.css"> <!-- kit atual -->
<link rel="stylesheet" href="../kit-v2/tokens-v2.css">
<link rel="stylesheet" href="../kit-v2/componentes-v2.css">
<body class="v2">
```

Vitrine: `kit-v2/index.html` (no painel local, `http://localhost:4321/kit-v2/index.html`).

## O que já está no v2

| Componente | Regra |
|---|---|
| Tag | 20 px de altura, fonte de 12 px, line-height de 20 px, padding horizontal pequeno, em todas |
| Breadcrumb | Começa em Início; página atual em negrito. Fora da esteira, não passa por "Etapas" |
| Título | Nome da entidade grande, com o chip de status ao lado |
| Chip expansível | Só o ícone; expande ao passar o mouse ou focar (0,3 s) |
| Etapas | Linha limpa, sem caixa nem efeitos, ao lado do menu, rola com a tela |
| Menu contextual | Itens em lista, sem caixa por item |

## Lacunas (candidatas a token no Mandala DS)

As medidas novas ficam em `tokens-v2.css` (`--v2-*`): altura e fonte da tag, ponto das etapas, fonte do título e do menu, duração da animação. Para virarem tokens oficiais, propor no Mandala DS (`tokens/pendentes.tokens.json`) e na página `🧪 Propostas` do UI Kit.

## Ainda na proposta A, fora do v2

Vidro das abas e do menu flutuante (referência: Liquid Glass Navbar), assistente na barra inferior, gradiente fixo do topo e modo escuro. Entram no v2 conforme forem aprovados.

## Regras

- Não editar `../kit/tokens.css` nem os tokens protegidos da identidade.
- Só tokens; medida nova entra primeiro em `tokens-v2.css`.
