# Skid Power Website

Site institucional e catálogo técnico da Skid Power, fabricante brasileira de conexões dupla anilha, válvulas, tubings, painéis de instrumentação e soluções de selagem em parceria com a Inpro/Seal.

## Identidade e direção visual

O site combina a precisão de uma bancada de engenharia com a presença de um catálogo industrial premium. A conexão dupla anilha é o produto protagonista, enquanto conexões roscadas, válvulas, tubings, flanges, painéis, serviços SKID, manifolds e selagem completam o ecossistema da marca.

A experiência visual segue estes princípios:

- superfícies brancas e grafite, com dourado metálico usado como assinatura;
- fotografia de produto em estúdio, desenhos técnicos e diagramas como conteúdo principal;
- tipografia limpa e forte, com códigos, medidas e SKUs tratados como dados técnicos;
- páginas fixas, inspiradas no one-page da linha Ball Valve, com navegação por painéis, wheel, teclado e swipe;
- motion com função industrial: montagem, comparação entre produto e desenho, fluxo e estados de configuração;
- linguagem direta, precisa e baseada em aplicação, documentação e excelência de fabricação;
- cotação como fluxo técnico de RFQ, sem preços, checkout ou aparência de e-commerce.

O posicionamento da marca é **Brazilian Engineering for Global Industry Since 2009**: engenharia brasileira próxima, documentação clara e soluções para aplicações industriais exigentes.

## O que existe no projeto

### Site institucional

- Home com apresentação da empresa, soluções, produtos, idiomas PT/EN/ES, redes sociais e CTA de orçamento.
- Início com prova social; Empresa com fachada e endereços; Soluções, Inpro/Seal e catálogo técnico em painéis próprios.
- Integração visual com o feed público do LinkedIn e ativos de marca da Skid Power.

### Catálogo de conexões

- `/fittings`: famílias de conexões dupla anilha organizadas por geometria.
- `/fittings/[slug]`: páginas de produto com splitter entre fotografia e desenho técnico, dimensões, pressão, configuração e peças relacionadas.
- `/fittings/s68`: página de referência do Conector Macho S68.
- `/pipe-fittings`: sete famílias e 19 códigos de conexões roscadas.
- `/pipe-fittings/[slug]`: fichas Pipe Fittings com NPT/BSPT, cotas em polegada
  ou milímetro, classes de pressão, splitter e configuração técnica.
- `/valves`: quatro famílias de válvulas e doze modelos configuráveis.
- `/valves/[slug]`: fichas com splitter, dimensões, construção, pressão publicada
  no configurador e inclusão direta na lista de cotação.
- Lista de cotação persistente com variantes, material, unidade de medida e padrão de rosca.
- `/quote`: compositor de RFQ com aparência de e-mail e envio para vendas.
- `/panels`: apresentação de painéis montados, construtor de briefing técnico e
  biblioteca própria com 26 planos de selagem.
- `/skid-services`: coengenharia, briefing técnico enviável e catálogo de
  serviços já documentados.
- `/skid-services/tube-cutting`: ficha do serviço de Corte de tubo, com dados
  publicados e inclusão direta na Lista de cotação.
- `/tubings`: configuração técnica e cotação do TU1 ASTM A269 em barras de 6 m,
  com acesso ao catálogo oficial em PDF.
- `/flanges`: hub de flanges com acesso ao F300.
- `/flanges/f300`: ficha técnica do flange F300.
- `/manifolds`: catálogo de manifolds de 2, 3 e 5 vias.
- `/manifolds/[slug]`: fichas sem splitter, com configuração para cotação,
  desenho dimensional, construção, pressão e produtos relacionados.

### Catálogos para impressão

O catálogo completo de conexões dupla anilha é gerado em A4 nos três idiomas:

- `output/pdf/Skid Power Dupla Anilha.pdf`
- `output/pdf/Skid Power Double Ferrule.pdf`
- `output/pdf/Skid Power Doble Ferula.pdf`

O catálogo contém capa, página dedicada à ISO 9001:2015, sumário visual, fundamentos da dupla anilha, montagem, materiais, tabelas de pressão, desenhos técnicos, dimensões de todos os itens e contracapa institucional.

## Stack

- Next.js 15 com App Router
- React 19 e TypeScript
- Framer Motion para transições e interação
- Lucide React para ícones de interface
- CSS Modules e tokens de design próprios
- Resend + Zod na API de solicitações de orçamento
- Playwright para QA visual e funcional
- Chromium, Poppler/PDFium e scripts Node/Python para geração e verificação dos catálogos

## Estrutura rápida

```text
app/                    Rotas Next.js, layout e API de orçamento
components/             Interface, shell, catálogo e componentes técnicos
lib/                    Dados de produtos, traduções, variantes e estado de cotação
public/assets/          Logos, fotografias, desenhos, vídeos e PDFs publicados
scripts/                Geração, renderização e verificação dos catálogos
tests/                  Testes Playwright
DESIGN.md               Direção visual e decisões de experiência
DESIGN_SYSTEM.md        Tokens e padrões de interface
PRODUCT.md              Escopo de produto e arquitetura funcional
```

## Variáveis de ambiente

Para habilitar o envio real de solicitações pelo Resend, configure:

```env
RESEND_API_KEY=
QUOTE_FROM_EMAIL=
QUOTE_TO_EMAIL=vendas@skidpower.com
```

Sem essas variáveis, os fluxos de cotação e briefing preservam o rascunho e
oferecem fallback por `mailto:`. Nenhum dado pessoal do solicitante é persistido
no servidor.

## Comandos úteis

```bash
npm install
npm run build
npm run catalog:pdf
```

## Rodar no PC local

1. Instale Node.js 20 ou superior.
2. Clone o repositório e entre na pasta do projeto:

```bash
git clone https://github.com/SkidPower/skidpower_website.git
cd skidpower_website
```

3. Instale as dependências:

```bash
npm install
```

4. Inicie o servidor de desenvolvimento:

```bash
npm run dev
```

5. Abra [http://localhost:3000](http://localhost:3000) no navegador.

Para acessar o catálogo técnico diretamente, use [http://localhost:3000/catalog/fittings?lang=pt](http://localhost:3000/catalog/fittings?lang=pt). Os idiomas disponíveis são `pt`, `en` e `es`.
