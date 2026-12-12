# CyberTest — Security Awareness Lab

Aplicação web estática, responsiva e em português para treinamento de conscientização sobre golpes envolvendo Instagram e WhatsApp.

## Segurança e limites
- Não imita telas oficiais de login.
- Não solicita, captura ou armazena senhas, códigos SMS, PINs ou tokens.
- Não envia mensagens nem acessa contas.
- As simulações são fictícias e os resultados ficam apenas no `localStorage` do navegador usado.
- Não existe painel remoto ou coleta centralizada de participantes nesta versão.

## Executar localmente
1. Extraia o ZIP.
2. Abra a pasta no VS Code.
3. Abra `index.html` no navegador (ou use a extensão Live Server).

## Publicar e gerar um link público com GitHub + Vercel
1. Crie um repositório no GitHub e envie os arquivos `index.html`, `styles.css`, `app.js` e `README.md`.
2. Entre em https://vercel.com/ e conecte sua conta GitHub.
3. Escolha **Add New → Project** e importe o repositório.
4. Como é um site estático, não precisa de framework nem comando de build. Deixe o diretório raiz como `./` e publique.
5. A Vercel fornecerá um endereço público `https://...vercel.app` que você poderá compartilhar.

Alternativa: publique a pasta em https://pages.github.com/ usando GitHub Pages.

## Estrutura
- `index.html` — estrutura e conteúdo.
- `styles.css` — identidade visual responsiva.
- `app.js` — cenários, avaliação e histórico local.

## Personalização
Edite os textos dos cenários no objeto `scenarios` em `app.js`. Mantenha os avisos de simulação e nunca adicione formulários para coletar credenciais reais.
