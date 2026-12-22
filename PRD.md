# PRD — Site da Bios Manta de LEDs

**Versão:** 0.1 (rascunho) · **Data:** 15/12/2026
**Domínio:** biosmantadeleds.com.br (a registrar)
**Responsável pelo produto:** Dr. Luís Augusto Conrado · **Projeto:** Bios Therapy

> Este documento reúne o que já está decidido, o que é suposição e o que ainda falta definir. Tudo o que depende de dados do produto final está marcado como **[A DEFINIR]**. Nenhum número técnico do aparelho do Dr. Conrado foi inventado: os valores de referência abaixo vêm de um aparelho similar (manual em `BiosMantadeLeds/`).

---

## 1. Resumo

Criar o site de vendas da **Bios Manta de LEDs**, a manta de luz vermelha e infravermelha de corpo inteiro do Dr. Conrado, uma versão com **potência mais eficaz**, ajustada a partir da experiência de anos dele com o Bios Therapy.

O site deve seguir a identidade do site atual (https://www.drluisaugustoc.com.br/, a página do Bios Therapy XII), mas ser **mais envolvente e mais moderno**: mais movimento, mais demonstração visual do produto e uma jornada mais curta até o contato ou a compra.

## 2. Decisões já tomadas

| Item | Decisão |
|---|---|
| Nome do produto | **Bios Manta de LEDs** (alternativa descartada: Bios Bag) |
| Domínio | **biosmantadeleds.com.br** |
| Pasta do projeto | `BiosMantadeLeds/` |
| Identidade visual | Mesma família do Bios Therapy (cores e fontes abaixo) |

**Pendências de nome:** busca de anterioridade no INPI para "Bios Manta de LEDs" (classes de aparelhos terapêuticos) e conferência da regularização na ANVISA. Reservar também `biosmanta.com.br` e `biosmantaled.com.br` (estavam livres em 15/12/2026).

## 3. Contexto e produto

**O que é.** Manta de LEDs de corpo inteiro, usada deitado, que emite luz vermelha e infravermelho próximo.

**Referência (aparelho similar, não é o da Bios):**
- 1.620 LEDs, comprimentos de onda de 660 nm (vermelho) e 850 nm (infravermelho)
- 180 × 80 cm, 5,5 kg, 165 W
- Pulso de 10 Hz e 40 Hz, 5 níveis de potência, timer de até 90 min
- Duas peças: corpo e cabeça/pescoço

**O que muda no produto do Dr. Conrado:** potência mais eficaz, com base na experiência dele com o Bios Therapy. **[A DEFINIR]**: números reais (potência, irradiância, número de LEDs, comprimentos de onda, modos, tamanho, peso, voltagem, tempo de sessão).

**Mercado.** Não encontrei concorrente brasileiro com esse nome nem marca nacional de manta de corpo inteiro na pesquisa inicial. No exterior o formato existe (Megelin, iReliev FullGlow, Bon Charge, MitoPOD, entre outros). "Manta de LED" já é o termo usado em português, com origem em pesquisa da UFSCar e material da USP.

## 4. Objetivos

1. Apresentar a Bios Manta de LEDs de forma clara, com credibilidade científica e do Dr. Conrado.
2. Gerar contatos qualificados (WhatsApp) e vendas (checkout) **[A DEFINIR: qual é a meta principal]**.
3. Servir de destino para os anúncios no Meta Ads.
4. Posicionar o produto como evolução do Bios Therapy.

**Métricas de sucesso [A DEFINIR metas numéricas]:** taxa de clique em WhatsApp/compra, taxa de conversão da página, custo por contato, tempo na página, rolagem até a seção de compra.

## 5. Público

- **Profissionais da saúde e estética** (fisioterapeutas, dentistas, esteticistas, médicos): querem oferecer uma sessão de corpo inteiro no consultório.
- **Pessoas com dor crônica, recuperação ou bem-estar**: uso em casa.
- **Compradores atuais e leads do Bios Therapy**: público quente, para venda cruzada.

Persona detalhada e objeções de compra **[A DEFINIR]**.

## 6. Escopo

**Dentro do escopo (versão 1):**
- Uma página de vendas (`index.html`)
- Opcional: página de captura para grupo de WhatsApp, como a `lp_whatsapp.html` atual
- Rastreamento (Meta Pixel, GTM, TikTok) **[A DEFINIR quais contas/IDs]**
- Hospedagem na Vercel, código em repositório do GitHub, DNS no Registro.br

**Fora do escopo (por enquanto):** loja virtual com carrinho próprio, área do cliente, blog, versão em outro idioma.

## 7. Estrutura da página (proposta)

| # | Seção | Objetivo |
|---|---|---|
| 1 | **Hero** com título, vídeo (VSL) ou demonstração animada e botão principal | Explicar em segundos o que é e para quem |
| 2 | **O que é a Bios Manta de LEDs** | Apresentar o produto e o formato de uso |
| 3 | **Como funciona** (luz vermelha + infravermelho, pulso) **[detalhes A DEFINIR]** | Educar sem prometer cura |
| 4 | **Cobertura do corpo** (ilustração interativa: regiões do corpo) | Mostrar o diferencial de corpo inteiro |
| 5 | **Benefícios** | Ícones e frases curtas, no mesmo estilo do Bios Therapy |
| 6 | **Para profissionais** e **Para o público em geral** | Duas rotas de compra |
| 7 | **Bios Manta de LEDs × Bios Therapy XII** (comparativo) | Posicionar o novo produto **[A DEFINIR]** |
| 8 | **Especificações técnicas** (tabela) | Dar confiança aos compradores técnicos |
| 9 | **Como usar** (modos, intensidade, tempo) | Reduzir objeções |
| 10 | **Artigos científicos** | Credibilidade (abas, como no site atual) |
| 11 | **Depoimentos** | Prova social: vídeos e prints **[A DEFINIR: coletar]** |
| 12 | **Dr. Conrado e patente** | Autoridade |
| 13 | **Compra** (preço, parcelas, botão, selos) | Conversão **[A DEFINIR preço]** |
| 14 | **Garantia e segurança** | Remover medo de compra **[A DEFINIR política]** |
| 15 | **Perguntas frequentes** | Resolver dúvidas |
| 16 | **Contato** (WhatsApp) | Última chance de conversão |

## 8. Direção de design ("mais legal")

**Manter da identidade atual:** fundo teal escuro `#00292b`, verde `#26c484`, verde-neon `#1fff8c` (destaques e botões), fontes League Spartan (títulos) e Roboto (texto).

**Já aprovado nas páginas atuais e a repetir:** botões que pulsam, linha verde fina entre as seções, cards com borda verde, formulário com cantos de 15px, faixa verde grossa na base dos cards de preço, acordeão de FAQ em verde.

**Ideias novas para o produto (a validar com o Dr. Conrado):**
- Hero com a manta "acendendo" aos poucos (LEDs animados em vermelho sobre o fundo escuro).
- Ilustração do corpo deitado, em que cada região acende ao passar o mouse e mostra a aplicação.
- Barra de compra fixa ao rolar a página, no celular.
- Comparativo visual do aparelho portátil (Bios Therapy XII) com a manta.
- Galeria de fotos reais de uso, com ampliação.
- Contador animado dos números do produto (LEDs, potência, horas de uso) **[após definir os números]**.
- Respeitar quem desativa animações no sistema.

## 9. Requisitos técnicos

- **Tecnologia:** HTML, CSS e JavaScript estáticos, sem etapa de build, como no site atual.
- **Hospedagem:** Vercel. O deploy automático vem de um repositório do GitHub. Recomendo **um projeto novo**, separado do Bios Therapy, para não misturar o site e o domínio atuais.
- **DNS:** Registro.br, apontando `biosmantadeleds.com.br` para a Vercel (o passo a passo já foi feito para o domínio do Bios Therapy).
- **Desempenho:** imagens otimizadas (nada de fotos de 8 MB), vídeos hospedados fora do repositório (YouTube/Vimeo ou serviço de vídeo), carregamento rápido no celular. *Lição aprendida:* três vídeos de 160 MB no repositório do Bios Therapy deixaram o repositório pesado.
- **SEO:** título e descrição próprios, dados estruturados de produto, texto usando "manta de LED" e "manta de LEDs".
- **Rastreamento:** PageView, Contact (clique em WhatsApp), InitiateCheckout (clique em comprar), Lead (formulário) **[A DEFINIR contas]**.
- **Acessibilidade:** contraste, texto alternativo nas imagens, navegação por teclado.
- **Celular em primeiro lugar:** boa parte do tráfego vem de anúncios no Instagram e no Facebook.

## 10. Conformidade e linguagem

- **ANVISA:** definir se o produto é regularizado como equipamento médico (e em qual classe) antes de anunciar com alegações de saúde. A agência publicou alerta sobre uso prolongado de máscaras de LED, principalmente durante o sono. **[A DEFINIR com assessoria regulatória]**.
- **Alegações:** não prometer cura nem substituir tratamento médico. Usar o mesmo aviso do manual de referência ("não se destina a diagnosticar, curar ou prevenir doenças") adaptado à Bios, e manter o texto de "isso não substitui tratamento médico" do FAQ atual.
- **Nome:** evitar termos ligados a dormir ("sleep", "dream") por causa do alerta citado.
- **INPI:** busca de anterioridade e depósito da marca. Há conflito possível com "Bio Bag" para o nome descartado; "Bios Manta de LEDs" tem menos risco, mas é um nome descritivo, então só "Bios" é protegido.

## 11. Conteúdo e materiais necessários

| Material | Situação |
|---|---|
| Fotos de uso (3 imagens do WhatsApp, 02/12/2026) | Recebidas, em `Imgs/` (qualidade de celular, precisam de tratamento) |
| Manual do aparelho similar (PDF) | Recebido, referência |
| Fotos profissionais do produto Bios | **Faltam** |
| Vídeo de apresentação / VSL | **Falta** |
| Especificações técnicas finais | **Faltam** |
| Preço, parcelamento, garantia e prazo | **Faltam** |
| Depoimentos | **Faltam** |
| Artigos científicos específicos de manta de LED / corpo inteiro | A levantar |
| Logo e arte da marca Bios Manta de LEDs | A criar |
| Link de checkout (Yampi ou outro) e número de WhatsApp | **A definir** |

## 12. Entregas propostas

1. **Fase 0 — Definições:** specs, preço, regulatório, INPI, registro do domínio.
2. **Fase 1 — Protótipo:** estrutura e visual da página com conteúdo provisório, para o Dr. Conrado aprovar.
3. **Fase 2 — Conteúdo real:** fotos, vídeo, textos finais e números.
4. **Fase 3 — Publicação:** repositório, Vercel, DNS, rastreamento e testes (celular, velocidade, eventos).
5. **Fase 4 — Anúncios e ajustes:** acompanhamento de métricas e melhorias.

## 13. Riscos e perguntas em aberto

1. Quais são as especificações reais e a "potência mais eficaz"? Sem isso, a seção de especificações e o comparativo ficam genéricos.
2. O produto tem ou terá regularização na ANVISA? Isso limita o que a página pode afirmar.
3. A venda é direta no site (checkout) ou o objetivo é levar ao WhatsApp?
4. Qual preço e qual garantia?
5. Haverá página separada para profissionais e para o público geral, ou uma só?
6. O nome "Bios Manta de LEDs" passa na busca do INPI?
7. Quais contas de rastreamento (Pixel, GTM) usar?
8. Quem é o titular do domínio (CPF ou CNPJ)?
9. Há sugestões adicionais do Dr. Conrado, além do nome e do aumento de potência, que ainda não foram passadas?
