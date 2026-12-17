# Linha Neutra

Projetos e inovação em estruturas. Site: https://vitorceolin.github.io/linha-neutra/

## Como publicar um texto novo (pelo navegador, sem instalar nada)

1. Abra a pasta [`src/content/posts`](src/content/posts).
2. Clique em **Add file › Create new file**.
3. Dê um nome ao arquivo, sem espaços nem acentos, terminando em `.md`. Exemplo: `flexao-simples.md`. Esse nome vira o endereço do post.
4. Cole o modelo abaixo e escreva o seu texto:

```markdown
---
titulo: "Notas sobre flexão simples"
resumo: "Uma ou duas frases que aparecem na lista de publicações."
data: 2026-12-20
categoria: Estudo
---

Seu texto começa aqui.

## Um subtítulo

Mais texto. **Negrito**, *itálico* e [links](https://exemplo.com).
```

5. Clique em **Commit changes...** e depois em **Commit changes**.
6. Em uns 2 minutos o post aparece no site. Dá para acompanhar na aba **Actions**: bolinha verde significa publicado.

### Campos do topo

| Campo | O que é |
|---|---|
| `titulo` | Título do post, entre aspas |
| `resumo` | Frase curta que aparece nos cartões |
| `data` | No formato ano-mês-dia: `2026-12-20` |
| `categoria` | Uma destas: `Estudo`, `Obra`, `Artigo`, `Projeto`, `Nota` |
| `rascunho` | Opcional. Com `rascunho: true` o post fica escondido |

### Fórmulas

Use `$...$` dentro da frase, como `$\sigma = M y / I$`, e `$$...$$` numa linha própria para a fórmula centralizada:

```markdown
$$
M_d = 0{,}68 \, b_w \, x \, f_{cd} \, (d - 0{,}4x)
$$
```

### Imagens e PDFs

1. Abra a pasta [`public/arquivos`](public/arquivos) e use **Add file › Upload files** para enviar a imagem ou o PDF.
2. No texto, use:

```markdown
![Descrição da imagem](/linha-neutra/arquivos/minha-foto.jpg)

[Baixar o memorial em PDF](/linha-neutra/arquivos/memorial.pdf)
```

Prefira nomes sem espaços e sem acentos.

### Editar ou apagar um post

Abra o arquivo em `src/content/posts`, clique no lápis para editar ou nos três pontinhos › **Delete file** para apagar, e confirme com **Commit changes**.

### Página Sobre

O texto fica em [`src/pages/sobre.astro`](src/pages/sobre.astro). Edite só as frases entre `<p>` e `</p>`.
