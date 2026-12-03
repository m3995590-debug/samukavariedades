(() => {
  const botaoInstalar = document.getElementById("btnInstalarApp");
  const emStandalone =
    window.matchMedia("(display-mode: standalone)").matches ||
    navigator.standalone === true;
  const emArquivoLocal = window.location.protocol === "file:";
  const appleMobile =
    /iPhone|iPad|iPod/.test(navigator.userAgent) ||
    (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  let promptInstalacao = null;

  if ("serviceWorker" in navigator && !emArquivoLocal) {
    window.addEventListener("load", () => {
      navigator.serviceWorker
        .register("./service-worker.js")
        .catch((error) => console.error("Erro ao ativar o app offline:", error));
    });
  }

  if (botaoInstalar && !emStandalone && (emArquivoLocal || appleMobile)) {
    botaoInstalar.hidden = false;
  }

  window.addEventListener("beforeinstallprompt", (event) => {
    event.preventDefault();
    promptInstalacao = event;
    if (botaoInstalar) botaoInstalar.hidden = false;
  });

  botaoInstalar?.addEventListener("click", async () => {
    if (emArquivoLocal) {
      alert("Para instalar o app, abra a loja por um endereço HTTPS no navegador do celular.");
      return;
    }

    if (!promptInstalacao) {
      alert("No iPhone, toque em Compartilhar e depois em Adicionar à Tela de Início.");
      return;
    }

    await promptInstalacao.prompt();
    const escolha = await promptInstalacao.userChoice;
    if (escolha.outcome === "accepted") botaoInstalar.hidden = true;
    promptInstalacao = null;
  });

  window.addEventListener("appinstalled", () => {
    if (botaoInstalar) botaoInstalar.hidden = true;
    promptInstalacao = null;
  });
})();
