# Thinks

O Thinks é meu caderno aberto. Nasceu de uma conversa com uma amiga sobre quem pode se chamar de pensador. Aqui eu escrevo sobre o que estou aprendendo, as coisas que quero fazer e as perguntas que ainda estão na minha cabeça.

## Como publicar

Crie um arquivo em `_posts/` com o nome `AAAA-MM-DD-titulo-do-post.md`. Use a data da publicação e um título curto no nome do arquivo, sem espaços nem acentos. Dentro dele, escreva assim:

```markdown
---
title: O que eu ando pensando
---

Começo do texto. Aqui vale **Markdown** normalmente.
```

Faça commit e push na `main`. O Jekyll cria a página e atualiza o arquivo de posts e o menu lateral. Dá para fazer tudo pelo navegador em [`_posts/` no GitHub](https://github.com/rafaelsilvamartins30/Thinks/tree/main/_posts), usando **Add file → Create new file** e fazendo commit na `main`. Para editar a página inicial, o arquivo é `index.md`.

## Idiomas

O idioma padrão de um post é português brasileiro. Para publicar em outro idioma, coloque `lang: en` e `language_name: English` entre os delimitadores `---`. Para ligar uma tradução ao original, use o mesmo campo `translation: assunto-do-post` nos dois arquivos. Use nomes de arquivo diferentes, como `2026-12-14-assunto.md` e `2026-12-14-topic-en.md`. Também dá para publicar um texto em qualquer um dos idiomas sem criar outra versão.

## Ver no computador

Com Ruby e Bundler instalados, rode:

```sh
bundle install
bundle exec jekyll serve --baseurl ""
```

Abra <http://localhost:4000>. O site usa Jekyll para transformar Markdown em HTML. O botão de tema é o único JavaScript.

## Configurar o GitHub Pages

Uma vez no repositório, vá em [Settings → Pages](https://github.com/rafaelsilvamartins30/Thinks/settings/pages) e escolha **GitHub Actions** em **Build and deployment → Source**. A Action em `.github/workflows/deploy.yml` publica em [Thinks](https://rafaelsilvamartins30.github.io/Thinks/) a partir da `main`. Depois do primeiro push, acompanhe a publicação na aba **Actions**. Também é possível rodá-la manualmente pela aba **Actions** selecionando a `main`.

## Licenças

O código usa a [licença MIT](LICENSE). Os textos do Thinks, incluindo a apresentação, os posts e o texto deste README, são de Rafael Silva Martins e estão sob [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/deed.pt-br). Ao reutilizar um texto, dê crédito ao autor, inclua o link para o original e para a licença e indique se fez alterações.
