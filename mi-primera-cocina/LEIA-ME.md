# Mi Primera Cocina — projeto HTML v0.9 editorial

Livro digital em espanhol latino-americano, com 100 receitas de uma porção, organizadas em sete capítulos, em 118 páginas lógicas. A capa original e o modelo de receita fornecidos na conversa foram incluídos. O layout foi inspirado na referência e usa texto HTML real, não uma imagem achatada.

## Abrir o livro
1. Extraia o ZIP mantendo a estrutura de pastas.
2. Abra `index.html` no Chrome, Chromium ou Firefox. Não há dependências externas, instalação npm nem servidor obrigatório. Alternativamente, na pasta do projeto, execute `python3 -m http.server 8000` e abra `http://localhost:8000/`.
3. Use Índice, Busca, setas ou links de navegação. Os ingredientes podem ser marcados durante a leitura. As marcações não são persistidas entre sessões.

## Arquivos
- `index.html`: livro completo compilado, com conteúdo estático selecionável.
- `css/estilos.css`: identidade visual, diagramação, responsividade e CSS de impressão A4.
- `js/lector.js`: navegação, busca e impressão.
- `data/recetas.json`: dados canônicos das 100 receitas.
- `data/recetas.js`: versão compilada para busca offline.
- `data/recetas.txt`: texto de origem editorial; para futuras alterações, edite o JSON canônico.
- `data/manifesto-fotos.csv`: inventário e direção fotográfica de cada prato.
- `data/manifesto-ingredientes.csv`: inventário de recursos individuais de ingredientes.
- `assets/capa.png`: capa fornecida.
- `assets/fotos/056.webp`: recorte da foto da massa cremosa a partir da referência fornecida.
- `assets/ingredientes/`: recortes de ingredientes da referência da receita 056.
- `referencias/modelo.webp`: imagem de referência visual original.
- `compilar.py`: recompilador do livro (Python 3, biblioteca padrão).

## Fotografias — pendência importante
Este é o projeto HTML e editorial completo em conteúdo, **não a versão visual final pronta para vender**. A receita 056 possui fotografia do prato e recortes dos ingredientes. As demais 99 receitas mostram uma área reservada explicitamente identificada como fotografia pendente; suas listas de ingredientes ainda não têm fotografias individuais. Não foram usadas fotos de outros pratos para representar receitas incorretamente.

Para completar, adicione uma fotografia licenciada ou original por receita, em formato WebP, nos caminhos listados em `data/manifesto-fotos.csv` (`assets/fotos/001.webp` a `100.webp`). Recomendação: imagem horizontal editorial com largura de 1200 px ou maior e composição adequada para recorte. Para cada ingrediente, adicione opcionalmente `assets/ingredientes/NNN-II.webp` (número da receita e posição do ingrediente, conforme manifesto). Execute `python3 compilar.py` para incorporar os novos arquivos e regenerar o HTML. Não use imagens sem autorização comercial.

## Exportar para PDF
Abra o livro e clique em Imprimir / PDF. Selecione A4, margens nenhuma, escala 100%, gráficos de fundo ativados e cabeçalhos/rodapés do navegador desativados. A versão CSS de impressão define uma página A4 por seção. A prévia foi conferida em Chromium com mídia de impressão simulada; um PDF final não faz parte deste ZIP. Revise novamente após inserir as imagens e confira o resultado no PDF antes de vender.

## Tipografia e revisão
O CSS prioriza Playfair Display, DM Sans e Lato quando instaladas localmente; usa fontes de sistema de fallback. Não há fontes anexadas. A versão foi conferida estruturalmente (100 receitas, sete capítulos, links internos, busca, checkboxes, CSS de impressão e viewport móvel); as receitas foram redigidas, mas não executadas em uma cozinha. Recomenda-se testar e revisar culinariamente, além de confirmar direitos comerciais da capa e referência antes da venda.
