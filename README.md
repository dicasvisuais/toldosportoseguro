# Toldos Porto Seguro

Versão estática preparada a partir do site original em 25/10/2026.

- Página inicial: `index.html`.
- Telhas termoacústicas: `telhas-termoacustica/index.html`.
- Imagens, fontes, estilos, scripts e oito vídeos MP4 próprios: `assets/`.
- YouTube, Facebook e Google Maps continuam como embeds online.

## Hospedagem

Repositório: `dicasvisuais/toldosportoseguro`.
Domínio: https://toldosportoseguro.com.br/ .

A Vercel usa a integração do GitHub, com produção na branch `main`.
O arquivo `vercel.json` prepara `public/` com somente os dois HTMLs e `assets/`.
Não há dependências para instalar, banco ou execução de WordPress/PHP.

Para conferir localmente, sirva a raiz por HTTP, por exemplo com `python3 -m http.server`.
As duas rotas são `/` e `/telhas-termoacustica/`.

## Preservação

O visual e os contatos da fonte foram mantidos. Dependências dinâmicas do Elementor foram incluídas.
A incompatibilidade de um componente Pro não utilizado foi contornada carregando apenas o carrossel usado.
Sete MP4 cadastrados como imagens na fonte agora usam players locais com controles e capas.
O vídeo principal da página de telhas também está local. A galeria do YouTube usa iframes diretos.

Capturas brutas, backups, resultados de verificação e recibos ficam fora da saída de hospedagem.
O preparo estático, os originais e as adaptações possuem inventários e hashes no acervo privado do responsável.
