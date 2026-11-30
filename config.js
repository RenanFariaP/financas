// Configuração do app — nada aqui é segredo.
// A API só responde para quem entrou com uma das contas Google autorizadas.
window.CONFIG = {
  api: 'https://script.google.com/macros/s/AKfycbzDR5NYOh88WCaiLhwc9A_LPKsJdLGLvzf0l6fZsUKvndV2DtFTM2gtUxmoeDR7VMNeLw/exec',          // URL /exec da implantação "API PWA" do Apps Script
  clientId: '224787623216-gudm7sc9p1fqnkk8cpa1djgnrak4hee5.apps.googleusercontent.com',      // ID do cliente OAuth (Google Cloud)
  redirect: location.origin + location.pathname.replace(/index\.html$/, '')
};
