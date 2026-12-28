# Gerador de Aniversariantes · Interplan

Ferramenta interna que monta a arte de aniversariantes do mês das empresas do grupo. A pessoa escolhe a empresa e o mês, preenche os nomes e baixa a imagem pronta, sempre no padrão da marca.

## Formatos

| Formato | Tamanho (300 dpi) | Fundo |
|---|---|---|
| A4 em pé | 2480 × 3508 px | escuro, com confetes e balões |
| A4 deitado | 3508 × 2480 px | claro, com confetes |

Os dois saem em PNG ou PDF.

## O que é fixo e o que é editável

**Empresa:** Interplan e Interpet (juntas), Amax, Clínica Dearo ou Amor Eterno. Cada marca tem logo, cores e símbolo próprios.

**Interplan e Interpet** saem na mesma arte, no verde da Interplan e com os dois logos. O símbolo ao lado do nome mostra a empresa da pessoa: folha para Interplan, cachorro para Interpet.

**Fixo:** título "Aniversariantes do mês", logo e layout.

**Editável:**
- Mês
- Aniversariantes (nome e dia), um a um ou colando uma lista do Excel em "Colar lista pronta"
- Empresa de cada pessoa (só na arte Interplan e Interpet). Na lista colada, quem é da Interpet leva a palavra "Interpet" na linha
- Frase (só no A4 em pé, no máximo 2 linhas)

Os nomes são ordenados pelo dia e se reorganizam em colunas conforme a quantidade. Se a lista ficar longa demais, a tela avisa.

## Onde ficam os nomes

Só no navegador de quem usa. Nada é enviado para servidor nem para este repositório. Em outro computador, a lista começa vazia.

**Não coloque nomes nem datas de funcionários no código:** se o repositório for público, qualquer pessoa pode ver.

## Como usar

É um site estático, sem build nem dependências.

- **Online:** publique no GitHub Pages (Settings → Pages → branch `main`, pasta raiz).
- **Local:** abrir o `index.html` com dois cliques mostra a prévia, mas o navegador bloqueia o download. Para testar tudo, rode na pasta:
  ```bash
  python3 -m http.server 8000
  ```
  e acesse `http://localhost:8000`.

## Estrutura

```
gerador-de-aniversariantes/
├── index.html      página e estilos
├── app.js          marcas, desenho da arte, listas e download
├── logos.js        logos e título em vetor
├── assets/
│   ├── baloes.webp
│   ├── confete-paisagem.webp
│   └── confete-retrato.webp
└── README.md
```

## Ajustes rápidos (no `app.js`)

- **Cores e tamanho do logo de cada marca:** objeto `BRANDS`, no início do arquivo.
- **Nova empresa:** adicione o logo em `LOGOS` (`logos.js`), a marca em `BRANDS` e o nome dela em `ORDEM`.
- **Frase padrão:** constante `FRASE`.
- **Tamanhos e posições:** objeto `FMT`.

## Fonte

Mês, nomes e frase usam a Final Six, pelo kit da Adobe Fonts ligado no `index.html`. Se ela não carregar, entra a Livvic (Google Fonts), bem parecida. Nesse caso, confira no Adobe Fonts se o projeto web está ativo e inclui os pesos Light e Bold.
