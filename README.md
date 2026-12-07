# Site Renascer – versão enxuta (3 partes)

Versão simplificada. A versão completa anterior continua em `site-renascer/`.

## Partes
1. **Sobre nós / Início** – slogan, botões "Agendar visita" (WhatsApp) e "Ver imóveis"
2. **Imóveis** – "As escolhas da Renascer"; cada card tem "Tenho interesse" (WhatsApp)
3. **Contato** – formulário que monta a mensagem e abre o WhatsApp + documentos para compra

## Configuração (js/main.js)
- `WHATSAPP = '554791139898'` – número que recebe as mensagens.
- `EMAIL_DESTINO = 'renascernegociosimob@gmail.com'` – recebe o formulário por e-mail (FormSubmit.co).
  No 1º envio pelo site publicado, o FormSubmit manda um e-mail de ativação: clicar em "Activate" uma vez.
  Opcional: depois da ativação, o FormSubmit envia um código aleatório que pode substituir o e-mail
  no código (oculta o endereço de robôs).

## Como o formulário funciona
1. Abre o WhatsApp com a mensagem pronta (o visitante só toca em enviar).
2. Envia automaticamente um e-mail com os mesmos dados.
O envio por e-mail só funciona com o site hospedado (não na pré-visualização do Claude).

## Ainda falta
- Logo: colocar em `img/logo.png` e trocar o `<span>LOGO</span>` do topo por `<img src="img/logo.png" alt="Renascer">`.
- Imóveis: editar a lista `IMOVEIS` em `js/main.js` (o carrossel se ajusta sozinho à quantidade).
- Fotos dos imóveis: exportar 1080x1080 em JPG e salvar em `img/imoveis/` com o código do imóvel
  como nome (ex.: `0001.jpg` para o imóvel `cod:'0001'`). Sem foto, aparece uma ilustração provisória.
