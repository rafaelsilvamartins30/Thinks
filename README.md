# Thinks

O Thinks é meu caderno aberto. Nasceu de uma conversa com uma amiga sobre quem pode se chamar de pensador. Aqui eu escrevo sobre o que estou aprendendo, as coisas que quero fazer e as perguntas que ainda estão na minha cabeça.

## Onde mexer

| O que você quer fazer | Onde fica |
| --- | --- |
| Editar a apresentação | `index.md` |
| Publicar um texto ou uma tradução | `_posts/<titulo-curto>/` |
| Guardar imagens, áudios e arquivos dos posts | `assets/posts/<titulo-curto>/` |
| Dar nome a um idioma | `_data/languages.yml` |
| Editar os rótulos e as mensagens da interface | `_data/ui.yml` |
| Configurar o formulário de contato | `_data/contact.yml` |

## Publicar um texto

Crie uma pasta em `_posts/` para a publicação. Use um título curto, sem espaços nem acentos. Guarde o original e as traduções dentro dessa pasta, assim:

```text
_posts/
└── meu-texto/
    ├── 2026-12-14-meu-texto.md
    ├── 2026-12-14-meu-texto-en.md
    └── 2026-12-14-meu-texto-es.md
```

Cada arquivo começa com a data da sua versão no padrão `AAAA-MM-DD`. Um texto só em português precisa de apenas um arquivo:

```markdown
---
title: O que eu ando pensando
---

Começo do texto. Aqui vale **Markdown** normalmente.
```

Com a pasta e o Markdown prontos, faça commit e push na `main`. O Jekyll cria as páginas, agrupa as traduções e atualiza a lista e o menu lateral. Se o texto tiver mídia local, inclua os arquivos dela no commit. Você também pode publicar pelo navegador em [`_posts/` no GitHub](https://github.com/rafaelsilvamartins30/Thinks/tree/main/_posts), usando **Add file → Create new file**. Digite `meu-texto/2026-12-14-meu-texto.md` no campo do nome para criar a pasta junto com o arquivo e faça commit na `main`.

### Idiomas e traduções

Português brasileiro (`pt-BR`) é o padrão. Para escrever em outro idioma, adicione só `lang: en`, `lang: es` ou o código correspondente. Para juntar dois arquivos na mesma publicação, ponha a mesma chave `translation` nos dois. Exemplo:

| Arquivo | Campos além de `title` |
| --- | --- |
| `2026-12-14-meu-texto.md` | `translation: meu-texto` |
| `2026-12-14-meu-texto-en.md` | `lang: en` e `translation: meu-texto` |

Use uma chave curta e diferente para cada publicação. Na lista, cada publicação tem um único link. Use o seletor no topo para mudar o idioma do post. A data da primeira versão define a posição do texto, do mais recente ao mais antigo. Para um texto sem tradução, é só omitir `translation`.

O seletor no cabeçalho muda os rótulos e indica qual versão abrir na lista de posts e no menu. Se a versão escolhida não existir, o link abre em inglês quando disponível, depois em português e por fim na primeira versão disponível. Escolher português abre a versão em português quando ela existir. Cada página declara o idioma do próprio texto.

As versões são escritas e publicadas manualmente. Adicione os arquivos traduzidos ao mesmo commit, ou envie cada um quando estiver pronto. A interface tem os dez idiomas do portfólio em `_data/ui.yml`. Um post também pode usar outro idioma. Se faltar o nome, aparece o código.

### Imagem, vídeo, áudio e arquivos

**Imagem.** Salve a foto em `assets/posts/meu-texto/` e descreva a imagem entre os colchetes:

```liquid
![Descrição da imagem]({{ '/assets/posts/meu-texto/minha-foto.jpg' | relative_url }})
```

**Vídeo.** Envie ao YouTube como público ou não listado, com a incorporação habilitada. Na URL `https://www.youtube.com/watch?v=ABC123`, o ID é `ABC123`. Cole esta linha entre dois parágrafos, com uma linha em branco de cada lado:

```liquid
{% include video.html id="ABC123" title="Eu tocando minha primeira música" %}
```

**Áudio.** Salve o MP3 na mesma pasta de mídia e cole este trecho no Markdown para mostrar um player:

```html
<audio controls preload="none">
  <source src="{{ '/assets/posts/meu-texto/minha-gravacao.mp3' | relative_url }}" type="audio/mpeg">
  <a href="{{ '/assets/posts/meu-texto/minha-gravacao.mp3' | relative_url }}">Baixar o áudio</a>
</audio>
```

**PDF ou outro arquivo.** Salve na pasta de mídia e coloque um link:

```liquid
[Ler o PDF]({{ '/assets/posts/meu-texto/anotacoes.pdf' | relative_url }})
```

## Ativar o contato

Crie um formulário no [Web3Forms](https://web3forms.com/) dedicado ao Thinks. Copie a chave pública de envio para `web3forms_key` em `_data/contact.yml` e publique na `main`. Enquanto a chave estiver vazia, o site informa que o envio está indisponível. O site mostra a confirmação ali mesmo. Ao abrir o formulário por um post, o título vem preenchido e o link acompanha a mensagem.

## Ver no computador

Com Ruby e Bundler instalados, rode:

```sh
bundle install
bundle exec jekyll serve --baseurl ""
```

Abra <http://localhost:4000>. O site usa Jekyll para transformar Markdown em HTML. O JavaScript abre o menu móvel e guarda o idioma escolhido na interface.

## Configurar o GitHub Pages

Uma vez no repositório, vá em [Settings → Pages](https://github.com/rafaelsilvamartins30/Thinks/settings/pages) e escolha **GitHub Actions** em **Build and deployment → Source**. A Action em `.github/workflows/deploy.yml` publica em [Thinks](https://rafaelsilvamartins30.github.io/Thinks/) a partir da `main`. Depois do primeiro push, acompanhe a publicação na aba **Actions**. Também é possível rodá-la manualmente pela aba **Actions** selecionando a `main`.

## Licenças

O código usa a [licença MIT](LICENSE). Os textos do Thinks, incluindo a apresentação, os posts e o texto deste README, são de Rafael Silva Martins e estão sob [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/deed.pt-br). Ao reutilizar um texto, dê crédito ao autor, inclua o link para o original e para a licença e indique se fez alterações.
