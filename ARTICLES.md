# Artigos

Cada artigo é um ficheiro Markdown, um por língua:

- Inglês: `src/content/articles/en/<slug>.md` → `www.zwosocial.com/articles/<slug>/`
- Português: `src/content/articles/pt/<slug>.md` → `www.zwosocial.com/pt/artigos/<slug>/`

## Cabeçalho

```yaml
---
title: 'Até 70 caracteres, com a pesquisa que as pessoas fazem'
description: 'Entre 70 e 170 caracteres. É o texto que aparece no Google e nas partilhas.'
lang: pt              # en ou pt
slug: ler-mensagens-sem-visto   # minúsculas, números e hífenes
key: ghost-mode       # igual nas duas línguas: liga a tradução (hreflang e botão EN/PT)
date: 2026-12-17T09:00:00Z
updated: 2027-01-10   # opcional, quando reveres o artigo
tags: ['Modo ghost', 'Privacidade']   # a primeira aparece no cartão
draft: false          # true esconde o artigo do site, do sitemap e do RSS
faq:                  # opcional: perguntas que o artigo responde, no fim da página e em JSON-LD
  - q: 'A pergunta tal como as pessoas a fazem?'
    a: 'Uma resposta curta e completa, que se entenda sem ler o resto do artigo.'
---
```

O build falha se faltar um campo ou se o título ou a descrição tiverem o tamanho errado.

## Tudo o resto é automático

- Página do artigo com breadcrumbs, tempo de leitura, chamada para descarregar a app e artigos relacionados
- `canonical`, `hreflang`, Open Graph, cartão do Twitter/X e JSON-LD (`BlogPosting`, `BreadcrumbList` e `FAQPage` quando há `faq`)
- Entrada em `/sitemap.xml`, `/rss.xml` e `/pt/rss.xml`
- Para assistentes de IA: cópia em Markdown ao lado da página (`/pt/artigos/<slug>.md`), entrada em `/llms.txt` e o texto completo em `/llms-full.txt`

## Depois de publicar

Quando o deploy chegar à produção, corre `bun run indexnow`: avisa o Bing (e Yandex, Seznam, Naver) de todas as páginas do sitemap. Para o Google, pede a indexação do artigo na Inspeção de URLs do Search Console.

## Boas práticas

- Um tema por artigo, com o título na forma como as pessoas pesquisam ("o GB WhatsApp é seguro").
- Liga para outros artigos e para a página inicial com caminhos relativos (`/pt/artigos/...`).
- Escreve só o que a app faz mesmo. Os artigos são a fonte que o Google e as pessoas vão citar.
