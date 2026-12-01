# Jorginho Santos — Site Oficial

Site institucional e artístico do cantor **Jorginho Santos** (MPB & Pop Rock — *"O som da sua festa"*), com foco em presença artística e contratação de shows em Bertioga e no Litoral de São Paulo.

🔗 **[jorginhosantos.com.br](https://jorginhosantos.com.br)**

## Seções

- **Hero:** foto de palco em tela cheia, tagline e botões para ouvir as músicas e contratar um show pelo WhatsApp
- **Agenda de shows:** lista de datas gerada por JavaScript. Datas passadas somem automaticamente e há um estado para eventos fechados
- **Trajetória ("Por onde andei"):** destaques da carreira, como a abertura do show dos Titãs, o tributo a Renato Russo, o SESC Bertioga e festivais da região
- **Músicas & vídeos:** espaço para o player do Spotify/Deezer e galeria do YouTube com modal leve
- **Área do contratante:** press kit para download (release, fotos, rider técnico e mapa de palco)
- **Contato:** formulário de orçamento que envia a mensagem pronta para o WhatsApp da produção

## Tecnologias

- HTML5, CSS3 e JavaScript puro, sem dependências nem etapa de build
- Mobile-first, com animações de entrada ao rolar e suporte a `prefers-reduced-motion`
- SEO local: meta tags, Open Graph, dados estruturados (`schema.org/MusicGroup`), `sitemap.xml` e `robots.txt`
- Deploy estático na **Vercel**

## Estrutura

```
index.html            página única
css/style.css         estilos (paleta e tipografia em variáveis CSS)
js/main.js            menu, agenda, vídeos, formulário e animações
assets/img/           fotos otimizadas
assets/press-kit/     arquivos para download dos contratantes
vercel.json           cache dos arquivos estáticos
```

## Como editar

| O quê | Onde |
|---|---|
| Datas da agenda | lista `SHOWS` no topo de `js/main.js` |
| Número do WhatsApp | `CONFIG.whatsapp` em `js/main.js` e os links `wa.me` no `index.html` |
| Vídeos do YouTube | atributo `data-youtube-id` de cada card no `index.html` |
| Player do Spotify | bloco comentado na seção `#musicas` do `index.html` |
| Links das redes sociais | trechos marcados com `COLE AQUI` no `index.html` |
| Press kit | arquivos em `assets/press-kit/` (os nomes estão no `LEIA-ME.txt`) |

## Rodando localmente

Basta abrir o `index.html` no navegador ou servir a pasta:

```bash
npx serve .
```

## Identidade visual

- **Cores:** preto-azulado `#0B0D14`, grafite `#161A26`, dourado `#D4A64A` e âmbar `#F0C878`
- **Fontes:** Oswald (títulos), Cormorant Garamond itálico (frases de efeito) e DM Sans (texto)

---

© Jorginho Santos Produções. Todos os direitos reservados.
