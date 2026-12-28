# Vetic Centro Veterinário

Landing page responsiva da Vetic, em Sobral, Ceará. HTML e CSS estáticos, sem dependências ou variáveis de ambiente.

## Publicar na Vercel

1. Na Vercel, escolha **Add New → Project** e importe este repositório do GitHub.
2. Mantenha **Root Directory** na raiz do repositório.
3. Use **Framework Preset: Other**. O arquivo `vercel.json` configura a pasta de publicação como `dist`, sem instalação nem build.
4. Clique em **Deploy**.

## Arquivos

- `dist/index.html`: conteúdo, navegação e links de contato.
- `dist/style.css`: identidade visual e layout responsivo.
- `dist/assets/vetic-logo.png`: logo fornecida pela clínica.
- `vercel.json`: configuração de publicação.

## Visualização local

Abra `dist/index.html` no navegador. Não é necessário instalar pacotes.

## Contatos

- WhatsApp: https://wa.me/5588993033406
- Instagram: https://www.instagram.com/veticsobral/
- Endereço: R. Jorn. Deolindo Barreto, 458 – Centro, Sobral – CE, 62011-170.

O conteúdo e a marca pertencem aos respectivos titulares. Nenhuma licença de reutilização é concedida neste repositório.

## Informações da clínica

Horários fornecidos pelo proprietário: segunda a sexta, 08:00–18:00; sábado, 08:00–14:00; domingo fechado. Em feriados, orientar o visitante a confirmar o horário.

O carrossel apresenta uma seleção manual de avaliações públicas, com o nome dos autores e atribuição ao Google. A nota geral e o total de avaliações não são exibidos.

O destaque inicial usa a fotografia do médico veterinário e proprietário enviada pelo usuário, com remoção da arte promocional e tratamento de nitidez por edição de imagem. Arquivo: `dist/assets/dr-proprietario-vetic.jpg`. O recurso /cleanfly não estava disponível; o tratamento foi feito pela ferramenta de edição de imagem. As fotos dos serviços permanecem ilustrações geradas por IA, identificadas na página.

## Avaliações em carrossel

O carrossel apresenta uma seleção de quatro avaliações reais consultadas no Google Maps em 28/12/2026. A fonte e os textos selecionados estão documentados em `reviews-source.json`. Os comentários avançam a cada 6,5 segundos quando o carrossel está visível; a reprodução pausa durante interação e respeita a preferência por movimento reduzido. A atualização do conteúdo das avaliações é manual.

## Componentes de interface

- Modal nativo em “Informações da clínica”, com horários, endereço e contato; fecha pelo botão, Escape ou clique no fundo.
- Toast de confirmação ao copiar endereço ou telefone, com tratamento para falha de permissão da área de transferência.
- Skeleton nas seis fotos durante o carregamento real, sem atraso artificial, e mensagem alternativa em caso de erro.
- Tooltips nos controles dos carrosséis e nas ações de copiar, acessíveis por foco de teclado e dispensáveis com Escape.

Os carrosséis pausam enquanto o modal está aberto. As preferências de movimento reduzido são respeitadas.
