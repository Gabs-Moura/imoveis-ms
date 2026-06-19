/* ========================================================================
   IMÓVEIS LESTE — SCRIPT PRINCIPAL
   Nenhuma dependência externa (sem frameworks, sem build). Basta editar
   este arquivo e subir os 3 arquivos (index.html, style.css, script.js)
   para qualquer hospedagem.

   ÍNDICE DESTE ARQUIVO:
   1. Configurações gerais (troque aqui o número de WhatsApp)
   2. Dados dos imóveis (CADASTRE/EDITE OS IMÓVEIS AQUI)
   3. Funções utilitárias (formatação, ícones SVG)
   4. Renderização dos cards
   5. Carrossel de fotos
   6. Filtros (tipo, bairro, preço)
   7. Lógica de QR Code / parâmetro da URL (?imovel=ID)
   8. Formulário de contato e menu mobile
   9. Inicialização
   ========================================================================= */


/* ---------- 1. CONFIGURAÇÕES GERAIS ---------- */

// Número de WhatsApp no formato internacional, SOMENTE NÚMEROS: 55 + DDD + número.
// Exemplo real: (11) 98888-7777 vira "5511988887777".
// TROQUE pelo número de WhatsApp que vai atender os clientes.
const WHATSAPP_NUMERO = '5511988887777';


/* ---------- 2. DADOS DOS IMÓVEIS ---------- */
// CADASTRE/EDITE OS IMÓVEIS AQUI. Para adicionar um imóvel novo, copie um
// objeto existente, cole no final do array e ajuste os valores.
//
// Campos de cada imóvel:
//   id            -> identificador único, sem espaços/acentos (ex.: "casa-03").
//                    É esse ID que vai na placa/QR Code: seusite.com/?imovel=casa-03
//   titulo        -> nome curto exibido no topo do card.
//   tipo          -> "casa" ou "apartamento" (usado pelo filtro de tipo).
//   status        -> "disponivel" ou "reservado" (controla a tag verde/laranja).
//   bairro        -> nome do bairro (usado pelo filtro de bairro).
//   estacao       -> texto livre sobre proximidade de metrô/trem.
//   quartos       -> número de quartos.
//   banheiros     -> número de banheiros.
//   metragem      -> área em m².
//   aceitaPet     -> true ou false.
//   aluguel       -> valor do aluguel "puro", em número (sem pontos/vírgulas).
//   condominio    -> valor do condomínio (use 0 se não houver, ex.: casas).
//   iptu          -> valor mensal do IPTU (use 0 se não quiser informar).
//   descricaoBreve-> uma frase curta sobre o imóvel.
//   fotos         -> lista de caminhos de imagem. Crie uma pasta
//                    "assets/imoveis/<id>/" e coloque as fotos como 1.jpg, 2.jpg, 3.jpg...
//                    Enquanto a foto real não existir, aparece um espaço reservado
//                    automático (assets/placeholder.svg) no lugar — não dá erro.
const imoveis = [
  {
    id: 'casa-01',
    titulo: 'Casa Térrea com Quintal',
    tipo: 'casa',
    status: 'disponivel',
    bairro: 'Vila Matilde',
    estacao: 'a 5 min da Estação Vila Matilde (Linha 3 - Vermelha)',
    quartos: 2,
    banheiros: 1,
    metragem: 70,
    aceitaPet: true,
    aluguel: 1800,
    condominio: 0,
    iptu: 60,
    descricaoBreve: 'Casa térrea independente, com quintal e área de serviço separada.',
    fotos: [
      'assets/imoveis/casa-01/1.jpg',
      'assets/imoveis/casa-01/2.jpg',
      'assets/imoveis/casa-01/3.jpg',
    ],
  },
  {
    id: 'apto-01',
    titulo: 'Apartamento 2 Dormitórios',
    tipo: 'apartamento',
    status: 'disponivel',
    bairro: 'Tatuapé',
    estacao: 'a 8 min da Estação Tatuapé (Linha 3 - Vermelha / CPTM)',
    quartos: 2,
    banheiros: 2,
    metragem: 58,
    aceitaPet: false,
    aluguel: 2100,
    condominio: 480,
    iptu: 90,
    descricaoBreve: 'Prédio com portaria 24h, próximo a comércio e fácil acesso à Radial Leste.',
    fotos: [
      'assets/imoveis/apto-01/1.jpg',
      'assets/imoveis/apto-01/2.jpg',
    ],
  },
  {
    id: 'apto-02',
    titulo: 'Apartamento Compacto Reformado',
    tipo: 'apartamento',
    status: 'reservado',
    bairro: 'Itaquera',
    estacao: 'a 10 min da Estação Itaquera (Linha 3 - Vermelha / CPTM)',
    quartos: 1,
    banheiros: 1,
    metragem: 42,
    aceitaPet: true,
    aluguel: 1450,
    condominio: 320,
    iptu: 45,
    descricaoBreve: 'Unidade reformada recentemente, pronta para morar.',
    fotos: [
      'assets/imoveis/apto-02/1.jpg',
      'assets/imoveis/apto-02/2.jpg',
      'assets/imoveis/apto-02/3.jpg',
    ],
  },
  {
    id: 'casa-02',
    titulo: 'Sobrado 3 Quartos',
    tipo: 'casa',
    status: 'disponivel',
    bairro: 'Penha',
    estacao: 'a 12 min da Estação Penha (Linha 3 - Vermelha)',
    quartos: 3,
    banheiros: 2,
    metragem: 110,
    aceitaPet: true,
    aluguel: 2400,
    condominio: 0,
    iptu: 110,
    descricaoBreve: 'Sobrado com 2 vagas de garagem e quintal amplo, ideal para famílias.',
    fotos: [
      'assets/imoveis/casa-02/1.jpg',
      'assets/imoveis/casa-02/2.jpg',
    ],
  },
  {
    id: 'apto-03',
    titulo: 'Apartamento com Varanda',
    tipo: 'apartamento',
    status: 'disponivel',
    bairro: 'São Mateus',
    estacao: 'a 15 min do Terminal São Mateus (Corredor ABD)',
    quartos: 2,
    banheiros: 1,
    metragem: 52,
    aceitaPet: false,
    aluguel: 1600,
    condominio: 350,
    iptu: 55,
    descricaoBreve: 'Varanda integrada à sala, condomínio com salão de festas.',
    fotos: [
      'assets/imoveis/apto-03/1.jpg',
    ],
  },
];


/* ---------- 3. FUNÇÕES UTILITÁRIAS ---------- */

// Formata número para moeda brasileira sem casas decimais (ex.: 1800 -> "R$ 1.800")
function formatarMoeda(valor) {
  return valor.toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  });
}

// Usa scroll instantâneo (em vez de suave) para quem configurou redução de
// movimento no sistema operacional — acessibilidade.
function comportamentoScroll() {
  const prefereReducaoMovimento = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  return prefereReducaoMovimento ? 'auto' : 'smooth';
}

// Ícones em SVG (usam "currentColor" para herdar a cor do texto via CSS).
const ICONES = {
  pin: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 22s7-7.58 7-12a7 7 0 1 0-14 0c0 4.42 7 12 7 12Z"/><circle cx="12" cy="10" r="2.5"/></svg>',
  cama: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 18v-7a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v7"/><path d="M3 13h18"/><path d="M7 13V8a1 1 0 0 1 1-1h3a1 1 0 0 1 1 1v2"/><path d="M3 18v2M21 18v2"/></svg>',
  banheiro: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 2c3 4 6 7.5 6 11a6 6 0 1 1-12 0c0-3.5 3-7 6-11Z"/></svg>',
  area: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 8V3h5M21 8V3h-5M3 16v5h5M21 16v5h-5"/></svg>',
  pet: '<svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true"><circle cx="6" cy="10" r="2"/><circle cx="10" cy="6.5" r="2"/><circle cx="14" cy="6.5" r="2"/><circle cx="18" cy="10" r="2"/><path d="M12 13c-3 0-6 2-6 5 0 1.5 1.3 2.5 3 2 1-.3 2-1 3-1s2 .7 3 1c1.7.5 3-.5 3-2 0-3-3-5-6-5Z"/></svg>',
  whatsapp: '<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5.1-1.3A10 10 0 1 0 12 2Zm0 18a8 8 0 0 1-4.1-1.1l-.3-.2-2.8.7.8-2.7-.2-.3A8 8 0 1 1 12 20Zm4.4-5.6c-.2-.1-1.4-.7-1.6-.8-.2-.1-.4-.1-.6.1-.2.2-.6.8-.8 1-.1.2-.3.2-.5.1-1.3-.6-2.2-1.4-3-2.7-.1-.2-.1-.4.1-.5.2-.2.5-.5.6-.7.1-.2.1-.4 0-.6-.1-.2-.6-1.5-.8-2-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.5.1-.7.3-.2.2-.9.9-.9 2.2 0 1.3.9 2.6 1.1 2.8.1.2 1.8 2.8 4.4 3.8 2.1.8 2.5.6 3 .5.5-.1 1.4-.6 1.6-1.1.2-.5.2-1 .1-1.1-.1-.1-.2-.2-.4-.3Z"/></svg>',
  setaEsquerda: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 18l-6-6 6-6"/></svg>',
  setaDireita: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 18l6-6-6-6"/></svg>',
};


/* ---------- 4. RENDERIZAÇÃO DOS CARDS ---------- */

// Monta o link do WhatsApp já com a mensagem pré-definida contendo o ID do imóvel.
function montarLinkWhatsApp(imovel) {
  const mensagem = `Olá! Gostaria de agendar uma visita para o imóvel ID: ${imovel.id} (${imovel.titulo} - ${imovel.bairro}).`;
  return `https://wa.me/${WHATSAPP_NUMERO}?text=${encodeURIComponent(mensagem)}`;
}

// Gera o HTML de um card de imóvel a partir do objeto de dados.
// `indice` é usado só para escalonar a animação de entrada de cada card (efeito cascata).
function criarCardImovel(imovel, indice) {
  const total = imovel.aluguel + imovel.condominio + imovel.iptu;
  const temDetalhamento = imovel.condominio > 0 || imovel.iptu > 0;

  const statusClasse = imovel.status === 'disponivel' ? 'tag-disponivel' : 'tag-reservado';
  const statusTexto = imovel.status === 'disponivel' ? 'Disponível' : 'Reservado';
  const temMultiplasFotos = imovel.fotos.length > 1;

  const fotosHtml = imovel.fotos
    .map((src, indice) => `
      <img
        src="${src}"
        alt="Foto ${indice + 1} de ${imovel.fotos.length} do imóvel ${imovel.titulo}"
        class="carrossel-foto${indice === 0 ? ' carrossel-foto-ativa' : ''}"
        data-indice="${indice}"
        loading="lazy"
        onerror="this.onerror=null;this.src='assets/placeholder.svg';"
      >`)
    .join('');

  const indicadoresHtml = temMultiplasFotos
    ? imovel.fotos
        .map((_, indice) => `
          <button type="button" class="carrossel-indicador${indice === 0 ? ' carrossel-indicador-ativo' : ''}" data-indice="${indice}" aria-label="Ver foto ${indice + 1}"></button>`)
        .join('')
    : '';

  const setasHtml = temMultiplasFotos
    ? `
      <button type="button" class="carrossel-seta carrossel-seta-anterior" aria-label="Foto anterior">${ICONES.setaEsquerda}</button>
      <button type="button" class="carrossel-seta carrossel-seta-proxima" aria-label="Próxima foto">${ICONES.setaDireita}</button>
      <div class="carrossel-indicadores">${indicadoresHtml}</div>`
    : '';

  const detalhamentoHtml = temDetalhamento
    ? `<span class="card-preco-detalhe">Aluguel ${formatarMoeda(imovel.aluguel)}${imovel.condominio > 0 ? ` + Cond. ${formatarMoeda(imovel.condominio)}` : ''}${imovel.iptu > 0 ? ` + IPTU ${formatarMoeda(imovel.iptu)}` : ''}</span>`
    : '';

  return `
    <article id="${imovel.id}" class="card-imovel card-revelar" data-tipo="${imovel.tipo}" style="transition-delay: ${indice * 70}ms">
      <div class="carrossel">
        <div class="carrossel-fotos">${fotosHtml}</div>
        <span class="tag-status ${statusClasse}">${statusTexto}</span>
        ${setasHtml}
      </div>

      <div class="card-conteudo">
        <h3 class="card-titulo">${imovel.titulo}</h3>
        <p class="card-localizacao">${ICONES.pin}<span>${imovel.bairro} · ${imovel.estacao}</span></p>

        <ul class="card-ficha">
          <li>${ICONES.cama} ${imovel.quartos} ${imovel.quartos > 1 ? 'quartos' : 'quarto'}</li>
          <li>${ICONES.banheiro} ${imovel.banheiros} ${imovel.banheiros > 1 ? 'banheiros' : 'banheiro'}</li>
          <li>${ICONES.area} ${imovel.metragem} m²</li>
          <li>${ICONES.pet} ${imovel.aceitaPet ? 'Aceita pet' : 'Não aceita pet'}</li>
        </ul>

        <p class="card-descricao">${imovel.descricaoBreve}</p>

        <div class="card-preco">
          <span class="card-preco-total">${formatarMoeda(total)}<small>/mês</small></span>
          ${detalhamentoHtml}
        </div>

        <a class="btn btn-whatsapp btn-bloco" href="${montarLinkWhatsApp(imovel)}" target="_blank" rel="noopener">
          ${ICONES.whatsapp} Quero Visitar este Imóvel
        </a>
      </div>
    </article>
  `;
}

// Referências aos elementos do DOM usados em várias funções abaixo.
const gridImoveis = document.getElementById('grid-imoveis');
const mensagemVazia = document.getElementById('mensagem-vazia');

// Renderiza uma lista de imóveis dentro do grid. Recebe sempre um array
// (pode ser a lista completa, uma lista filtrada, ou um único imóvel).
function renderizarImoveis(lista, idParaDestacar) {
  if (lista.length === 0) {
    gridImoveis.innerHTML = '';
    mensagemVazia.hidden = false;
    return;
  }

  mensagemVazia.hidden = true;
  gridImoveis.innerHTML = lista.map((imovel, indice) => criarCardImovel(imovel, indice)).join('');

  if (idParaDestacar) {
    const cardDestacado = document.getElementById(idParaDestacar);
    if (cardDestacado) cardDestacado.classList.add('card-destaque');
  }

  observarCardsParaRevelar();
}

// Anima a entrada de cada card conforme ele aparece na tela ao rolar a página
// (efeito sutil, desativado automaticamente para quem prefere reduzir movimento).
const prefereReduzirMovimento = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const observadorRevelacao = new IntersectionObserver((entradas) => {
  entradas.forEach((entrada) => {
    if (entrada.isIntersecting) {
      entrada.target.classList.add('card-revelar-visivel');
      observadorRevelacao.unobserve(entrada.target);
    }
  });
}, { threshold: 0.15 });

function observarCardsParaRevelar() {
  const cards = gridImoveis.querySelectorAll('.card-revelar');
  // Sem suporte a IntersectionObserver (navegador muito antigo) ou com redução de
  // movimento ativada: mostra os cards direto, sem depender da animação de scroll.
  if (prefereReduzirMovimento || !('IntersectionObserver' in window)) {
    cards.forEach((card) => card.classList.add('card-revelar-visivel'));
    return;
  }
  cards.forEach((card) => observadorRevelacao.observe(card));
}


/* ---------- 5. CARROSSEL DE FOTOS ---------- */
// Usamos "delegação de eventos": um único listener no grid (que nunca é
// recriado) cuida dos cliques em qualquer carrossel, mesmo depois de o
// conteúdo dos cards ser substituído pelos filtros.

function irParaFoto(carrossel, indice) {
  carrossel.querySelectorAll('.carrossel-foto').forEach((foto) => {
    foto.classList.toggle('carrossel-foto-ativa', Number(foto.dataset.indice) === indice);
  });
  carrossel.querySelectorAll('.carrossel-indicador').forEach((bolinha) => {
    bolinha.classList.toggle('carrossel-indicador-ativo', Number(bolinha.dataset.indice) === indice);
  });
}

function navegarCarrossel(carrossel, direcao) {
  const fotos = [...carrossel.querySelectorAll('.carrossel-foto')];
  const indiceAtual = fotos.findIndex((foto) => foto.classList.contains('carrossel-foto-ativa'));
  const novoIndice = (indiceAtual + direcao + fotos.length) % fotos.length;
  irParaFoto(carrossel, novoIndice);
}

gridImoveis.addEventListener('click', (evento) => {
  const botaoProxima = evento.target.closest('.carrossel-seta-proxima');
  const botaoAnterior = evento.target.closest('.carrossel-seta-anterior');
  const indicador = evento.target.closest('.carrossel-indicador');

  if (botaoProxima) {
    navegarCarrossel(botaoProxima.closest('.carrossel'), 1);
  } else if (botaoAnterior) {
    navegarCarrossel(botaoAnterior.closest('.carrossel'), -1);
  } else if (indicador) {
    irParaFoto(indicador.closest('.carrossel'), Number(indicador.dataset.indice));
  }
});


/* ---------- 6. FILTROS (tipo, bairro, preço) ---------- */

const formFiltro = document.getElementById('form-filtro');
const seletorTipo = document.getElementById('filtro-tipo');
const seletorBairro = document.getElementById('filtro-bairro');
const seletorPreco = document.getElementById('filtro-preco');

// Preenche o <select> de bairros automaticamente com base nos imóveis
// cadastrados, para nunca ficar desatualizado em relação ao array `imoveis`.
function preencherFiltroBairros() {
  const bairrosUnicos = [...new Set(imoveis.map((imovel) => imovel.bairro))].sort();
  bairrosUnicos.forEach((bairro) => {
    const opcao = document.createElement('option');
    opcao.value = bairro;
    opcao.textContent = bairro;
    seletorBairro.appendChild(opcao);
  });
}

function obterImoveisFiltrados() {
  const tipo = seletorTipo.value;
  const bairro = seletorBairro.value;
  const faixaPreco = seletorPreco.value;

  return imoveis.filter((imovel) => {
    const total = imovel.aluguel + imovel.condominio + imovel.iptu;
    const passaTipo = tipo === 'todos' || imovel.tipo === tipo;
    const passaBairro = bairro === 'todos' || imovel.bairro === bairro;

    let passaPreco = true;
    if (faixaPreco !== 'todos') {
      const [minimo, maximo] = faixaPreco.split('-').map(Number);
      passaPreco = total >= minimo && total <= maximo;
    }

    return passaTipo && passaBairro && passaPreco;
  });
}

function aplicarFiltros(evento) {
  if (evento) evento.preventDefault();

  // Se o usuário decidir filtrar manualmente, saímos do modo "imóvel único"
  // do QR Code (caso esteja ativo) e voltamos para a navegação normal.
  encerrarModoImovelUnico();

  renderizarImoveis(obterImoveisFiltrados());
  document.getElementById('imoveis').scrollIntoView({ behavior: comportamentoScroll(), block: 'start' });
}

formFiltro.addEventListener('submit', aplicarFiltros);
seletorTipo.addEventListener('change', aplicarFiltros);
seletorBairro.addEventListener('change', aplicarFiltros);
seletorPreco.addEventListener('change', aplicarFiltros);


/* ---------- 7. LÓGICA DE QR CODE / PARÂMETRO DA URL ----------
   Esta é a parte usada pelas placas físicas nos imóveis. Cada placa tem um
   QR Code que aponta para algo como:
       https://seusite.com/?imovel=casa-01
   Quando a página carrega com esse parâmetro:
     - Mostramos APENAS o imóvel correspondente (em vez do catálogo inteiro);
     - Damos um destaque visual no card;
     - Rolamos a tela automaticamente até ele;
     - Exibimos um botão "Ver outros imóveis da região" para quem quiser
       voltar a navegar pelo catálogo completo.
   Se o ID do parâmetro não existir mais (ex.: imóvel já alugado e removido
   do array), mostramos o catálogo completo com um aviso, em vez de deixar
   a página em branco. */

const avisoQrcode = document.getElementById('aviso-qrcode');
const avisoQrcodeTitulo = document.getElementById('aviso-qrcode-titulo');
const avisoQrcodeTexto = document.getElementById('aviso-qrcode-texto');
const botaoVerOutros = document.getElementById('botao-ver-outros');
const barraCtaFixa = document.getElementById('barra-cta-fixa');

// Mostra a barra de CTA fixa no rodapé da tela (só aparece no celular, via CSS),
// para o botão "Quero Visitar" nunca sair de vista enquanto o visitante rola a página.
function mostrarBarraCtaFixa(imovel) {
  const total = imovel.aluguel + imovel.condominio + imovel.iptu;
  document.getElementById('barra-cta-titulo').textContent = imovel.titulo;
  document.getElementById('barra-cta-preco').textContent = `${formatarMoeda(total)}/mês`;
  document.getElementById('barra-cta-botao').href = montarLinkWhatsApp(imovel);
  barraCtaFixa.hidden = false;
  document.body.classList.add('tem-barra-cta-fixa');
}

function esconderBarraCtaFixa() {
  barraCtaFixa.hidden = true;
  document.body.classList.remove('tem-barra-cta-fixa');
}

// Remove o destaque do modo "imóvel único" e limpa o parâmetro da URL,
// sem recarregar a página (history.replaceState).
function encerrarModoImovelUnico() {
  avisoQrcode.hidden = true;
  esconderBarraCtaFixa();
  if (window.history.replaceState) {
    window.history.replaceState(null, '', window.location.pathname);
  }
}

function aplicarFiltroPorQueryParam() {
  const parametros = new URLSearchParams(window.location.search);
  const idImovel = parametros.get('imovel');

  // Sem parâmetro na URL: comportamento normal, mostra todo o catálogo.
  if (!idImovel) {
    renderizarImoveis(imoveis);
    return;
  }

  const imovelEncontrado = imoveis.find((imovel) => imovel.id === idImovel);

  // Parâmetro presente, mas o imóvel não existe (placa antiga, link errado,
  // imóvel já alugado e removido do array etc.) — mostramos tudo com aviso.
  if (!imovelEncontrado) {
    renderizarImoveis(imoveis);
    avisoQrcodeTitulo.textContent = 'Imóvel não encontrado';
    avisoQrcodeTexto.textContent = `Não encontramos o imóvel "${idImovel}". Ele pode já ter sido alugado ou o link estar desatualizado. Veja abaixo todos os imóveis disponíveis na região.`;
    botaoVerOutros.hidden = true; // já estamos mostrando todos, o botão seria redundante
    avisoQrcode.hidden = false;
    return;
  }

  // Caminho principal: usuário escaneou o QR Code de um imóvel válido.
  renderizarImoveis([imovelEncontrado], imovelEncontrado.id);
  avisoQrcodeTitulo.textContent = 'Você escaneou o QR Code deste imóvel';
  avisoQrcodeTexto.textContent = 'Confira os detalhes abaixo e fale com a gente para agendar uma visita.';
  botaoVerOutros.hidden = false;
  avisoQrcode.hidden = false;
  mostrarBarraCtaFixa(imovelEncontrado);

  // Aguarda o card ser inserido no DOM antes de rolar a tela até ele.
  requestAnimationFrame(() => {
    const card = document.getElementById(imovelEncontrado.id);
    if (card) card.scrollIntoView({ behavior: comportamentoScroll(), block: 'center' });
  });
}

botaoVerOutros.addEventListener('click', () => {
  encerrarModoImovelUnico();
  renderizarImoveis(imoveis);
  document.getElementById('imoveis').scrollIntoView({ behavior: comportamentoScroll(), block: 'start' });
});


/* ---------- 8. FORMULÁRIO DE CONTATO E MENU MOBILE ---------- */

// Define o link de WhatsApp do botão fixo no cabeçalho (mensagem genérica,
// sem ID de imóvel — usado por quem ainda não escolheu um imóvel específico).
function configurarLinkWhatsAppCabecalho() {
  const linkHeader = document.getElementById('link-whatsapp-header');
  const mensagem = 'Olá! Vim pelo site e gostaria de mais informações sobre os imóveis disponíveis.';
  linkHeader.href = `https://wa.me/${WHATSAPP_NUMERO}?text=${encodeURIComponent(mensagem)}`;
}

// Como não há servidor/backend neste site estático, o formulário de contato
// não "envia" para lugar nenhum sozinho: ele monta uma mensagem e abre o
// WhatsApp já preenchido, para o visitante só apertar "enviar".
function configurarFormularioContato() {
  const form = document.getElementById('form-contato');
  const status = document.getElementById('contato-status');

  form.addEventListener('submit', (evento) => {
    evento.preventDefault();

    const nome = document.getElementById('contato-nome').value.trim();
    const telefone = document.getElementById('contato-telefone').value.trim();
    const mensagemBusca = document.getElementById('contato-mensagem').value.trim();

    const texto = `Olá! Meu nome é ${nome} (${telefone}).` +
      (mensagemBusca ? ` Estou procurando: ${mensagemBusca}` : ' Gostaria de saber sobre novos imóveis disponíveis.');

    window.open(`https://wa.me/${WHATSAPP_NUMERO}?text=${encodeURIComponent(texto)}`, '_blank', 'noopener');

    status.hidden = false;
    status.textContent = 'Te redirecionamos para o WhatsApp! Se a janela não abriu, fale com a gente pelo botão no topo da página.';
    form.reset();
  });
}

// Abre/fecha o menu no celular e fecha automaticamente ao clicar em um link
// (evita o menu ficar aberto depois de navegar para outra seção).
function configurarMenuMobile() {
  const botaoMenu = document.getElementById('botao-menu');
  const menu = document.getElementById('menu-principal');

  botaoMenu.addEventListener('click', () => {
    const aberto = menu.classList.toggle('menu-aberto');
    botaoMenu.setAttribute('aria-expanded', String(aberto));
  });

  menu.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      menu.classList.remove('menu-aberto');
      botaoMenu.setAttribute('aria-expanded', 'false');
    });
  });
}


/* ---------- 9. INICIALIZAÇÃO ---------- */

document.addEventListener('DOMContentLoaded', () => {
  preencherFiltroBairros();
  aplicarFiltroPorQueryParam(); // decide se mostra o catálogo completo ou um único imóvel do QR Code
  configurarLinkWhatsAppCabecalho();
  configurarFormularioContato();
  configurarMenuMobile();

  document.getElementById('contagem-imoveis-selo').textContent = imoveis.length;
  document.getElementById('ano-atual').textContent = new Date().getFullYear();
});
