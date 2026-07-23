# Product

## Objetivo Atual

Construir a plataforma institucional e técnica da Skid Power sobre a lógica
onepage da ball valve, com catálogo navegável e solicitação de orçamento sem
aparência de e-commerce.

A plataforma organiza as linhas:

- conexões dupla anilha;
- válvulas;
- tubings e acessórios;
- instrumentação, skids e montagens;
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

1. `Início` - promessa de marca, atalhos visuais para as principais famílias e CTAs para orçamento ou catálogos/datasheets.
2. `Catálogos` - hub compacto das linhas de produto, com dupla anilha em primeiro plano e demais famílias organizadas para especificação.
3. `Empresa` - endereços em linhas fortes, botões individuais para Google Maps e régua de clientes com Petrobras, UFRJ, Siemens, Suzano, Nitrotec e `+73 outros clientes`.
4. `Soluções` - frentes de atuação compactas, engenharia aplicada e feed Elfsight com o último post público da Skid Power no LinkedIn.
5. `Inpro/Seal` - conteúdo rico de selagem e confiabilidade dentro da própria experiência principal, sem rota separada.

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
- `/api/quotes`: validação canônica e envio via Resend.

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
para preservar cotas de peças maiores. Em Dimensões, toda linha tem uma ação `+`
que adiciona uma unidade daquela variante diretamente à Lista de cotação,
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
- Linhas iguais agregam por variante, padrão NPT/BSP quando aplicável e material.
- Quantidade válida: 1 a 9.999; limite de 50 linhas.
- A interface usa documento/lista de cotação, nunca carrinho.
- O corpo da mensagem é composto por campos estruturados, sem textarea livre.
- O cabeçalho aceita um `Cc` opcional no mesmo domínio do solicitante.
- O servidor resolve a variante novamente e ignora dimensões do cliente.
- Sem credenciais ou em falha, o rascunho é preservado e há fallback `mailto:`.
- Um envio bem-sucedido não apaga a lista sem confirmação.

## Integrações Planejadas

- Google Maps fica como ação direta em cada endereço; não há mapa embutido nesta fase.
- LinkedIn usa o widget Elfsight `elfsight-app-4256be33-2d83-4918-b5c6-58d0b1566736`, carregado apenas na aba `Soluções`.
- As logos de clientes ficam em `public/marcas` e devem aparecer como régua/carrossel em uma única linha, sem borda nos logos.
- O selo ISO 9001 usa `public/assets/iso9001.svg`, sem moldura ou card adicional, fixo no lugar do antigo contador `01 / 05` apenas na home institucional.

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
