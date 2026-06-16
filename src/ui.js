// Gerenciamento de Interface, Eventos e Acessibilidade (UI)
import { celestialData } from './data.js';
import gsap from 'gsap';

// Estado global da Interface
export const uiState = {
  currentIdx: 0,
  isGuidedMode: true,
  reduceMotion: false,
  graphicsQuality: 'high', // 'high' ou 'low'
  callbacks: {
    onNavigate: null,     // Chamado quando o usuário solicita navegar para um índice
    onModeChange: null,   // Chamado ao alternar entre Livre e Guiado
    onQualityChange: null,// Chamado ao alternar qualidade gráfica
    onResetOverview: null // Chamado ao clicar no botão "Visão Geral"
  }
};

// --- INICIALIZAÇÃO DA INTERFACE ---

export function initUI(callbacks) {
  uiState.callbacks = { ...uiState.callbacks, ...callbacks };

  // Recuperar preferências salvas
  if (localStorage.getItem('reduceMotion') === 'true') {
    toggleReduceMotion(true);
  }
  if (localStorage.getItem('graphicsQuality') === 'low') {
    toggleGraphicsQuality('low');
  }

  generateSidebarLinks();
  generateScrollSections();
  setupEventListeners();
  
  // Renderizar o primeiro corpo (Entrada)
  renderActiveCard(0);
}

// 1. Geração Dinâmica da Barra Lateral de Navegação
function generateSidebarLinks() {
  const container = document.getElementById('sidebar-nav-links');
  if (!container) return;

  container.innerHTML = '';
  celestialData.forEach((body, idx) => {
    const btn = document.createElement('button');
    btn.className = `nav-btn ${idx === 0 ? 'active' : ''}`;
    btn.setAttribute('data-index', idx);
    btn.setAttribute('aria-label', `Navegar para ${body.name}`);

    // Determinar ícone/símbolo curto
    let symbol = '🪐';
    if (body.id === 'entrada') symbol = '🏠';
    else if (body.id === 'sol') symbol = '☀️';
    else if (body.id === 'lua') symbol = '🌙';
    else if (body.id === 'asteroides') symbol = '☄️';
    else if (body.id === 'encerramento') symbol = '🌌';

    btn.innerHTML = `
      <span class="nav-name">${body.name}</span>
      <span class="nav-symbol" aria-hidden="true">${symbol}</span>
    `;

    btn.addEventListener('click', () => {
      navigateToIndex(idx);
    });

    container.appendChild(btn);
  });
}

// 2. Geração Dinâmica de Seções de Espaçamento para ScrollTrigger
function generateScrollSections() {
  const container = document.getElementById('scroll-container');
  if (!container) return;

  container.innerHTML = '';
  celestialData.forEach((body, idx) => {
    const sec = document.createElement('section');
    sec.className = 'scroll-section';
    sec.id = `section-${body.id}`;
    sec.setAttribute('data-index', idx);
    
    // Adicionar marca de cabeçalho oculta para acessibilidade estrutural
    sec.innerHTML = `<h2 class="sr-only">${body.name}</h2>`;
    container.appendChild(sec);
  });
}

// 3. Atualizar Estado Ativo dos Elementos Visuais na UI
export function updateActiveUI(idx) {
  uiState.currentIdx = idx;
  
  // Atualizar botões da barra lateral
  const sidebarButtons = document.querySelectorAll('.nav-btn');
  sidebarButtons.forEach((btn, i) => {
    if (i === idx) {
      btn.classList.add('active');
      btn.setAttribute('aria-current', 'location');
    } else {
      btn.classList.remove('active');
      btn.removeAttribute('aria-current');
    }
  });

  // Atualizar contadores numéricos
  const currentStepSpan = document.getElementById('current-step-num');
  const totalStepsSpan = document.getElementById('total-steps-num');
  if (currentStepSpan) currentStepSpan.textContent = idx + 1;
  if (totalStepsSpan) totalStepsSpan.textContent = celestialData.length;

  // Renderizar o card daquele planeta
  renderActiveCard(idx);
}

// --- RENDERIZAÇÃO DOS CARDS FROSTED GLASS ---

function renderActiveCard(idx) {
  const activeCard = document.getElementById('active-card');
  if (!activeCard) return;

  const data = celestialData[idx];

  // Determinar cor de destaque do planeta para bordas e focos dinâmicos
  let accentColor = 'var(--border-focus)';
  if (data.id === 'sol') accentColor = 'var(--glow-sun)';
  else if (data.id === 'marte') accentColor = 'var(--glow-mars)';
  else if (data.id === 'terra' || data.id === 'lua') accentColor = 'var(--glow-earth)';
  else if (data.id === 'jupiter' || data.id === 'saturno') accentColor = 'var(--glow-gas)';
  else if (data.id === 'urano' || data.id === 'netuno') accentColor = 'var(--glow-ice)';

  // Definir cor de borda dinamicamente via JS inline
  activeCard.style.borderColor = accentColor;
  activeCard.style.boxShadow = `0 8px 32px 0 rgba(0, 0, 0, 0.5), inset 0 0 15px ${accentColor}1c`;

  // Remover a classe 'visible' para animar transição
  activeCard.classList.remove('visible');

  // Gerar HTML de acordo com a aba selecionada (Geral é padrão)
  const isSolarStop = data.id === 'sol';
  const isAsteroidsStop = data.id === 'asteroides';
  const hasMoons = data.moons && data.moons.length > 0;

  // Gerar abas disponíveis
  let tabsHTML = `
    <button class="tab-btn active" data-tab="geral">Geral</button>
    <button class="tab-btn" data-tab="compo">Composição</button>
    <button class="tab-btn" data-tab="curiosidades">Curiosidades</button>
  `;
  if (hasMoons) {
    tabsHTML += `<button class="tab-btn" data-tab="luas">Luas</button>`;
  }

  // Verificar se há interesse astrobiológico
  let astrobiologyHTML = '';
  if (data.habitability || (data.moons && data.moons.some(m => m.details.includes('Astrobiológico')))) {
    const isEarth = data.id === 'terra';
    const title = isEarth ? 'Equilíbrio Astrobiológico' : 'Potencial Astrobiológico';
    const text = isEarth 
      ? 'A Terra está perfeitamente posicionada na zona habitável, contendo os elementos fundamentais de carbono e água essenciais para a evolução biológica.'
      : (data.id === 'marte' 
        ? 'Marte abriga água congelada no subsolo e evidências geológicas estáveis de oceanos passados, sendo o principal candidato a buscas de fósseis bacterianos.'
        : 'Suas luas geladas ocultam oceanos subterrâneos líquidos aquecidos por forças de maré gigantes, fornecendo abrigo termal protegido contra a radiação.');

    astrobiologyHTML = `
      <div class="astrobiology-alert">
        <h4 class="astro-title" style="color: ${accentColor}">☣️ ${title}</h4>
        <p class="astro-text">${text}</p>
      </div>
    `;
  }

  // Preencher a estrutura do card
  activeCard.innerHTML = `
    <div class="card-header">
      <div class="planet-type" style="color: ${accentColor}">${data.type}</div>
      <h2 class="planet-title">${data.name}</h2>
      <p class="planet-intro">${data.tagline}</p>
    </div>

    <!-- Estatísticas Rápidas -->
    <div class="stats-grid">
      ${Object.entries(data.stats).map(([label, val]) => `
        <div class="stat-box">
          <div class="stat-label">${label}</div>
          <div class="stat-value">${val}</div>
        </div>
      `).join('')}
    </div>

    <!-- Abas -->
    <div class="card-tabs" role="tablist">
      ${tabsHTML}
    </div>

    <!-- Painéis de Conteúdo das Abas -->
    <div id="tab-pane-geral" class="tab-content-pane active" role="tabpanel">
      <p>${data.general}</p>
      ${astrobiologyHTML}
    </div>

    <div id="tab-pane-compo" class="tab-content-pane" role="tabpanel">
      <p><strong>Estrutura:</strong> ${data.composition || 'Não especificado nos arquivos do museu.'}</p>
      ${data.atmosphere ? `<p><strong>Atmosfera:</strong> ${data.atmosphere}</p>` : ''}
    </div>

    <div id="tab-pane-curiosidades" class="tab-content-pane" role="tabpanel">
      <ul>
        ${data.curiosities ? data.curiosities.map(curio => `<li>${curio}</li>`).join('') : '<li>Dados indisponíveis.</li>'}
      </ul>
      <h4 style="margin: 0.75rem 0 0.5rem 0; font-family: var(--font-display); font-size: 0.75rem; color: ${accentColor}">Missões Espaciais:</h4>
      <ul>
        ${data.missions ? data.missions.map(miss => `<li>${miss}</li>`).join('') : '<li>Sem missões oficiais cadastradas.</li>'}
      </ul>
    </div>

    ${hasMoons ? `
      <div id="tab-pane-luas" class="tab-content-pane" role="tabpanel">
        <h4 style="margin-bottom: 0.5rem; font-family: var(--font-display); font-size: 0.75rem;">Principais Satélites:</h4>
        ${data.moons.map(moon => `
          <div style="margin-bottom: 0.75rem; border-left: 2px solid ${accentColor}; padding-left: 0.5rem;">
            <strong style="color: ${accentColor}; font-size: 0.85rem;">${moon.name}</strong>
            <p style="font-size: 0.8rem; line-height: 1.4; margin-top: 0.15rem;">${moon.details}</p>
          </div>
        `).join('')}
      </div>
    ` : ''}
  `;

  // Forçar pequeno reflow e reativar visibilidade com animação GSAP
  setTimeout(() => {
    activeCard.classList.add('visible');
    
    // Configurar os cliques das abas geradas dinamicamente
    setupTabSwitching();
  }, 50);

  // Emitir anúncio falado para Leitores de Tela
  announceToScreenReader(`Exposição mostrando agora: ${data.name}. Tipo: ${data.type}.`);
}

// Configuração de Eventos de Alternância de Abas Internas do Card
function setupTabSwitching() {
  const tabs = document.querySelectorAll('.tab-btn');
  const panes = document.querySelectorAll('.tab-content-pane');

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      // Desativar todas as abas e painéis
      tabs.forEach(t => t.classList.remove('active'));
      panes.forEach(p => p.classList.remove('active'));

      // Ativar aba clicada
      tab.classList.add('active');
      const targetPaneId = `tab-pane-${tab.getAttribute('data-tab')}`;
      const targetPane = document.getElementById(targetPaneId);
      if (targetPane) targetPane.classList.add('active');
    });
  });
}

// --- CONTROLES DE NAVEGAÇÃO E EVENTOS DO MOUSE/TECLADO ---

function setupEventListeners() {
  // Botões de Próximo e Anterior
  const btnNext = document.getElementById('btn-next');
  const btnPrev = document.getElementById('btn-prev');

  if (btnNext) {
    btnNext.addEventListener('click', () => {
      const nextIdx = Math.min(celestialData.length - 1, uiState.currentIdx + 1);
      navigateToIndex(nextIdx);
    });
  }

  if (btnPrev) {
    btnPrev.addEventListener('click', () => {
      const prevIdx = Math.max(0, uiState.currentIdx - 1);
      navigateToIndex(prevIdx);
    });
  }

  // Teclado (Setas para Direita/Esquerda/Cima/Baixo)
  window.addEventListener('keydown', (e) => {
    // Ignorar se o usuário estiver digitando em campos de input (caso houvesse)
    if (document.activeElement.tagName === 'INPUT' || document.activeElement.tagName === 'TEXTAREA') return;

    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
      e.preventDefault();
      const nextIdx = Math.min(celestialData.length - 1, uiState.currentIdx + 1);
      navigateToIndex(nextIdx);
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
      e.preventDefault();
      const prevIdx = Math.max(0, uiState.currentIdx - 1);
      navigateToIndex(prevIdx);
    }
  });

  // Botões de Alternância de Modo (Livre vs Guiado)
  const btnGuided = document.getElementById('btn-mode-guided');
  const btnFree = document.getElementById('btn-mode-free');

  if (btnGuided && btnFree) {
    btnGuided.addEventListener('click', () => toggleMode(true));
    btnFree.addEventListener('click', () => toggleMode(false));
  }

  // Botão de Reset/Visão Geral
  const btnOverview = document.getElementById('btn-reset-overview');
  if (btnOverview) {
    btnOverview.addEventListener('click', () => {
      if (uiState.callbacks.onResetOverview) {
        uiState.callbacks.onResetOverview();
      }
    });
  }

  // Configurações de Acessibilidade
  const btnReduceMotion = document.getElementById('btn-reduce-motion');
  if (btnReduceMotion) {
    btnReduceMotion.addEventListener('click', () => {
      const active = btnReduceMotion.getAttribute('aria-pressed') === 'true';
      toggleReduceMotion(!active);
    });
  }

  const btnQuality = document.getElementById('btn-quality');
  if (btnQuality) {
    btnQuality.addEventListener('click', () => {
      const isHigh = uiState.graphicsQuality === 'high';
      toggleGraphicsQuality(isHigh ? 'low' : 'high');
    });
  }

  // Modal de Ajuda
  const btnHelp = document.getElementById('btn-help');
  const btnCloseHelp = document.getElementById('btn-close-help');
  const helpModal = document.getElementById('help-modal');

  if (btnHelp && helpModal) {
    btnHelp.addEventListener('click', () => {
      helpModal.style.display = 'flex';
      btnCloseHelp.focus(); // Mover o foco para o botão interno
    });
  }

  if (btnCloseHelp && helpModal) {
    btnCloseHelp.addEventListener('click', () => {
      helpModal.style.display = 'none';
      btnHelp.focus(); // Retornar foco
    });
  }
}

// 4. Executar Navegação Indexada
function navigateToIndex(idx) {
  if (uiState.callbacks.onNavigate) {
    uiState.callbacks.onNavigate(idx);
  }
}

// 5. Alternar Modos de Câmera
export function toggleMode(isGuided) {
  uiState.isGuidedMode = isGuided;

  const btnGuided = document.getElementById('btn-mode-guided');
  const btnFree = document.getElementById('btn-mode-free');

  if (isGuided) {
    btnGuided.classList.add('active');
    btnGuided.setAttribute('aria-checked', 'true');
    btnFree.classList.remove('active');
    btnFree.setAttribute('aria-checked', 'false');
    
    // Ocultar barras de navegação interna ou indicar estado guiado
    document.body.classList.remove('free-mode-active');
  } else {
    btnGuided.classList.remove('active');
    btnGuided.setAttribute('aria-checked', 'false');
    btnFree.classList.add('active');
    btnFree.setAttribute('aria-checked', 'true');
    
    // Ativar classes auxiliares na UI
    document.body.classList.add('free-mode-active');
  }

  if (uiState.callbacks.onModeChange) {
    uiState.callbacks.onModeChange(isGuided);
  }
}

// 6. Configurar Modo de Movimento Reduzido (Acessibilidade)
function toggleReduceMotion(active) {
  uiState.reduceMotion = active;
  localStorage.setItem('reduceMotion', active);
  
  const btn = document.getElementById('btn-reduce-motion');
  if (btn) {
    btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    btn.querySelector('.btn-text').textContent = active ? 'Sem Movimento' : 'Movimento';
  }

  announceToScreenReader(active ? "Animações de câmera desativadas." : "Animações de câmera reativadas.");
}

// 7. Alternar Qualidade Gráfica
function toggleGraphicsQuality(quality) {
  uiState.graphicsQuality = quality;
  localStorage.setItem('graphicsQuality', quality);
  
  const btn = document.getElementById('btn-quality');
  if (btn) {
    btn.setAttribute('aria-label', `Qualidade Gráfica: ${quality === 'high' ? 'Alta' : 'Baixa'}`);
    btn.querySelector('.btn-text').textContent = `Gráficos: ${quality === 'high' ? 'Altos' : 'Mínimos'}`;
  }

  if (uiState.callbacks.onQualityChange) {
    uiState.callbacks.onQualityChange(quality);
  }

  announceToScreenReader(`Qualidade dos gráficos alterada para ${quality === 'high' ? 'alta' : 'baixa'}.`);
}

// --- ACESSIBILIDADE E ANÚNCIOS FALADOS ---

function announceToScreenReader(message) {
  const announcer = document.getElementById('sr-announcer');
  if (announcer) {
    announcer.textContent = message;
  }
}
