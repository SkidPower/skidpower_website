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
- PT, EN e ES são escolhidos automaticamente na primeira visita pelo idioma
  preferido do navegador, sem solicitar localização; uma escolha manual fica
  salva neste navegador e tem prioridade.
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
- Resend + Zod para briefing de projetos e envio direto de cotações comerciais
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

Para habilitar o envio direto de briefings e cotações pelo Resend:

1. Adicione e verifique o domínio `skidpower.com` no Resend.
2. Publique no provedor de DNS os registros fornecidos pelo painel do Resend.
3. Crie uma API key com permissão de envio.
4. Configure as variáveis abaixo no `.env.local` e nos ambientes do Vercel.
5. Faça um novo deploy depois de salvar as variáveis.

```env
RESEND_API_KEY=re_your_api_key
QUOTE_FROM_EMAIL="Skid Power Orders <orders@skidpower.com>"
QUOTE_TO_EMAIL=vendas@skidpower.com
NEXT_PUBLIC_SITE_URL=https://www.skidpower.com
```

O endereço `orders@skidpower.com` é o remetente transacional. A cotação é enviada
uma única vez para `vendas@skidpower.com`, com o solicitante e o `Cc` opcional na
mesma mensagem; `Reply-To` aponta para o solicitante. Assim, a resposta comercial
continua na mesma conversa.

O Resend consegue enviar por `orders@skidpower.com` depois que o domínio estiver
verificado; uma caixa postal real não é obrigatória para o disparo. Ainda assim,
vale criar a conta ou um alias para que a equipe possa monitorar esse endereço.

Sem `RESEND_API_KEY`, a interface preserva o rascunho e oferece fallback por
`mailto:`, cópia e PDF. Nenhum dado pessoal é armazenado no servidor. O envio
possui validação canônica dos itens, honeypot, limite de payload, rate limit e
idempotência contra cliques duplicados.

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
