# drone.barbara: landing page

Site de Bárbara Junqueira. HTML, CSS e JavaScript puros: não precisa instalar nem compilar nada.

## Trocar telefone, e-mail, redes ou textos

1. No GitHub, abra o arquivo `config.js` e clique no lápis (Edit this file).
2. Altere só o que está entre aspas.
   - WhatsApp: apenas números, com 55 + DDD. Exemplo: `5531999999999`
   - E-mail: endereço completo
3. Clique em **Commit changes**. O site atualiza sozinho em poucos minutos.

O QR Code continua o mesmo, porque o endereço da página não muda.

## Trocar a foto ou a logo

Envie a nova imagem para `assets/img` e ajuste o caminho em `config.js`.
Se a foto nova não tiver recorte com fundo transparente, deixe `fotoRecorte` e
`fotoRecorteCelular` com `""`: o nome passa a ficar por cima da foto.

## Formulário de orçamento

As respostas ficam no Google Forms e na planilha vinculada, na conta que recebe os avisos por e-mail.
Para mudar perguntas, edite o formulário no Google; o link do site continua valendo.

## Publicar em uma conta nova do GitHub

1. Crie um repositório **público** e envie todos os arquivos desta pasta.
2. Em **Settings > Pages**, escolha *Deploy from a branch*, `main`, `/ (root)` e salve.

## Atenção ao QR Code impresso

Não renomeie o repositório nem o usuário do GitHub: isso muda o endereço e o QR impresso para de funcionar.
Se usar domínio próprio no futuro, configure em **Settings > Pages > Custom domain**; o endereço antigo passa a redirecionar para o novo.
