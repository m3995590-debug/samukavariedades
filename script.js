// ==========================================
// CONFIGURAÇÕES PRINCIPAIS — SAMUKA VARIEDADES
// ==========================================
const SUPABASE_URL = "https://zsphytpvqbowyqvisjzx.supabase.co";
const SUPABASE_ANON_KEY = "sb_publishable_tFR5sNN1aFgHNiVV7z6Vrw_a45uts6m";
const CHAVE_PIX_LOJA = "92995074051";

const CHAVE_PRIMEIRA_VEZ_AUTH = "samuka_auth_ja_visitou";
const CHAVE_CARRINHO = "samuka_carrinho_v1";
const CHAVE_ACAO_APOS_AUTH = "samuka_acao_apos_auth";

const supabaseClient = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

// ==========================================
// ELEMENTOS DO DOM
// ==========================================
const listaProdutos = document.getElementById("listaProdutos");
const campoBusca = document.getElementById("busca");
const filtroCategoria = document.getElementById("filtroCategoria");

// Carrinho
const btnAbrirCarrinho = document.getElementById("btnAbrirCarrinho");
const btnFecharCarrinho = document.getElementById("btnFecharCarrinho");
const carrinhoOverlay = document.getElementById("carrinhoOverlay");
const badgeCarrinho = document.getElementById("badgeCarrinho");
const carrinhoItens = document.getElementById("carrinhoItens");
const carrinhoTotal = document.getElementById("carrinhoTotal");
const btnFinalizarCarrinho = document.getElementById("btnFinalizarCarrinho");
const btnLimparCarrinho = document.getElementById("btnLimparCarrinho");

// Meus Pedidos
const btnAbrirMeusPedidos = document.getElementById("btnAbrirMeusPedidos");
const modalMeusPedidos = document.getElementById("modalMeusPedidos");
const btnFecharMeusPedidos = document.getElementById("btnFecharMeusPedidos");
const listaMeusPedidos = document.getElementById("listaMeusPedidos");
const formBuscarPedidoPorId = document.getElementById("formBuscarPedidoPorId");
const inputBuscaPedidoId = document.getElementById("inputBuscaPedidoId");
const btnLimparBuscaPedidoId = document.getElementById("btnLimparBuscaPedidoId");

// Checkout estilo Mercado Livre + Pagamento na Hora
const modalCheckoutML = document.getElementById("modalCheckoutML");
const btnFecharCheckoutML = document.getElementById("btnFecharCheckoutML");
const formCheckoutML = document.getElementById("formCheckoutML");
const mlResumoItens = document.getElementById("mlResumoItens");
const mlTipoEntrega = document.getElementById("mlTipoEntrega");
const mlPrevisaoEntregaTexto = document.getElementById("mlPrevisaoEntregaTexto");
const mlEnderecoGrupo = document.getElementById("mlEnderecoGrupo");
const mlEndereco = document.getElementById("mlEndereco");
const mlEnderecoBairro = document.getElementById("mlEnderecoBairro");
const mlEnderecoReferencia = document.getElementById("mlEnderecoReferencia");

const mlPixGrupo = document.getElementById("mlPixGrupo");
const mlChavePixTexto = document.getElementById("mlChavePixTexto");
const mlPixValorTexto = document.getElementById("mlPixValorTexto");
const btnCopiarPix = document.getElementById("btnCopiarPix");
const mlConfirmouPix = document.getElementById("mlConfirmouPix");

const mlNomeCliente = document.getElementById("mlNomeCliente");
const mlObservacao = document.getElementById("mlObservacao");
const mlQtdItens = document.getElementById("mlQtdItens");
const mlTotalValor = document.getElementById("mlTotalValor");
const mlMensagemPedido = document.getElementById("mlMensagemPedido");
const btnConfirmarPedido = document.getElementById("btnConfirmarPedido");

// Autenticação
const areaAuth = document.getElementById("areaAuth");
const modalAuth = document.getElementById("modalAuth");
const btnFecharAuth = document.getElementById("btnFecharAuth");
const tabLogin = document.getElementById("tabLogin");
const tabRegistro = document.getElementById("tabRegistro");
const authTitulo = document.getElementById("authTitulo");
const authDescricao = document.getElementById("authDescricao");
const campoNomeGrupo = document.getElementById("campoNomeGrupo");
const formAuth = document.getElementById("formAuth");
const authNome = document.getElementById("authNome");
const authEmail = document.getElementById("authEmail");
const authSenha = document.getElementById("authSenha");
const btnEsqueciSenha = document.getElementById("btnEsqueciSenha");
const btnReenviarConfirmacao = document.getElementById("btnReenviarConfirmacao");
const authMensagem = document.getElementById("authMensagem");
const btnSubmitAuth = document.getElementById("btnSubmitAuth");

// Nova Senha
const modalNovaSenha = document.getElementById("modalNovaSenha");
const btnFecharNovaSenha = document.getElementById("btnFecharNovaSenha");
const formNovaSenha = document.getElementById("formNovaSenha");
const novaSenhaInput = document.getElementById("novaSenha");
const confirmarNovaSenhaInput = document.getElementById("confirmarNovaSenha");
const novaSenhaMensagem = document.getElementById("novaSenhaMensagem");
const btnSalvarNovaSenha = document.getElementById("btnSalvarNovaSenha");

// ==========================================
// ESTADO DA APLICAÇÃO
// ==========================================
let produtosCache = [];
let carrinho = carregarCarrinhoSalvo();
let usuarioAtual = null;
let modoRegistro = false;
let acaoAposAuthPendente = null;

if (mlChavePixTexto) {
  mlChavePixTexto.textContent = CHAVE_PIX_LOJA;
}

// ==========================================
// UTILITÁRIOS
// ==========================================
function escaparHtml(texto) {
  return String(texto ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function formatarPreco(valor) {
  return (Number(valor) || 0).toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL"
  });
}

function obterStatusEstoque(qtd) {
  const estoque = Number(qtd) || 0;
  if (estoque <= 0) {
    return { classe: "esgotado", texto: "Esgotado", disponivel: false, max: 0 };
  }
  if (estoque <= 3) {
    return { classe: "baixo-estoque", texto: `Últimas ${estoque} un.`, disponivel: true, max: estoque };
  }
  return { classe: "em-estoque", texto: `Em estoque (${estoque})`, disponivel: true, max: estoque };
}

function calcularPrevisaoEntrega(tipoEntrega) {
  if (String(tipoEntrega || "").startsWith("Entrega")) {
    return "Entrega estimada em até 2 dias úteis após a confirmação do pagamento.";
  }
  return "Retirada disponível após a confirmação do pagamento.";
}

// ==========================================
// CARRINHO DE COMPRAS
// ==========================================
function carregarCarrinhoSalvo() {
  try {
    const bruto = localStorage.getItem(CHAVE_CARRINHO);
    const parsed = bruto ? JSON.parse(bruto) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function salvarCarrinho() {
  try {
    localStorage.setItem(CHAVE_CARRINHO, JSON.stringify(carrinho));
  } catch {
    // Falha silenciosa caso o navegador bloqueie armazenamento local
  }
}

function obterEstoqueProdutoPorId(id) {
  const prod = produtosCache.find((p) => String(p.id) === String(id));
  return prod ? Number(prod.quantidade) || 0 : 999;
}

function adicionarAoCarrinho(idProduto) {
  const prod = produtosCache.find((p) => String(p.id) === String(idProduto));
  if (!prod) return;

  const estoqueMax = Number(prod.quantidade) || 0;
  if (estoqueMax <= 0) return;

  const existente = carrinho.find((item) => String(item.id) === String(prod.id));
  if (existente) {
    if (existente.qtd >= estoqueMax) return;
    existente.qtd += 1;
    existente.preco = Number(prod.preco) || 0;
    existente.nome = prod.nome || "Produto";
    existente.imagem_url = prod.imagem_url || "";
  } else {
    carrinho.push({
      id: prod.id,
      nome: prod.nome || "Produto",
      preco: Number(prod.preco) || 0,
      imagem_url: prod.imagem_url || "",
      qtd: 1
    });
  }

  salvarCarrinho();
  renderizarCarrinho();
}

function alterarQtdCarrinho(idProduto, delta) {
  const idx = carrinho.findIndex((item) => String(item.id) === String(idProduto));
  if (idx === -1) return;

  const item = carrinho[idx];
  const estoqueMax = obterEstoqueProdutoPorId(idProduto);
  const novaQtd = item.qtd + delta;

  if (novaQtd <= 0) {
    carrinho.splice(idx, 1);
  } else if (novaQtd > estoqueMax && estoqueMax > 0) {
    item.qtd = estoqueMax;
  } else {
    item.qtd = novaQtd;
  }

  salvarCarrinho();
  renderizarCarrinho();
}

function removerDoCarrinho(idProduto) {
  carrinho = carrinho.filter((item) => String(item.id) !== String(idProduto));
  salvarCarrinho();
  renderizarCarrinho();
}

function limparCarrinho() {
  carrinho = [];
  salvarCarrinho();
  renderizarCarrinho();
}

function renderizarCarrinho() {
  const totalUnidades = carrinho.reduce((acc, item) => acc + (Number(item.qtd) || 0), 0);
  const totalValor = carrinho.reduce(
    (acc, item) => acc + (Number(item.preco) || 0) * (Number(item.qtd) || 0),
    0
  );

  if (badgeCarrinho) {
    badgeCarrinho.textContent = String(totalUnidades);
    badgeCarrinho.classList.toggle("vazio", totalUnidades === 0);
  }

  if (carrinhoTotal) {
    carrinhoTotal.textContent = formatarPreco(totalValor);
  }

  if (btnFinalizarCarrinho) {
    btnFinalizarCarrinho.disabled = carrinho.length === 0;
  }

  if (!carrinhoItens) return;

  if (carrinho.length === 0) {
    carrinhoItens.innerHTML = `<p class="carrinho-vazio">Seu carrinho está vazio.</p>`;
    return;
  }

  carrinhoItens.innerHTML = carrinho
    .map((item) => {
      const img = escaparHtml(item.imagem_url || "https://via.placeholder.com/120x120?text=Sem+Foto");
      const nomeSeguro = escaparHtml(item.nome);
      const subtotal = (Number(item.preco) || 0) * (Number(item.qtd) || 0);

      return `
        <div class="item-carrinho" data-id="${escaparHtml(item.id)}">
          <img src="${img}" alt="${nomeSeguro}" loading="lazy">
          <div class="item-carrinho-info">
            <div class="item-carrinho-nome">${nomeSeguro}</div>
            <div class="item-carrinho-preco">${formatarPreco(subtotal)}</div>
            <div class="item-carrinho-controles">
              <button type="button" class="btn-qtd btn-menos" data-id="${escaparHtml(item.id)}" aria-label="Diminuir quantidade">−</button>
              <span class="qtd-valor">${Number(item.qtd) || 1}</span>
              <button type="button" class="btn-qtd btn-mais" data-id="${escaparHtml(item.id)}" aria-label="Aumentar quantidade">+</button>
              <button type="button" class="btn-remover-item" data-id="${escaparHtml(item.id)}">Remover</button>
            </div>
          </div>
        </div>
      `;
    })
    .join("");
}

function abrirCarrinho() {
  renderizarCarrinho();
  carrinhoOverlay?.classList.add("aberto");
}

function fecharCarrinho() {
  carrinhoOverlay?.classList.remove("aberto");
}

// ==========================================
// CHECKOUT ESTILO MERCADO LIVRE + PAGAR NA HORA
// ==========================================
function atualizarCamposCheckoutML() {
  const tipo = mlTipoEntrega?.value || "Retirada na loja (Manaus - AM)";
  const ehEntrega = tipo.startsWith("Entrega");

  if (mlEnderecoGrupo) mlEnderecoGrupo.style.display = ehEntrega ? "grid" : "none";
  if (mlEndereco) mlEndereco.required = Boolean(ehEntrega);
  if (mlEnderecoBairro) mlEnderecoBairro.required = Boolean(ehEntrega);
  if (mlPrevisaoEntregaTexto) {
    mlPrevisaoEntregaTexto.textContent = calcularPrevisaoEntrega(tipo);
  }
  if (mlPixValorTexto) mlPixValorTexto.textContent = mlTotalValor?.textContent || formatarPreco(0);
}

function abrirCheckoutEstiloMercadoLivre() {
  if (carrinho.length === 0) return;

  if (!usuarioAtual) {
    fecharCarrinho();
    definirAcaoAposAuth("checkout");
    abrirModalAuth(true);
    if (authMensagem) {
      authMensagem.style.color = "#475569";
      authMensagem.textContent = "Entre ou crie sua conta. Depois, você continuará seu pedido.";
    }
    return;
  }

  fecharCarrinho();

  if (mlMensagemPedido) {
    mlMensagemPedido.style.color = "#475569";
    mlMensagemPedido.textContent = "";
  }
  if (btnConfirmarPedido) btnConfirmarPedido.disabled = false;

  const totalUnidades = carrinho.reduce((acc, item) => acc + (Number(item.qtd) || 0), 0);
  const totalValor = carrinho.reduce(
    (acc, item) => acc + (Number(item.preco) || 0) * (Number(item.qtd) || 0),
    0
  );

  if (mlResumoItens) {
    mlResumoItens.innerHTML = carrinho
      .map((item) => {
        const subtotal = (Number(item.preco) || 0) * (Number(item.qtd) || 0);
        return `
          <div class="ml-item-linha">
            <span>${Number(item.qtd) || 1}x ${escaparHtml(item.nome)}</span>
            <strong>${formatarPreco(subtotal)}</strong>
          </div>
        `;
      })
      .join("");
  }

  if (mlQtdItens) mlQtdItens.textContent = `${totalUnidades} un.`;
  if (mlTotalValor) mlTotalValor.textContent = formatarPreco(totalValor);

  if (mlNomeCliente && !mlNomeCliente.value.trim()) {
    mlNomeCliente.value = usuarioAtual?.user_metadata?.nome || "";
  }

  atualizarCamposCheckoutML();
  modalCheckoutML?.classList.add("aberto");
}

function fecharCheckoutEstiloMercadoLivre() {
  modalCheckoutML?.classList.remove("aberto");
  if (mlMensagemPedido) mlMensagemPedido.textContent = "";
}

// ==========================================
// MEUS PEDIDOS (ACOMPANHAMENTO DO CLIENTE)
// ==========================================
function renderizarListaMeusPedidos(pedidos, mensagemVazio) {
  if (!listaMeusPedidos) return;

  if (!pedidos || pedidos.length === 0) {
    listaMeusPedidos.innerHTML = `<p style="text-align: center; color: #64748b; font-size: 13px; padding: 16px;">${escaparHtml(mensagemVazio)}</p>`;
    return;
  }

  listaMeusPedidos.innerHTML = pedidos
    .map((p) => {
      const itens = Array.isArray(p.itens) ? p.itens : [];
      const itensResumo = itens
        .map((i) => `${Number(i.qtd) || 1}x ${escaparHtml(i.nome)}`)
        .join(", ");
      const dataCompra = (p.criado_em || p.created_at)
        ? new Date(p.criado_em || p.created_at).toLocaleDateString("pt-BR")
        : "";
      const previsaoTexto = escaparHtml(
        p.previsao_entrega || calcularPrevisaoEntrega(p.tipo_entrega || "")
      );
      const statusNormalizado = String(p.status || "aguardando_pagamento").toLowerCase();
      const statusCancelado = ["cancelado", "cancelada"].includes(statusNormalizado);
      const etapaAtual = statusCancelado
        ? -1
        : statusNormalizado === "entregue" || statusNormalizado === "concluído"
          ? 3
          : statusNormalizado === "em entrega"
            ? 2
            : statusNormalizado === "separando" || statusNormalizado === "em preparo" || statusNormalizado === "pago"
              ? 1
              : 0;
      const rotulos = {
        aguardando_pagamento: "Aguardando confirmação do Pix",
        pendente: "Aguardando confirmação do Pix",
        pago: "Pagamento confirmado",
        separando: "Pedido em separação",
        "em preparo": "Pedido em separação",
        entregue: "Pedido entregue",
        "concluído": "Pedido concluído",
        cancelado: "Pedido cancelado",
        "cancelada": "Pedido cancelado"
      };
      const statusLabel = escaparHtml(rotulos[statusNormalizado] || p.status || "Aguardando pagamento");
      const etapas = ["Pagamento", "Preparação", "Em entrega", "Entregue"];
      const progresso = statusCancelado
        ? ""
        : `<ol class="pedido-progresso" aria-label="Etapas do pedido">
            ${etapas.map((etapa, indice) => `
              <li class="${indice < etapaAtual ? "concluida" : indice === etapaAtual ? "ativa" : ""}">
                <span>${indice + 1}</span><small>${etapa}</small>
              </li>
            `).join("")}
          </ol>`;
      const endereco = p.endereco
        ? `<p class="pedido-endereco"><strong>Entrega:</strong> ${escaparHtml(p.endereco)}</p>`
        : "";

      return `
        <article class="pedido-card">
          <div class="pedido-card-topo">
            <div>
              <span class="pedido-legenda">PEDIDO #${escaparHtml(p.id)}</span>
              <strong>${escaparHtml(dataCompra)}</strong>
            </div>
            <span class="pedido-status ${statusCancelado ? "cancelado" : ""}">${statusLabel}</span>
          </div>
          ${progresso}
          <p class="pedido-previsao">${previsaoTexto}</p>
          ${endereco}
          <div class="pedido-itens">${itensResumo || "Itens do pedido"}</div>
          <div class="pedido-card-total">
            <span>Total do pedido</span>
            <strong>${formatarPreco(p.total)}</strong>
          </div>
        </article>
      `;
    })
    .join("");
}

async function abrirMeusPedidos() {
  if (inputBuscaPedidoId) inputBuscaPedidoId.value = "";
  if (btnLimparBuscaPedidoId) btnLimparBuscaPedidoId.style.display = "none";
  if (!listaMeusPedidos) return;

  if (!usuarioAtual) {
    definirAcaoAposAuth("pedidos");
    abrirModalAuth(false);
    if (authMensagem) {
      authMensagem.style.color = "#475569";
      authMensagem.textContent = "Entre na sua conta para consultar seus pedidos.";
    }
    return;
  }

  modalMeusPedidos?.classList.add("aberto");
  listaMeusPedidos.innerHTML = `<p style="text-align: center; color: #64748b; font-size: 13px;">Carregando seus pedidos...</p>`;

  const { data, error } = await supabaseClient
    .from("pedidos")
    .select("*")
    .eq("user_id", usuarioAtual.id)
    .order("created_at", { ascending: false });

  if (error) {
    listaMeusPedidos.innerHTML = `<p style="text-align: center; color: #b91c1c; font-size: 13px;">Não foi possível carregar seus pedidos.</p>`;
    return;
  }

  renderizarListaMeusPedidos(data || [], "Nenhum pedido encontrado.");
}

async function buscarPedidoPorNumero(numeroDigitado) {
  if (!listaMeusPedidos) return;
  if (!usuarioAtual) {
    fecharMeusPedidos();
    abrirModalAuth(false);
    if (authMensagem) {
      authMensagem.style.color = "#475569";
      authMensagem.textContent = "Entre na sua conta para consultar seus pedidos.";
    }
    return;
  }

  const limpo = String(numeroDigitado || "").replace(/\D/g, "");

  if (!limpo) {
    abrirMeusPedidos();
    return;
  }

  if (btnLimparBuscaPedidoId) btnLimparBuscaPedidoId.style.display = "inline-block";
  listaMeusPedidos.innerHTML = `<p style="text-align: center; color: #64748b; font-size: 13px;">Buscando pedido #${escaparHtml(limpo)}...</p>`;

  const { data, error } = await supabaseClient
    .from("pedidos")
    .select("*")
    .eq("user_id", usuarioAtual.id)
    .eq("id", Number(limpo))
    .limit(1);

  if (error) {
    listaMeusPedidos.innerHTML = `<p style="text-align: center; color: #b91c1c; font-size: 13px;">Erro ao buscar pedido.</p>`;
    return;
  }

  const encontrados = data || [];
  renderizarListaMeusPedidos(
    encontrados,
    `Nenhum pedido encontrado com o número #${limpo}.`
  );
}

formBuscarPedidoPorId?.addEventListener("submit", (e) => {
  e.preventDefault();
  buscarPedidoPorNumero(inputBuscaPedidoId?.value);
});

btnLimparBuscaPedidoId?.addEventListener("click", () => {
  abrirMeusPedidos();
});

function fecharMeusPedidos() {
  modalMeusPedidos?.classList.remove("aberto");
}

// ==========================================
// VITRINE DE PRODUTOS
// ==========================================
function popularCategorias(produtos) {
  if (!filtroCategoria) return;
  const atual = filtroCategoria.value;
  const categorias = [
    ...new Set(produtos.map((p) => (p.categoria || "").trim()).filter(Boolean))
  ].sort((a, b) => a.localeCompare(b, "pt-BR"));

  filtroCategoria.innerHTML = `<option value="">Categorias</option>`;
  for (const cat of categorias) {
    const opt = document.createElement("option");
    opt.value = cat;
    opt.textContent = cat;
    filtroCategoria.appendChild(opt);
  }
  if (categorias.includes(atual)) {
    filtroCategoria.value = atual;
  }
}

function renderizarProdutos() {
  const termo = (campoBusca?.value || "").trim().toLowerCase();
  const categoria = (filtroCategoria?.value || "").trim().toLowerCase();

  const filtrados = produtosCache.filter((p) => {
    const nome = (p.nome || "").toLowerCase();
    const cat = (p.categoria || "").toLowerCase();
    const okBusca = !termo || nome.includes(termo) || cat.includes(termo);
    const okCat = !categoria || cat === categoria;
    return okBusca && okCat;
  });

  if (!listaProdutos) return;

  if (filtrados.length === 0) {
    listaProdutos.innerHTML = `<p style="grid-column: 1 / -1; text-align: center; color: #64748b; padding: 24px;">Nenhum produto encontrado.</p>`;
    return;
  }

  listaProdutos.innerHTML = filtrados
    .map((p) => {
      const status = obterStatusEstoque(p.quantidade);
      const img = escaparHtml(p.imagem_url || "https://via.placeholder.com/300x200?text=Sem+Imagem");
      const nomeSeguro = escaparHtml(p.nome || "Produto sem nome");
      const catSegura = escaparHtml(p.categoria || "Geral");
      const idSeguro = escaparHtml(p.id);

      const acoes = status.disponivel
        ? `
          <div class="acoes-card">
            <button type="button" class="btn-carrinho-add" data-id="${idSeguro}">Adicionar ao carrinho</button>
          </div>
        `
        : `
          <div class="acoes-card">
            <span class="btn-desativado">Indisponível</span>
          </div>
        `;

      return `
        <article class="card">
          <div>
            <img src="${img}" alt="${nomeSeguro}" loading="lazy">
            <div class="categoria">${catSegura}</div>
            <div class="nome">${nomeSeguro}</div>
          </div>
          <div>
            <div class="preco">${formatarPreco(p.preco)}</div>
            <span class="estoque ${status.classe}">${escaparHtml(status.texto)}</span>
            ${acoes}
          </div>
        </article>
      `;
    })
    .join("");
}

async function carregarProdutos() {
  if (!listaProdutos) return;
  listaProdutos.innerHTML = `<p style="grid-column: 1 / -1; text-align: center; color: #64748b; padding: 24px;">Carregando produtos...</p>`;

  const { data, error } = await supabaseClient
    .from("produtos")
    .select("*")
    .order("id", { ascending: true });

  if (error) {
    listaProdutos.innerHTML = `<p style="grid-column: 1 / -1; text-align: center; color: #b91c1c; padding: 24px;">Erro ao carregar produtos. Tente atualizar a página.</p>`;
    return;
  }

  produtosCache = data || [];
  popularCategorias(produtosCache);
  renderizarProdutos();
  renderizarCarrinho();
}

// ==========================================
// AUTENTICAÇÃO (LOGIN / REGISTRO / SENHA)
// ==========================================
function ehPrimeiraVezNoSite() {
  try {
    return !localStorage.getItem(CHAVE_PRIMEIRA_VEZ_AUTH);
  } catch {
    return false;
  }
}

function marcarQueJaVisitou() {
  try {
    localStorage.setItem(CHAVE_PRIMEIRA_VEZ_AUTH, "1");
  } catch {
    // Falha silenciosa
  }
}

function alternarModoAuth(registrar) {
  modoRegistro = registrar;
  if (authMensagem) authMensagem.textContent = "";

  if (registrar) {
    tabRegistro?.classList.add("ativa");
    tabLogin?.classList.remove("ativa");
    if (campoNomeGrupo) campoNomeGrupo.style.display = "flex";
    if (authNome) authNome.required = true;
    if (btnEsqueciSenha) btnEsqueciSenha.style.display = "none";
    if (btnReenviarConfirmacao) btnReenviarConfirmacao.style.display = "none";
    if (btnSubmitAuth) btnSubmitAuth.textContent = "Criar Conta";
  } else {
    tabLogin?.classList.add("ativa");
    tabRegistro?.classList.remove("ativa");
    if (campoNomeGrupo) campoNomeGrupo.style.display = "none";
    if (authNome) authNome.required = false;
    if (btnEsqueciSenha) btnEsqueciSenha.style.display = "inline-block";
    if (btnReenviarConfirmacao) btnReenviarConfirmacao.style.display = "none";
    if (btnSubmitAuth) btnSubmitAuth.textContent = "Entrar";
  }
}

function definirAcaoAposAuth(acao) {
  acaoAposAuthPendente = acao;
  try {
    sessionStorage.setItem(CHAVE_ACAO_APOS_AUTH, acao);
  } catch {
    acaoAposAuthPendente = acao;
  }
}

function limparAcaoAposAuth() {
  acaoAposAuthPendente = null;
  try {
    sessionStorage.removeItem(CHAVE_ACAO_APOS_AUTH);
  } catch {
    acaoAposAuthPendente = null;
  }
}

function obterAcaoAposAuth() {
  try {
    return sessionStorage.getItem(CHAVE_ACAO_APOS_AUTH) || acaoAposAuthPendente;
  } catch {
    return acaoAposAuthPendente;
  }
}

function retomarAcaoAposAuth(user) {
  if (!user) return;

  const acao = obterAcaoAposAuth();
  if (!acao) return;
  limparAcaoAposAuth();

  setTimeout(() => {
    fecharModalAuth();
    if (acao === "checkout") abrirCheckoutEstiloMercadoLivre();
    if (acao === "pedidos") abrirMeusPedidos();
  }, 0);
}

function abrirModalAuth(forcarRegistro = false) {
  const iniciarNoRegistro = forcarRegistro || ehPrimeiraVezNoSite();
  const acao = obterAcaoAposAuth();
  if (authTitulo) {
    authTitulo.textContent = acao === "checkout"
      ? "Entre para continuar sua compra"
      : acao === "pedidos"
        ? "Acesse seus pedidos"
        : "Bem-vindo à Samuka Variedades";
  }
  if (authDescricao) {
    authDescricao.textContent = acao === "checkout"
      ? "Entre na sua conta ou crie uma para seguir para a entrega e o pagamento."
      : acao === "pedidos"
        ? "Entre na sua conta para acompanhar suas compras."
        : "Acesse sua conta ou crie seu cadastro para comprar com facilidade.";
  }
  marcarQueJaVisitou();
  alternarModoAuth(iniciarNoRegistro);
  modalAuth?.classList.add("aberto");
}

function fecharModalAuth() {
  modalAuth?.classList.remove("aberto");
  if (authMensagem) authMensagem.textContent = "";
}

function abrirModalNovaSenha() {
  fecharModalAuth();
  if (novaSenhaMensagem) novaSenhaMensagem.textContent = "";
  formNovaSenha?.reset();
  modalNovaSenha?.classList.add("aberto");
}

function fecharModalNovaSenha() {
  modalNovaSenha?.classList.remove("aberto");
  if (novaSenhaMensagem) novaSenhaMensagem.textContent = "";
}

function atualizarHeaderUsuario(user) {
  usuarioAtual = user;
  if (!areaAuth) return;

  if (user) {
    marcarQueJaVisitou();
    const nomeExibicao = user.user_metadata?.nome || user.email?.split("@")[0] || "Cliente";
    const nomeSeguro = escaparHtml(nomeExibicao);
    const inicial = escaparHtml(nomeExibicao.trim().charAt(0).toLocaleUpperCase("pt-BR") || "C");
    const emailSeguro = escaparHtml(user.email || "");
    areaAuth.innerHTML = `
      <div class="perfil-topo" title="${emailSeguro}">
        <span class="avatar-topo" aria-hidden="true">${inicial}</span>
        <span class="perfil-dados">
          <strong class="usuario-topo">${nomeSeguro}</strong>
          <small>Minha conta</small>
        </span>
      </div>
      <button type="button" id="btnSairAuth" class="btn-sair-topo" aria-label="Sair da conta">Sair</button>
    `;
    document.getElementById("btnSairAuth")?.addEventListener("click", async () => {
      const { error } = await supabaseClient.auth.signOut();
      if (error) console.error("Erro ao sair da conta:", error);
    });
  } else {
    areaAuth.innerHTML = `
      <button type="button"
              id="btnAbrirAuth"
              class="btn-icone"
              aria-label="Conta: Registrar ou Entrar"
              title="Registrar ou Entrar">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4"></path>
          <polyline points="10 17 15 12 10 7"></polyline>
          <line x1="15" y1="12" x2="3" y2="12"></line>
        </svg>
      </button>
    `;
    document.getElementById("btnAbrirAuth")?.addEventListener("click", () => {
      abrirModalAuth(false);
    });
  }
}

// ==========================================
// EVENTOS
// ==========================================
btnAbrirCarrinho?.addEventListener("click", abrirCarrinho);
btnFecharCarrinho?.addEventListener("click", fecharCarrinho);
carrinhoOverlay?.addEventListener("click", (e) => {
  if (e.target === carrinhoOverlay) fecharCarrinho();
});
btnLimparCarrinho?.addEventListener("click", limparCarrinho);
btnFinalizarCarrinho?.addEventListener("click", abrirCheckoutEstiloMercadoLivre);

btnAbrirMeusPedidos?.addEventListener("click", abrirMeusPedidos);
btnFecharMeusPedidos?.addEventListener("click", fecharMeusPedidos);
modalMeusPedidos?.addEventListener("click", (e) => {
  if (e.target === modalMeusPedidos) fecharMeusPedidos();
});

listaProdutos?.addEventListener("click", (e) => {
  const btnAdd = e.target.closest(".btn-carrinho-add");
  if (btnAdd) {
    adicionarAoCarrinho(btnAdd.dataset.id);
    abrirCarrinho();
  }
});

carrinhoItens?.addEventListener("click", (e) => {
  const btnMais = e.target.closest(".btn-mais");
  if (btnMais) return alterarQtdCarrinho(btnMais.dataset.id, 1);

  const btnMenos = e.target.closest(".btn-menos");
  if (btnMenos) return alterarQtdCarrinho(btnMenos.dataset.id, -1);

  const btnRemover = e.target.closest(".btn-remover-item");
  if (btnRemover) return removerDoCarrinho(btnRemover.dataset.id);
});

mlTipoEntrega?.addEventListener("change", atualizarCamposCheckoutML);
btnFecharCheckoutML?.addEventListener("click", fecharCheckoutEstiloMercadoLivre);
modalCheckoutML?.addEventListener("click", (e) => {
  if (e.target === modalCheckoutML) fecharCheckoutEstiloMercadoLivre();
});

btnCopiarPix?.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(CHAVE_PIX_LOJA);
    btnCopiarPix.textContent = "Copiado!";
    setTimeout(() => {
      btnCopiarPix.textContent = "Copiar Pix";
    }, 1500);
  } catch {
    btnCopiarPix.textContent = CHAVE_PIX_LOJA;
  }
});

formCheckoutML?.addEventListener("submit", async (e) => {
  e.preventDefault();
  if (carrinho.length === 0) return;
  if (!usuarioAtual) {
    fecharCheckoutEstiloMercadoLivre();
    abrirModalAuth(false);
    if (authMensagem) {
      authMensagem.style.color = "#475569";
      authMensagem.textContent = "Entre na sua conta ou crie uma para finalizar o pedido.";
    }
    return;
  }

  if (!mlConfirmouPix?.checked) {
    if (mlMensagemPedido) {
      mlMensagemPedido.style.color = "#b91c1c";
      mlMensagemPedido.textContent = "Faça o Pix para a chave acima e confirme para enviar o pedido.";
    }
    return;
  }

  if (btnConfirmarPedido) btnConfirmarPedido.disabled = true;
  if (mlMensagemPedido) {
    mlMensagemPedido.style.color = "#475569";
    mlMensagemPedido.textContent = "Registrando seu pedido...";
  }

  const totalValor = carrinho.reduce(
    (acc, item) => acc + (Number(item.preco) || 0) * (Number(item.qtd) || 0),
    0
  );

  const tipoEntregaEscolhida = mlTipoEntrega?.value || "Retirada na loja (Manaus - AM)";
  const previsaoEntrega = calcularPrevisaoEntrega(tipoEntregaEscolhida);
  const enderecoCompleto = tipoEntregaEscolhida.startsWith("Entrega")
    ? [
        mlEndereco?.value.trim(),
        mlEnderecoBairro?.value.trim(),
        mlEnderecoReferencia?.value.trim()
          ? `Referência: ${mlEnderecoReferencia.value.trim()}`
          : ""
      ].filter(Boolean).join(" - ")
    : null;

  const novoPedido = {
    user_id: usuarioAtual.id,
    cliente_nome: mlNomeCliente?.value.trim() || usuarioAtual?.user_metadata?.nome || "Não informado",
    cliente_email: usuarioAtual?.email || null,
    tipo_entrega: tipoEntregaEscolhida,
    endereco: enderecoCompleto,
    forma_pagamento: "Pix",
    pago_na_hora: false,
    detalhe_pagamento: `Pix enviado pelo cliente; aguardando confirmação da loja (chave ${CHAVE_PIX_LOJA})`,
    previsao_entrega: previsaoEntrega,
    troco: null,
    observacao: mlObservacao?.value.trim() || null,
    itens: carrinho.map((item) => ({
      id: item.id,
      nome: item.nome,
      preco: Number(item.preco) || 0,
      qtd: Number(item.qtd) || 0
    })),
    total: Number(totalValor.toFixed(2)),
    status: "aguardando_pagamento"
  };

  const { data, error } = await supabaseClient
    .from("pedidos")
    .insert([novoPedido])
    .select("id")
    .single();

  if (error) {
    console.error("Erro ao salvar pedido:", error);
    if (btnConfirmarPedido) btnConfirmarPedido.disabled = false;
    if (mlMensagemPedido) {
      mlMensagemPedido.style.color = "#b91c1c";
      mlMensagemPedido.textContent = "Não foi possível registrar o pedido. Tente novamente.";
    }
    return;
  }

  if (mlMensagemPedido) {
    mlMensagemPedido.style.color = "#15803d";
    mlMensagemPedido.textContent = `Pedido #${data?.id || ""} recebido. A loja confirmará o pagamento. ${previsaoEntrega}`;
  }

  limparCarrinho();
  formCheckoutML.reset();
  if (mlConfirmouPix) mlConfirmouPix.checked = false;
  if (mlTipoEntrega) mlTipoEntrega.value = "Entrega local (Manaus - AM)";
  atualizarCamposCheckoutML();

  setTimeout(() => {
    fecharCheckoutEstiloMercadoLivre();
    abrirMeusPedidos();
  }, 1400);
});

tabLogin?.addEventListener("click", () => alternarModoAuth(false));
tabRegistro?.addEventListener("click", () => alternarModoAuth(true));
btnFecharAuth?.addEventListener("click", () => {
  limparAcaoAposAuth();
  fecharModalAuth();
});
modalAuth?.addEventListener("click", (e) => {
  if (e.target === modalAuth) {
    limparAcaoAposAuth();
    fecharModalAuth();
  }
});

btnEsqueciSenha?.addEventListener("click", async () => {
  if (!authEmail || !authMensagem || !btnEsqueciSenha) return;

  const email = authEmail.value.trim();
  if (!email) {
    authMensagem.style.color = "#b91c1c";
    authMensagem.textContent = "Digite seu e-mail acima e clique em 'Esqueceu sua senha?'.";
    authEmail.focus();
    return;
  }

  authMensagem.style.color = "#475569";
  authMensagem.textContent = "Enviando link de recuperação...";
  btnEsqueciSenha.disabled = true;

  const { error } = await supabaseClient.auth.resetPasswordForEmail(email, {
    redirectTo: window.location.origin + window.location.pathname
  });

  btnEsqueciSenha.disabled = false;

  if (error) {
    authMensagem.style.color = "#b91c1c";
    authMensagem.textContent = error.message || "Erro ao enviar e-mail de recuperação.";
    return;
  }

  authMensagem.style.color = "#15803d";
  authMensagem.textContent = "Link enviado! Verifique sua caixa de entrada e spam.";
});

btnReenviarConfirmacao?.addEventListener("click", async () => {
  if (!authEmail || !authMensagem || !btnReenviarConfirmacao) return;

  const email = authEmail.value.trim();
  if (!email) {
    authMensagem.style.color = "#b91c1c";
    authMensagem.textContent = "Digite seu e-mail acima antes de reenviar a confirmação.";
    authEmail.focus();
    return;
  }

  authMensagem.style.color = "#475569";
  authMensagem.textContent = "Reenviando confirmação...";
  btnReenviarConfirmacao.disabled = true;

  const { error } = await supabaseClient.auth.resend({
    type: "signup",
    email,
    options: {
      emailRedirectTo: window.location.origin + window.location.pathname
    }
  });

  btnReenviarConfirmacao.disabled = false;

  if (error) {
    authMensagem.style.color = "#b91c1c";
    authMensagem.textContent = error.message || "Não foi possível reenviar o e-mail.";
    return;
  }

  authMensagem.style.color = "#15803d";
  authMensagem.textContent = "E-mail reenviado! Confira a caixa de entrada e o spam.";
});

formAuth?.addEventListener("submit", async (e) => {
  e.preventDefault();
  if (!authEmail || !authSenha || !authMensagem || !btnSubmitAuth) return;

  const email = authEmail.value.trim();
  const password = authSenha.value;

  authMensagem.style.color = "#475569";
  authMensagem.textContent = modoRegistro ? "Criando conta..." : "Entrando...";
  btnSubmitAuth.disabled = true;

  if (modoRegistro) {
    const nome = authNome?.value.trim() || "";
    const { data, error } = await supabaseClient.auth.signUp({
      email,
      password,
      options: {
        data: { nome },
        emailRedirectTo: window.location.origin + window.location.pathname
      }
    });

    btnSubmitAuth.disabled = false;

    if (error) {
      authMensagem.style.color = "#b91c1c";
      authMensagem.textContent = error.message || "Não foi possível criar a conta.";
      return;
    }

    authMensagem.style.color = "#15803d";
    if (data.session) {
      authMensagem.textContent = "Conta criada e login realizado!";
      formAuth.reset();
      setTimeout(fecharModalAuth, 700);
    } else {
      authMensagem.textContent = "Conta criada! Confira seu e-mail para confirmar.";
      if (btnReenviarConfirmacao) btnReenviarConfirmacao.style.display = "inline-block";
    }
  } else {
    const { error } = await supabaseClient.auth.signInWithPassword({
      email,
      password
    });

    btnSubmitAuth.disabled = false;

    if (error) {
      authMensagem.style.color = "#b91c1c";
      authMensagem.textContent = "E-mail ou senha incorretos.";
      return;
    }

    formAuth.reset();
    fecharModalAuth();
  }
});

btnFecharNovaSenha?.addEventListener("click", fecharModalNovaSenha);
modalNovaSenha?.addEventListener("click", (e) => {
  if (e.target === modalNovaSenha) fecharModalNovaSenha();
});

formNovaSenha?.addEventListener("submit", async (e) => {
  e.preventDefault();
  if (!novaSenhaInput || !confirmarNovaSenhaInput || !novaSenhaMensagem || !btnSalvarNovaSenha) return;

  const senha1 = novaSenhaInput.value;
  const senha2 = confirmarNovaSenhaInput.value;

  if (senha1 !== senha2) {
    novaSenhaMensagem.style.color = "#b91c1c";
    novaSenhaMensagem.textContent = "As senhas não coincidem.";
    return;
  }

  novaSenhaMensagem.style.color = "#475569";
  novaSenhaMensagem.textContent = "Atualizando senha...";
  btnSalvarNovaSenha.disabled = true;

  const { error } = await supabaseClient.auth.updateUser({
    password: senha1
  });

  btnSalvarNovaSenha.disabled = false;

  if (error) {
    novaSenhaMensagem.style.color = "#b91c1c";
    novaSenhaMensagem.textContent = error.message || "Não foi possível atualizar a senha.";
    return;
  }

  novaSenhaMensagem.style.color = "#15803d";
  novaSenhaMensagem.textContent = "Senha alterada com sucesso!";
  formNovaSenha.reset();
  setTimeout(fecharModalNovaSenha, 900);
});

// ==========================================
// INICIALIZAÇÃO
// ==========================================
supabaseClient.auth.onAuthStateChange((event, session) => {
  atualizarHeaderUsuario(session?.user || null);
  if (event === "PASSWORD_RECOVERY") {
    abrirModalNovaSenha();
    return;
  }
  retomarAcaoAposAuth(session?.user || null);
});

supabaseClient.auth.getSession().then(({ data }) => {
  const user = data?.session?.user || null;
  atualizarHeaderUsuario(user);
  retomarAcaoAposAuth(user);
});

campoBusca?.addEventListener("input", renderizarProdutos);
filtroCategoria?.addEventListener("change", renderizarProdutos);

renderizarCarrinho();
carregarProdutos();