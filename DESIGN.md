# Design

## Direção Atual

Este site parte diretamente do repositório `LosChupeteiros/catalogo_skidpower`.
A experiência principal é uma apresentação fixa, sem scroll de página, com:

- placa branca sobre fundo escuro;
- logo, navegação, idiomas e contatos no topo;
- conteúdo trocando à esquerda;
- vídeo de produto grande e estável à direita;
- navegação por clique, wheel e setas do teclado;
- selo ISO 9001 SVG persistente nas abas institucionais, sem moldura visual e no lugar do contador numérico;
- Inpro/Seal como aba da própria home.

As rotas técnicas expandem essa linguagem sem abandonar a placa fixa.

## Conceito

**Catálogo cinematográfico de engenharia.**

A interface deve parecer uma apresentação técnica de alto padrão: limpa,
precisa, com pouco texto, produto em destaque e caminho direto para produto,
solução, empresa, Inpro/Seal, orçamento e catálogos/datasheets.

## Contrato De Layout

- A home ocupa `100vh`.
- `body` usa `overflow: hidden`.
- Nenhuma seção da home deve empilhar e gerar scroll.
- Conteúdo muda in-place por estado.
- O vídeo à direita permanece estável enquanto o texto troca.
- O indicador inferior nunca pode ficar embaixo de botões ou texto.
- Em desktop, o vídeo aparece. Em telas menores, ele pode ser ocultado para manter a placa limpa.
- A aba `Catálogos` substitui `Produtos` nesta fase, porque a experiência atual é um hub de linhas e não uma página detalhada de uma única peça.
- A home coloca `Solicitar orçamento` e `Catálogos / Datasheets` antes dos cards visuais de famílias.
- A aba Empresa não usa mapa embutido; usa endereços fortes, botões individuais para Maps e régua/carrossel de clientes.
- A aba Soluções usa o feed Elfsight do LinkedIn como bloco técnico compacto.
- `/fittings`, `/fittings/s68` e `/quote` também ocupam o viewport inteiro e não geram scroll no `body`.
- Tabelas, seletores, listas e formulários podem rolar apenas dentro de suas áreas delimitadas.
- Wheel, swipe e setas mudam famílias ou painéis; interações iniciadas em controles e áreas roláveis ficam isoladas.
- No mobile, o catálogo pagina os itens em grupos de quatro e a cotação alterna entre Lista e Mensagem.

## Ficha De Produto S68

Direção escolhida: **produto aberto no plano técnico**.

- A identificação e a cotação ocupam o eixo esquerdo; a peça em grande escala domina todo o plano direito.
- Retorno ao catálogo, marcador dourado da família e tabs dividem a mesma faixa técnica superior; a identificação grande da peça vem imediatamente abaixo.
- A identidade da peça usa apenas código e nome técnico, sem silhueta decorativa sobre o nome.
- O splitter é parte do fundo branco da página: sem card, borda ou moldura, deixando visíveis apenas a linha datum dourada e o controle.
- Na Visão Geral, código e nome ficam confinados à largura do configurador; o splitter começa logo abaixo das abas, ocupa também a altura da identificação e usa escala com margem de segurança para não cortar cotas.
- As imagens `s68-white.png` e `s68-draw.png` usam proporção 1:1 e o mesmo registro geométrico.
- Tabs compactas para Visão geral, Dimensões, Dupla anilha e Pressão ficam alinhadas à direita do contexto da família.
- Tabs ocupam quatro colunas estáveis, não exibem scrollbar e usam o indicador ativo na borda inferior.
- A aba Dupla anilha usa as anilhas frontal e traseira como amostras técnicas à esquerda, benefícios no centro e vídeo real em destaque à direita.
- Dimensões e Pressão começam em superfícies técnicas delimitadas, criando separação clara em relação à identidade da peça; tabelas de pressão mantêm cabeçalhos alinhados e uma nota de aplicação sobre o menor componente classificado.
- Peças relacionadas formam uma única régua horizontal de retângulos mais altos na base; o acesso a todas as conexões é mais largo.
- Na Visão geral, sistema e padrão de rosca ficam empilhados em um card técnico de cotação, usando seleção linear em vez de controles encapsulados.
- O padrão S68 se estende às demais peças: OD-OD usa um controle de medida legível; reduções usam seletores independentes para Tubo OD e Lado da redução; tubo-rosca usa controles separados para Tubo OD, Rosca e NPT/BSP; conexões soldáveis usam seletores independentes para Tubo OD e Ponta de solda. Seletores pareados exibem todas as medidas documentadas e mantêm apenas combinações existentes na tabela.
- O F300 mantém essa gramática com seletores independentes para Tubo OD, Flange NPS e Classe; sua fonte ANSI é somente em polegadas, o splitter usa a vista flangeada real e o corte técnico alinhado, e Dimensões inclui uma faixa técnica extraída da mensagem inferior do Excel.
- Sufixos de SKU identificam pedidos, não dimensões. A interface usa as colunas técnicas da fonte para apresentar `1/8`, `1 1/4`, `1 1/2`, milímetros e demais medidas.
- A aba Dimensões nunca mistura a subcoluna em mm dentro da visualização em polegada, nem a subcoluna em polegada dentro da visualização métrica.
- Toda linha da aba Dimensões termina em uma ação `+` fixa à direita, adicionando uma unidade diretamente à Lista de cotação e confirmando a inclusão no próprio botão.
- Toda ficha de dupla anilha mantém Polegada como padrão e oferece o mesmo seletor Polegada/Milímetro na Visão Geral e em Dimensões; o F300 exibe `ANSI · Polegada` como sistema fixo porque sua planilha canônica não publica uma tabela métrica.
- A aba Dupla anilha é o mesmo componente em todas as fichas de produto.
- Desenhos técnicos permanecem claros, sem efeitos decorativos ou estilização que altere cotas.
- Movimento explica troca, montagem ou comparação; nunca é usado apenas para ornamentar.

## Catálogo Impresso

- Formato A4 vertical, 34 páginas fixas e sem conteúdo fora da área de impressão.
- Capa editorial escura com S68 dominante e quatro geometrias complementares em cards técnicos quadrados.
- Sumário visual usa miniatura real, código, nome, família e número da página.
- Páginas institucionais alternam superfícies brancas, carvão e dourado com a mesma identidade do site.
- Cada produto ocupa uma ficha completa com fotografia e desenho lado a lado, seguidos por tabelas dimensionais.
- Tabelas densas reduzem escala de forma controlada, mas preservam unidades, códigos e valores como texto selecionável.
- PT, EN e ES compartilham a mesma paginação para facilitar referência entre engenharia, comercial e clientes.
- O HTML de pré-visualização pode rolar entre folhas; essa rota é uma exceção deliberada ao contrato sem scroll das experiências interativas.

## Prioridade Visual

1. Logo e navegação precisam estar alinhadas.
2. Título, subtítulo e CTAs de cada slide devem nascer no mesmo eixo.
3. O produto/vídeo é o protagonista visual.
4. Dourado é acento, não tema inteiro.
5. Texto deve estar em PT/EN/ES com acentos corretos.

## Não Fazer

- Não construir uma homepage longa.
- Não criar blocos corporativos genéricos.
- Não usar textos com cara de IA, superlativos vazios ou promessas sem prova.
- Não remover PT/EN/ES, LinkedIn, YouTube ou WhatsApp.
- Não trocar o vídeo por bloco cinza.
- Não esconder o produto principal: conexões dupla anilha.
- Não tratar S68 como nome da linha inteira de dupla anilha.
- Não criar rota separada para Inpro/Seal nesta fase.
- Não usar contador de páginas `01 / 05`.
- Não usar linguagem de carrinho, preço ou checkout no fluxo de cotação.
- Não converter cotas ou pressões automaticamente.
- Não transformar o catálogo em uma grade genérica de cards decorativos.
- Cards de produto são quadrados, com imagem dominante e código dourado integrado ao nome.
- O título `S68` usa preto forte; dourado permanece nos códigos e estados de seleção.
- O selo ISO não ocupa `/fittings`, `/fittings/s68` ou `/quote`; nessas rotas, a altura inferior pertence ao conteúdo técnico.
