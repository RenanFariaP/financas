// Configuração do app — nada aqui é segredo.
// A API só responde para quem entrou com uma das contas Google autorizadas.
window.CONFIG = {
  api: 'PREENCHER_URL_DA_API',          // URL /exec da implantação "API PWA" do Apps Script
  clientId: 'PREENCHER_CLIENT_ID',      // ID do cliente OAuth (Google Cloud)
  redirect: location.origin + location.pathname.replace(/index\.html$/, '')
};
