# Product

## Objetivo Atual

Construir a plataforma institucional e técnica da Skid Power sobre a lógica
onepage da ball valve, com catálogo navegável e solicitação de orçamento sem
aparência de e-commerce.

A plataforma organiza as linhas:

- conexões dupla anilha;
- conexões roscadas;
- válvulas;
- tubings;
- flanges;
- painéis de instrumentação;
- manifolds;
- serviços SKID;
- selagem e confiabilidade Inpro/Seal.

## Público

- Engenharia e projetos.
- Manutenção e confiabilidade.
- Compras técnicas.
- OEMs, integradores e gestores industriais.

O visitante precisa entender rapidamente o que a Skid Power fabrica, qual é a
família prioritária e como iniciar um contato técnico ou orçamento.

## Home

A home é fixa, sem scroll tradicional.

Slides atuais:

1. `Início` - tese editorial “Engenharia que entrega excelência.” em duas linhas semânticas, CTA de orçamento, acesso secundário a Produtos e uma régua de clientes com presença; não repete cards de famílias nem credenciais redundantes.
2. `Produtos` - abre um painel de catálogos técnicos com oito linhas: dupla anilha, conexões roscadas, válvulas, tubings, flanges, painéis, manifolds e serviços SKID.
3. `Empresa` - título em uma linha, fotografia arquitetônica ampliada com a marca da fachada preservada, endereços em linhas fortes e botões individuais para Google Maps.
4. `Soluções` - capacidades de engenharia, Painéis e SKIDs, projetos customizados e confiabilidade como vista principal; o feed Elfsight fica em uma vista interna de Atualizações.
5. `Inpro/Seal` - proteção permanente de rolamentos, vedação completa de eixos, aplicações e suporte local dentro da própria experiência principal, sem rota ou link externo.

O nav coloca `Produtos` imediatamente após `Início`. Hover abre o dropdown com
as mesmas famílias da tela e uma área transparente contínua mantém o painel
aberto durante o deslocamento do cursor; o clique principal fecha o dropdown e
troca para o painel `Catálogos técnicos`. Não existe uma rota institucional
`/products`.

`/panels` apresenta a frente de painéis de instrumentação em três estados:
visão geral, construtor de briefing e biblioteca de Planos API. A biblioteca
organiza os 26 planos de referência em categorias e usa resumos e fluxos
funcionais próprios. O briefing organiza aplicação, referência inicial de
plano, variáveis, montagem e material antes do contato com a engenharia.
Referências de plano nunca devem ser tratadas como conformidade automática.

`/skid-services` é uma frente independente para coengenharia e projetos
especiais. A proposta ampla e o briefing estruturado lideram a página; o cliente
informa contato, estágio, aplicação, desafio, entregáveis e prazo, e
`/api/project-inquiries` envia esse contexto como e-mail técnico sem armazenar
dados no servidor. Serviços já documentados ficam em um catálogo secundário.

`/skid-services/tube-cutting` é a ficha própria de `Corte de tubo`. Ela usa
somente os parâmetros publicados no catálogo do cortador, entra na Lista de
cotação como serviço e não herda material, rosca ou sistema de medida de
componentes. O banner e o ícone usam nomes versionados por hash para impedir que
CDNs e o otimizador de imagens mantenham masters antigos após um redeploy.

A visão geral de Painéis oferece três caminhos diretos e equivalentes:
`Construir meu painel`, `Ver Planos API` e `Falar com engenharia`.

## Linhas Técnicas Adicionais

- `/tubings` configura o tubing `TU1` a partir das tabelas publicadas de OD,
  espessura e pressão. Polegada é o estado inicial e cada combinação válida pode
  entrar na mesma Lista de cotação.
- TU1 é fornecido em barras completas de 6 m. A equivalência aparece no
  configurador, no código resolvido, na linha da Lista de cotação e no e-mail.
- TU1 é apresentado como tubing ASTM A269. O grau exato do aço e os certificados
  são confirmados na proposta; o site não transforma a norma em uma promessa de
  material não documentada.
- O catálogo oficial do TU1 fica disponível em
  `public/assets/catalogs/Skid-Power-Tubings-TU1-ASTM-A269.pdf` e abre a partir
  da própria bancada de Tubings.
- `/flanges` é o hub dedicado da linha e contém, nesta fase, o flange F300.
  `/flanges/f300` reutiliza a ficha técnica canônica e retorna ao catálogo de
  flanges.
- `/manifolds` organiza oito modelos em três famílias: 2, 3 e 5 vias.
- `/manifolds/[slug]` oferece Visão geral, Dimensões, Construção e Pressão,
  configuração de interfaces, material, gaxeta, ponta de haste e quantidade.
- Manifolds não usam splitter. A fotografia clara ocupa o palco da Visão geral;
  a fotografia preta pertence ao hub e aos relacionados; o desenho registrado
  aparece somente em Dimensões.
- Os PDFs de referência entregues em `assets/MANIFOLDS` são fonte interna. Eles,
  suas marcas e suas páginas não são publicados no site.
- Cada variante de manifold é resolvida novamente no servidor antes de entrar
  no e-mail de cotação. A pressão de 6000 psig é referência máxima publicada e
  permanece acompanhada da necessidade de validar material, gaxeta, temperatura,
  interfaces, fluido e o componente de menor classificação.

O filme persistente à direita alterna entre `public/assets/background.mp4` no
tema claro e `public/assets/background_black.mp4` no tema escuro. Ambos ocupam o
palco sem controles ou overlay, rodam em loop nativo contínuo e fixam
`playbackRate = 0.8` nos dois temas. A troca mantém o master anterior visível até o próximo
estar pronto, evitando um quadro vazio. O master 16:9 ocupa a placa inteira por
trás da navegação transparente e é revelado progressivamente a partir da metade
esquerda.

## Temas

- Claro e escuro são expressões completas da mesma identidade.
- A preferência acompanha o visitante em `localStorage` e respeita o tema do
  sistema na primeira visita.
- O tema escuro usa o master preto, `logo_branco.png`, superfícies carbono e o
  selo ISO convertido para branco.
- O dourado metálico é mais saturado nos dois temas e permanece restrito a
  ênfases, estados ativos e ações importantes.
- O seletor de tema aparece tanto no cabeçalho institucional quanto nas rotas
  técnicas.

## Conversão

CTAs principais:

- Solicitar orçamento.
- Catálogos / Datasheets.
- Ver catálogos.
- Falar com engenharia.
- LinkedIn, YouTube e WhatsApp.

## Catálogo De Conexões

Rotas atuais:

- `/fittings`: seis famílias e 25 códigos com material técnico entregue.
- `/fittings/[slug]`: ficha técnica interativa de cada código de dupla anilha.
- `/fittings/s68`: ficha S68 especializada, preservada como referência principal.
- `/quote`: lista persistente e compositor de solicitação em formato de e-mail.

As famílias são Retas, Cotovelos, Tees, Cruzetas, Adaptadores e Componentes. A S68
é uma peça da família Retas, nunca o nome da linha inteira. Os 25 códigos com
material técnico entregue possuem rota própria; S71F e S71M não aparecem no site.

Cada produto usa três papéis de mídia: `black.png` no catálogo e nos relacionados,
`product.png` no lado de produto do splitter e `drawing.png` no lado técnico e na
aba Dimensões. As tabelas vêm do PDF ou da planilha presente na pasta da peça e
mantêm os valores e unidades como publicados, sem conversão automática.

Os configuradores seguem a geometria real de seleção. Peças OD-OD iguais exibem
uma única medida; reduções separam Tubo OD e Lado da redução; peças roscadas separam
Tubo OD, Rosca e padrão NPT/BSP; peças soldáveis separam Tubo OD e Ponta de
solda em controles vinculados. Os dois seletores de uma peça com extremidades
diferentes expõem todas as medidas publicadas e sempre resolvem uma combinação
válida da tabela. O sufixo numérico do SKU nunca é tratado como
medida. Nas tabelas imperiais, cada célula mostra apenas a cota em polegada; nas
métricas, apenas a cota em milímetro, mesmo quando o PDF de origem publica as
duas unidades lado a lado.

As 24 fichas de conexões oferecem Polegada e Milímetro tanto na Visão Geral
quanto em Dimensões, com Polegada como estado inicial. A geração lê todas as
páginas de cada ficha técnica e falha se algum dos dois sistemas estiver ausente.
Quando uma ficha individual omite uma configuração publicada, o catálogo oficial
Skid Power é usado como fonte complementar, sem conversão automática de valores.

O F300 integra Componentes como adaptador para flange e é a exceção documentada:
sua fonte canônica é `Flanges_ANSI.xlsx`, publicada exclusivamente em polegadas.
O configurador separa `Tubo OD`, `Flange NPS`, `Classe` e `Material`, sempre
resolvendo uma das 11 combinações existentes na planilha. A tabela preserva o
código Skid Power e as cotas L, B, D/A e J com duas casas decimais. A mensagem
técnica inferior do Excel aparece em Dimensões como uma faixa de especificação,
com ASME B16.5, acabamento, material e certificados, sem inventar campos ausentes.

A página S68 tem quatro painéis internos: Visão geral, Dimensões, Dupla anilha e
Pressão. A visão geral usa uma composição aberta: cotação ampliada à esquerda,
splitter produto/corte técnico ocupando o plano direito e relacionados em uma
única régua horizontal na base. Polegada é o sistema inicial; milímetro e
polegada mantêm tabelas independentes e valores preservados como strings do PDF,
sem conversões automáticas.

Na Visão Geral, a identificação da peça ocupa somente a coluna do configurador;
o splitter sobe até a faixa imediatamente abaixo das abas e usa escala contida
para preservar cotas de peças maiores. Em Dimensões, toda linha tem um controle
`− quantidade +` que adiciona ou remove unidades daquela variante diretamente
na Lista de cotação,
preservando material e padrão de rosca ativos.

O configurador separa medida, padrão de rosca e material. Inox 316L é o material
inicial, com Cobre e UNS S32750 (Super Duplex) como opções, sem inventar sufixos
no código dimensional do catálogo.

Na coluna SKU das tabelas imperiais, códigos internos de tamanho, como `S62-2`,
são apresentados com a medida real da conexão, como `S62-1/8`. Peças com duas
extremidades preservam as duas medidas no identificador exibido. Os SKUs métricos
permanecem conforme publicados na fonte técnica.

No topo da ficha, retorno ao catálogo e identificação da família compartilham a
linha com as quatro tabs técnicas. O código e o nome da peça aparecem logo abaixo,
liberando altura para o splitter e mantendo a cotação mais larga e legível.

A aba Dupla anilha apresenta separadamente a anilha frontal e a traseira, explica
suas funções e vantagens documentadas e usa o master
`dupla_anilha_loop.mp4`, com avanço, pausa, retorno e nova pausa codificados em uma
única mídia. O vídeo não possui controles ou overlays e roda em loop nativo, sem
troca de elemento ou fonte. Dimensões e Pressão usam superfícies técnicas delimitadas para separar
os dados da identidade da peça. A aba Pressão identifica que os dados de tubing
se aplicam às combinações ASTM A269/A213 publicadas e que a capacidade do conjunto
é limitada pelo componente de menor classificação.

Essa apresentação completa da dupla anilha é compartilhada por todas as fichas,
sem versões simplificadas por código.

## Catálogo PDF De Dupla Anilha

O catálogo impresso vive em `/catalog/fittings?lang=pt|en|es` como uma composição
A4 de 34 páginas. Os arquivos finais são gerados em `output/pdf` e publicados em
`public/assets/catalogs`, com um PDF independente para PT, EN e ES.

A publicação contém capa com cinco geometrias reais, página institucional dedicada à
ISO 9001:2015, sumário visual com miniaturas e páginas, anatomia da dupla anilha,
montagem, seleção de tubing, tabelas de pressão,
uma ficha A4 para cada um dos 25 produtos e contracapa institucional. Cada ficha usa
fotografia, desenho técnico e as tabelas dimensionais estruturadas já validadas pelo
site; não converte cotas nem cria classificações ausentes.

O idioma atual do site define automaticamente qual PDF é aberto nos CTAs de catálogo.
`npm run catalog:pdf` gera os três arquivos em processos isolados para manter a
composição de impressão estável. `scripts/verify-fitting-catalogs.py` confirma 34
páginas A4, conteúdo localizado, renders selecionados e a cópia legada em português.

## Lista De Cotação

- Itens ficam em `localStorage`; dados pessoais ficam em `sessionStorage`.
- Linhas iguais agregam por variante, padrão NPT/BSP/BSPT quando aplicável e material.
- Quantidade válida: 1 a 9.999; limite de 50 linhas.
- A interface usa documento/lista de cotação, nunca carrinho.
- Cada linha mostra a imagem do produto, a configuração resolvida e a quantidade.
- O corpo da mensagem combina campos estruturados com uma área livre de observações.
- O cabeçalho diferencia visualmente o destino fixo `vendas@skidpower.com` do `Cc`
  editável, que aceita qualquer endereço de e-mail válido.
- `Enviar solicitação` usa a API do site para enviar um único e-mail HTML de marca
  a `vendas@skidpower.com`, com o solicitante e o `Cc` opcional na mesma mensagem
  e `Reply-To` configurado para o solicitante.
- A confirmação com check, referência da RFQ e destinatário da cópia só aparece
  depois que o provedor aceita o envio. A lista e o rascunho não são apagados.
- Em falha ou ausência de configuração, o usuário pode abrir a solicitação no
  próprio aplicativo de e-mail, copiar o conteúdo ou gerar um PDF
  A4 com logo Skid Power, referência da RFQ, dados do solicitante, miniaturas,
  nome técnico, código configurado, quantidade, contexto técnico e observações
  para enviar manualmente a `vendas@skidpower.com`.
- O retorno de `/quote` preserva a última rota visitada, incluindo a ficha técnica
  de origem; sem histórico, volta para Produtos.
- O controle `− quantidade +` das tabelas dimensionais exibe a quantidade já adicionada daquela
  variante, padrão de rosca e material.

## Catálogo De Conexões Roscadas

- `/pipe-fittings` organiza 19 códigos K em sete famílias: cotovelos, tees,
  cruzetas, luvas e adaptadores, niples, tampões e conexões para mangueira.
- `/pipe-fittings/[slug]` reutiliza a bancada técnica da dupla anilha sem
  confundir os dois sistemas de produto.
- Cada ficha possui Visão geral, Dimensões, Pressão e Especificação, comparador
  produto/desenho, configuração, adição direta à cotação e relacionados.
- O seletor abre em Polegada. A visualização Milímetro altera somente as cotas
  físicas; o tamanho nominal NPT/BSPT permanece em polegada.
- SKUs exibem o código K seguido das medidas nominais reais, como
  `K110-1/8 X 1/16 NPT`, nunca o sufixo numérico interno do catálogo-fonte.
- Fotografias pretas são exclusivas de cards e relacionados. Produto claro e
  desenho técnico registrado formam o splitter.
- Pressões são referências publicadas no catálogo atual, sempre acompanhadas
  da regra do componente de menor capacidade.
- Materiais da família roscada são Inox 316L, Latão e material especial sob
  consulta. As opções próprias de dupla anilha permanecem separadas.
- K119 e K123 usam como fonte dimensional canônica as páginas correspondentes
  do catálogo geral Skid Power, pois as fichas individuais entregues repetem
  tabelas de outros códigos.

## Catálogo De Válvulas

- `/valves` organiza quatro famílias comerciais: Retenção S400, Agulha S99,
  Esfera S6800 e Esfera S710.
- `/valves/[slug]` publica doze modelos físicos: S400, S400F, S400M, S99,
  S99F, S6800, S6800A, S6800F, S6803, S6803F, S710 e S710F.
- Cada ficha possui Visão geral, Dimensões, Construção e Pressão, além do
  splitter produto/desenho, configuração, ação direta por linha e válvulas
  relacionadas.
- Fotografias `black.png` pertencem ao hub e à régua relacionada. Imagens
  `product.png` e `drawing.png` formam o splitter e preservam o registro técnico
  fornecido para cada modelo.
- Polegada é o estado inicial. Modelos dupla anilha oferecem os sistemas
  publicados pela fonte; nesta versão, todos os modelos roscados de válvula usam
  NPT como padrão fixo e não exibem opções BSP/BSPT.
- As tabelas dimensionais preservam os valores dos catálogos e planilhas das
  pastas de cada família. Colunas exclusivamente métricas, como `D × E` da
  S6800, não são duplicadas artificialmente como polegada.
- Perfis de pressão são apresentados com a temperatura e o material de
  referência da fonte. A pressão publicada também aparece no configurador e muda
  com a variante quando a tabela é dependente do tamanho; o mesmo valor segue
  para a Lista de cotação.
- Válvulas entram na mesma Lista de cotação, com variante, material, padrão de
  rosca e quantidade resolvidos novamente no servidor.

## Integrações Planejadas

- Google Maps fica como ação direta em cada endereço; não há mapa embutido nesta fase.
- LinkedIn usa o widget Elfsight `elfsight-app-4256be33-2d83-4918-b5c6-58d0b1566736`, carregado apenas na vista `Atualizações` dentro de `Soluções`; ele nunca domina a vista inicial.
- As logos de clientes ficam em `public/marcas` e aparecem na Início sem cards: uma régua contínua no desktop e uma grade 3 × 2 no mobile. O `+421` permanece um dado tipográfico integrado.
- O selo ISO 9001 usa `public/assets/iso9001.png`, sem moldura ou card adicional, fixo no lugar do antigo contador `01 / 05` apenas na home institucional; no tema escuro ele é apresentado em branco.

## Posicionamento

A Skid Power deve se apresentar como fabricante brasileira de engenharia para
indústria global desde 2009, com foco em excelência, qualidade, fabricação,
documentação e suporte técnico próximo.

Ela não deve se posicionar como alternativa barata à Swagelok. O espaço mais forte é:

- proximidade brasileira;
- fabricação e suporte técnico;
- documentação;
- customização;
- produto principal claro;
- integração com soluções Inpro/Seal.

## Regras De Conteúdo

- Frases curtas.
- Acentos corretos.
- PT/EN/ES sempre no dicionário.
- Afirmações técnicas só quando puderem ser comprovadas.
- Nada de "qualidade superior" repetido sem evidência.
- Evitar posicionamento genérico de risco operacional; usar excelência, qualidade, vedação superior e resistência à vibração quando forem pertinentes.
- Dados técnicos da S68 vêm do PDF atual. Não publicar AISI 316L universal, padrão sanitário, rastreabilidade ou ISO 8434-1 sem validação formal.
- NPT/BSP aparece como padrão de rosca separado e não como sufixo inventado do código oficial.
