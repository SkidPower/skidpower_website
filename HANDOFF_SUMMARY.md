# Skid Power Website · Handoff

## Objetivo

Site institucional e catálogo técnico da Skid Power, fabricante brasileira de conexões dupla anilha, conexões roscadas, válvulas, tubings, flanges, instrumentação, skids e soluções de selagem Inpro/Seal.

O site precisa transmitir excelência, qualidade, fabricação, documentação técnica e suporte próximo. Não posicionar como alternativa barata à Swagelok.

## Stack

- Next.js 15 com App Router
- TypeScript
- Tailwind CSS v4 e CSS global em `app/globals.css`
- Framer Motion para transições
- Lucide React para ícones
- Resend preparado para solicitações de orçamento
- Zod na API de orçamento

## Direção Visual

- Inspiração estrutural principal: `LosChupeteiros/catalogo_skidpower`, especialmente o onepage da Ball Valve.
- Experiência fixa, sem scroll do `body`; troca de painéis por navegação, wheel, teclado e swipe.
- Placa premium clara ou carbono, navegação transparente e vídeo industrial persistente à direita.
- Branco, preto/grafite, aço e dourado Skid Power.
- O dourado é acento de precisão, não preenchimento geral.
- Degradê metálico fica somente em palavras grandes de destaque, como `excelência.`. Não usar degradê em textos institucionais pequenos ou no contador de clientes.
- PT, EN e ES devem permanecer sempre disponíveis.
- Manter YouTube, LinkedIn, WhatsApp, ISO 9001 e tema claro/escuro.

## Home

Arquivo principal: `app/page.tsx`.

Slides atuais:

1. Início: `Engenharia que entrega excelência.`
2. Produtos: dropdown no nav e painel com famílias de produtos.
3. Empresa: fachada, endereços e links para Google Maps.
4. Soluções: capacidades e aba interna de Atualizações com feed Elfsight.
5. Inpro/Seal: conteúdo dentro da própria home, sem rota separada e sem link externo obrigatório.

O vídeo institucional é controlado por `components/VideoStage.tsx`:

- claro: `/assets/background.mp4`
- escuro: `/assets/background_black.mp4`
- sem controles ou overlay
- loop contínuo
- velocidade desejada: `0.8x` nos dois temas
- troca de tema por crossfade, mantendo o master anterior até o próximo estar pronto
- usar `object-fit: contain`; não trocar para `cover`, pois corta tubos e conexões

O ISO 9001 usa `/assets/iso9001.png` somente na home institucional, sem card ou moldura, no canto inferior direito alinhado visualmente aos indicadores de páginas.

## Rotas

- `/`: home onepage institucional
- `/fittings`: catálogo das conexões dupla anilha
- `/fittings/[slug]`: ficha técnica individual das conexões S
- `/fittings/s68`: ficha especial da União Macho S68
- `/pipe-fittings`: catálogo das conexões roscadas
- `/pipe-fittings/[slug]`: ficha individual das conexões K
- `/quote`: lista de cotação e compositor em formato de e-mail, com envio direto
  via Resend, confirmação na interface e fallbacks por `mailto:`, cópia e PDF
- `/catalog/fittings?lang=pt|en|es`: preview do catálogo A4 para impressão/PDF

## Catálogo Dupla Anilha

Famílias: Retas, Cotovelos, Tees, Cruzetas, Adaptadores e Componentes.

Regras:

- S68 é uma peça, não uma linha.
- S71F e S71M foram removidos.
- Cards do hub usam imagens `_black` e são quadrados.
- Fichas usam imagem de produto, desenho técnico e splitter sem moldura pesada.
- Polegada é o padrão inicial; Milímetro é uma opção separada.
- Tabelas mostram somente a unidade ativa, sem misturar colunas in/mm.
- Cada linha de Dimensões tem controle `− quantidade +` ligado diretamente à Lista de cotação.
- A saída PDF da cotação é A4, multipágina e traz logo, referência, dados do
  solicitante, miniaturas, nomes técnicos, configurações, contexto e observações.
- Seletores devem respeitar a geometria real: OD-OD, OD/rosca, solda, redução, flange etc.
- Materiais da dupla anilha: Inox 316L padrão, Cobre e UNS S32750 Super Duplex.
- Não inventar normas, rastreabilidade, padrão sanitário ou conformidades sem fonte validada.

## S68

Página de referência visual e funcional.

- Título: `S68 União Macho`
- Configuração à esquerda
- Splitter grande produto/desenho à direita
- Produtos relacionados em régua horizontal inferior
- Aba Visão geral, Dimensões, Dupla anilha e Pressão
- Sistema inicial: Polegada
- Código exemplo: `S68 1/8 OD X 1/8 NPT`
- Dupla anilha usa `anilha_frente.png`, `anilha_back.png` e vídeo sem controles
- Pressão deve informar que o limite do conjunto depende do componente de menor capacidade, especialmente tubings ASTM A269/A213 quando aplicável

## Pipe Fittings

- Códigos usam K, não S.
- Famílias e produtos vêm de `assets/pipe_fittings` e `lib/pipe-fittings-catalog.ts`.
- Polegada é padrão.
- Em Milímetro, apenas cotas físicas mudam; tamanho nominal NPT/BSPT continua em polegada.
- PDFs individuais são a fonte das dimensões quando disponíveis.

## Cotação

É RFQ, não e-commerce.

- Usar `Lista de cotação`, nunca carrinho/preço/checkout.
- Itens persistem em `localStorage`.
- Rascunho pessoal em `sessionStorage`.
- Compositor visual inspirado em e-mail.
- Campos estruturados, sem textarea livre.
- Destino padrão: `vendas@skidpower.com`.
- Remetente transacional: `orders@skidpower.com`.
- Um único e-mail inclui Vendas, solicitante e Cc opcional na mesma conversa.
- Fallback `mailto:` quando não houver Resend configurado ou o envio falhar.
- Não enviar e-mails reais durante QA.

## Assets importantes

- `assets/background.mp4`
- `assets/background_black.mp4`
- `assets/logo_branco.png`
- `assets/iso9001.png`
- `assets/fachada_skid.png`
- `assets/fittings/`
- `assets/pipe_fittings/`
- `public/assets/` contém as versões servidas pelo site
- `public/marcas/` contém logos de clientes

Ao trocar um asset servido, sincronizar também a cópia em `public/assets`.

## Arquivos principais

- `app/page.tsx`: shell da home, indicadores e ISO
- `components/Slides.tsx`: conteúdo dos slides e CTAs
- `components/VideoStage.tsx`: masters de vídeo, loop e crossfade
- `components/Header.tsx`: nav institucional, temas e dropdown Produtos
- `app/globals.css`: tokens, layout fixo, tema e responsividade
- `lib/i18n.ts`: traduções PT/EN/ES
- `lib/fittings-catalog.ts`: catálogo dupla anilha
- `lib/pipe-fittings-catalog.ts`: catálogo roscadas
- `components/catalog/FittingsPrintCatalog.tsx`: catálogo A4

## Comandos

```powershell
cd C:\Users\isac\Documents\skidpower_site
npm install
npm run dev
```

Abrir: <http://localhost:3000>

Verificações:

```powershell
npx tsc --noEmit
npm run build
git diff --check
```

## Guardrails

- Não criar scroll na home nem nas fichas técnicas.
- Não remover PT/EN/ES ou os links sociais.
- Não criar uma rota separada para Inpro/Seal.
- Não usar texto genérico com aparência de IA.
- Não transformar RFQ em loja virtual.
- Não alterar cotas sem consultar PDF/XLSX de origem.
- Preservar acentos e cedilhas em português.
- Validar desktop e mobile antes de finalizar.
