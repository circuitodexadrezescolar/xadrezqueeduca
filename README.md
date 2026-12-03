# Xadrez que Educa — site da campanha

Site estático (HTML, CSS e JavaScript puros, sem build), pronto para GitHub Pages.

## Publicar no GitHub Pages
1. Crie um repositório (ex.: `xadrez-que-educa`) e envie **todo o conteúdo desta pasta** para a raiz.
2. No GitHub: *Settings → Pages → Source: Deploy from a branch → main / (root)*.
3. Troque `https://SEU-USUARIO.github.io/xadrez-que-educa/` pela URL final em:
   - `assets/js/config.js` (`site.url`)
   - `index.html` (canonical, `og:url`, `og:image`, `twitter:image`)
   - `robots.txt` e `sitemap.xml`

Para testar localmente: `python3 -m http.server` dentro desta pasta e abra `http://localhost:8000`.

## Editar o conteúdo
Quase tudo fica em **`assets/js/config.js`**:

| O que mudar | Onde |
|---|---|
| Valor captado, nº de contribuintes, data da atualização | `funding.raised`, `funding.contributors`, `funding.lastUpdate` (com `raised: null` a barra de progresso fica oculta) |
| Meta e prazo | `funding.goal`, `funding.deadline` |
| WhatsApp e mensagens automáticas | `contact`, `whatsappMessages` |
| Exibir dados bancários | `bank.showPublicly: true` (hoje está `false`) |
| Fotos (hero, sobre, chamada final, galeria) | `photos` — arquivos em `assets/img/fotos/` |
| Logomarcas institucionais (Ministério, Governo Federal, LIE) | `logos.institutional` — só arquivos oficiais |
| Materiais para contadores | `documents.materials` — arquivos em `assets/materiais/` |
| Perguntas frequentes | `faq` |
| Etiquetas do rodapé | `footer.extra` |

## Estrutura
```
index.html                 página única com as 12 seções
assets/css/styles.css      estilos (mobile-first)
assets/js/config.js        configuração central
assets/js/main.js          interações (calculadora, galeria, contagem, QR Code…)
assets/vendor/qrcode.js    gerador de QR Code (MIT), sem serviços externos
assets/fonts/              Archivo e Inter (auto-hospedadas)
assets/img/fotos/          fotografias originais (apenas redimensionadas e convertidas para WebP)
assets/docs/               PDF original do DOU + página renderizada + recorte do trecho
```

## Privacidade e segurança
- Nenhum cookie, rastreador ou serviço pago. A calculadora roda só no navegador.
- Não coloque senhas, tokens ou dados confidenciais em `config.js`: o arquivo é público.

## Pendências / a confirmar
- URL definitiva do site (ver acima).
- Liberação para exibir os dados bancários publicamente.
- Logomarcas institucionais oficiais e respectivos manuais de aplicação.
- Logomarca em alta resolução (a recebida tem 320 px).
- Artes oficiais da campanha: a imagem de compartilhamento (`assets/img/artes/og-compartilhamento.jpg`) foi montada com a logo e uma foto real; troque pela arte oficial se preferir.
- Autorização de uso de imagem dos estudantes pelos responsáveis.
- Revisão anual dos textos fiscais (`tax.reviewedAt`, FAQ) e do código da ficha “Doações Efetuadas” no programa da Receita.
