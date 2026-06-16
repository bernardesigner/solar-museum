// Motor 3D Principal, Spline e Integração GSAP ScrollTrigger
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { celestialData } from './data.js';
import {
  createStarfield,
  createSun,
  createPlanet,
  createAsteroidBelt,
  createOrbitLine,
  updateCelestialBodies,
  animatedObjects
} from './celestial.js';
import { initUI, updateActiveUI, toggleMode, uiState } from './ui.js';

// Registrar Plugin do GSAP
gsap.registerPlugin(ScrollTrigger);

// --- VARIÁVEIS DO MOTOR 3D ---
let canvas, renderer, scene, camera, controls;
let starfieldMesh, sunGroup, asteroidBeltMesh;
const planetMeshes = {}; // Guardar referências dos grupos de planetas

// Interpolação de Câmera (Lerp) para movimentos suaves
const cameraPosVal = new THREE.Vector3();
const cameraLookTargetVal = new THREE.Vector3();
const currentLookTarget = new THREE.Vector3();
let scrollTriggerInstance;

// --- CONFIGURAÇÃO DE COORDENADAS DO SISTEMA SOLAR ---
// NOTA: Escala e distâncias adaptadas pedagogicamente para visualização incrível
const spaceConfig = [
  { id: "entrada",      px: 160, pz: 0,   cx: 0,   cy: 380, cz: 720,  tx: 160, ty: 0, tz: 0 },
  { id: "sol",          px: 0,   pz: 0,   cx: -85, cy: 35,  cz: 95,   tx: 0,   ty: 0, tz: 0 },
  { id: "mercurio",     px: 80,  pz: 25,  cx: 82,  cy: 5,   cz: 40,   tx: 80,  ty: 0, tz: 25 },
  { id: "venus",        px: 130, pz: -40, cx: 122, cy: 7,   cz: -15,  tx: 130, ty: 0, tz: -40 },
  { id: "terra",        px: 190, pz: 55,  cx: 178, cy: 9,   cz: 80,   tx: 190, ty: 0, tz: 55 },
  { id: "lua",          px: 206, pz: 60,  cx: 202, cy: 3,   cz: 70,   tx: 206, ty: 0, tz: 60 }, // Lua focada
  { id: "marte",        px: 250, pz: -50, cx: 242, cy: 7,   cz: -28,  tx: 250, ty: 0, tz: -50 },
  { id: "asteroides",   px: 280, pz: 0,   cx: 290, cy: 15,  cz: 20,   tx: 275, ty: 0, tz: -20 }, // Câmera acima do cinturão
  { id: "jupiter",      px: 390, pz: 90,  cx: 345, cy: 25,  cz: 155,  tx: 390, ty: 0, tz: 90 },
  { id: "saturno",      px: 530, pz: -110,cx: 480, cy: 38,  cz: -50,  tx: 530, ty: 0, tz: -110 },
  { id: "urano",        px: 670, pz: 75,  cx: 640, cy: 20,  cz: 120,  tx: 670, ty: 0, tz: 75 },
  { id: "netuno",       px: 800, pz: -85, cx: 765, cy: 18,  cz: -35,  tx: 800, ty: 0, tz: -85 },
  { id: "plutao",       px: 910, pz: 45,  cx: 896, cy: 5,   cz: 70,   tx: 910, ty: 0, tz: 45 },
  { id: "encerramento",  px: 400, pz: 0,   cx: 200, cy: 550, cz: 950,  tx: 400, ty: 0, tz: 0 }
];

// Curvas Spline para Posição de Câmera e Alvos LookAt
let cameraPathSpline;
let lookAtPathSpline;

// --- CRIAÇÃO DOS OBJETOS E DEFINIÇÕES ---

function initEngine() {
  canvas = document.getElementById('webgl-canvas');
  
  // Criar Renderizador WebGL de Alta Performance
  renderer = new THREE.WebGLRenderer({
    canvas: canvas,
    antialias: true,
    alpha: false,
    powerPreference: "high-performance"
  });
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2)); // Limitar a 2 para performance em telas Retina
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.0;

  // Cena Principal
  scene = new THREE.Scene();
  scene.fog = new THREE.FogExp2(0x03030b, 0.0007); // Neblina cósmica para profundidade

  // Câmera Principal
  camera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 1, 6000);
  
  // Definir posições iniciais dos splines baseadas nas coordenadas
  const camPoints = spaceConfig.map(c => new THREE.Vector3(c.cx, c.cy, c.cz));
  const lookPoints = spaceConfig.map(c => new THREE.Vector3(c.tx, c.ty, c.tz));

  cameraPathSpline = new THREE.CatmullRomCurve3(camPoints, false, 'centripetal');
  lookAtPathSpline = new THREE.CatmullRomCurve3(lookPoints, false, 'centripetal');

  // Definir ponto inicial da câmera
  camera.position.copy(camPoints[0]);
  cameraPosVal.copy(camPoints[0]);
  cameraLookTargetVal.copy(lookPoints[0]);
  currentLookTarget.copy(lookPoints[0]);
  camera.lookAt(currentLookTarget);

  // OrbitControls para Modo Livre de Exploração
  controls = new OrbitControls(camera, renderer.domElement);
  controls.enableDamping = true;
  controls.dampingFactor = 0.05;
  controls.maxDistance = 600;
  controls.minDistance = 10;
  controls.enabled = false; // Começa desativado (Modo Guiado)

  // 1. Criar Fundo Estelar
  starfieldMesh = createStarfield(scene, uiState.graphicsQuality === 'high' ? 4000 : 1500);

  // 2. Criar Sol centralizador de luz
  sunGroup = createSun(scene);

  // 3. Criar Planetas e Luas
  buildPlanetarySystem();

  // 4. Criar Cinturão de Asteroides
  asteroidBeltMesh = createAsteroidBelt(scene, uiState.graphicsQuality === 'high' ? 1200 : 500);

  // 5. Linhas de Órbitas Translúcidas para Visualização Científica
  spaceConfig.forEach(cfg => {
    if (cfg.id !== 'entrada' && cfg.id !== 'sol' && cfg.id !== 'asteroides' && cfg.id !== 'encerramento' && cfg.id !== 'lua') {
      const radius = Math.sqrt(cfg.px * cfg.px + cfg.pz * cfg.pz);
      createOrbitLine(scene, radius);
    }
  });

  // Redimensionamento de Janela
  window.addEventListener('resize', onWindowResize);
}

// Construtor dos Corpos Celestes baseados em Dados
function buildPlanetarySystem() {
  const planetsConfig = [
    { id: "mercurio", radius: 3.5,  x: 80,  z: 25,  rotationSpeed: 0.004 },
    { id: "venus",    radius: 7.2,  x: 130, z: -40, rotationSpeed: 0.002, hasAtmosphere: true, atmosphereColor: '#ffdca0' },
    { id: "terra",    radius: 7.8,  x: 190, z: 55,  rotationSpeed: 0.005, hasAtmosphere: true, atmosphereColor: '#00d2ff',
      moons: [
        { id: "lua", radius: 1.8, orbitRadius: 18, speed: 0.015 }
      ]
    },
    { id: "marte",    radius: 4.8,  x: 250, z: -50, rotationSpeed: 0.004, hasAtmosphere: true, atmosphereColor: '#e06030',
      moons: [
        { id: "fobos",  radius: 0.45, orbitRadius: 8,  speed: 0.025 },
        { id: "deimos", radius: 0.3,  orbitRadius: 11, speed: 0.012 }
      ]
    },
    { id: "jupiter",  radius: 20.0, x: 390, z: 90,  rotationSpeed: 0.01, hasAtmosphere: true, atmosphereColor: '#e0a96d',
      moons: [
        { id: "io",       radius: 2.1, orbitRadius: 32, speed: 0.014 },
        { id: "europa",   radius: 1.9, orbitRadius: 40, speed: 0.010 },
        { id: "ganimedes",radius: 2.7, orbitRadius: 49, speed: 0.007 },
        { id: "calisto",  radius: 2.5, orbitRadius: 58, speed: 0.004 }
      ]
    },
    { id: "saturno",  radius: 16.5, x: 530, z: -110,rotationSpeed: 0.008, hasAtmosphere: true, atmosphereColor: '#cca870', hasRings: true,
      ringColors: ['rgba(223,192,152,1.0)', 'rgba(191,160,117,1.0)', 'rgba(140,110,80,1.0)'], ringTilt: 0.15,
      moons: [
        { id: "encelado", radius: 1.1, orbitRadius: 28, speed: 0.012 },
        { id: "tita",      radius: 2.8, orbitRadius: 38, speed: 0.006 }
      ]
    },
    { id: "urano",    radius: 10.0, x: 670, z: 75,  rotationSpeed: 0.007, hasAtmosphere: true, atmosphereColor: '#a5ebf5', hasRings: true,
      ringColors: ['rgba(165,235,245,1.0)'], ringTilt: 0.8,
      moons: [
        { id: "miranda",  radius: 1.2, orbitRadius: 18, speed: 0.014 }
      ]
    },
    { id: "netuno",   radius: 9.6,  x: 800, z: -85, rotationSpeed: 0.007, hasAtmosphere: true, atmosphereColor: '#2752bd', hasRings: true,
      ringColors: ['rgba(39,82,189,1.0)'], ringTilt: 0.3,
      moons: [
        { id: "tritao",   radius: 1.8, orbitRadius: 20, speed: 0.009 }
      ]
    },
    { id: "plutao",   radius: 2.0,  x: 910, z: 45,  rotationSpeed: 0.002,
      moons: [
        { id: "caronte",  radius: 0.95, orbitRadius: 5.5, speed: 0.018 }
      ]
    }
  ];

  planetsConfig.forEach(cfg => {
    const group = createPlanet(scene, cfg);
    planetMeshes[cfg.id] = group;
  });
}

// --- LINKAGEM DO GSAP SCROLLTRIGGER ---

function setupScrollTrigger() {
  // Configurar timeline do GSAP acoplada ao scroll do body
  scrollTriggerInstance = ScrollTrigger.create({
    trigger: '#scroll-container',
    start: 'top top',
    end: 'bottom bottom',
    scrub: 1.2, // Scrub com leve amortecimento próprio para fluidez
    onUpdate: (self) => {
      // Se não estamos no modo guiado, não atualizamos a câmera via scroll
      if (!uiState.isGuidedMode) return;

      const progress = self.progress;
      
      // Obter novas posições da câmera e lookAt ao longo dos caminhos spline
      cameraPathSpline.getPointAt(progress, cameraPosVal);
      lookAtPathSpline.getPointAt(progress, cameraLookTargetVal);

      // Calcular o índice ativo baseado no progresso
      const totalStops = spaceConfig.length;
      const calculatedIdx = Math.min(totalStops - 1, Math.floor(progress * (totalStops - 0.001)));

      if (calculatedIdx !== uiState.currentIdx) {
        updateActiveUI(calculatedIdx);
      }
    }
  });
}

// Navegar para um índice específico (acionado por cliques ou setas)
function handleNavigateToIndex(idx) {
  if (uiState.isGuidedMode) {
    const totalStops = spaceConfig.length;
    const progressTarget = idx / (totalStops - 1);
    
    // Se a acessibilidade 'reduceMotion' estiver ativada, cortamos imediatamente
    if (uiState.reduceMotion) {
      scrollTriggerInstance.scroll(progressTarget * (document.documentElement.scrollHeight - window.innerHeight));
      camera.position.copy(cameraPathSpline.getPointAt(progressTarget));
      currentLookTarget.copy(lookAtPathSpline.getPointAt(progressTarget));
      camera.lookAt(currentLookTarget);
      updateActiveUI(idx);
    } else {
      // Caso contrário, fazemos um tween suave da barra de rolagem
      const scrollObj = { y: window.scrollY };
      gsap.to(scrollObj, {
        y: progressTarget * (document.documentElement.scrollHeight - window.innerHeight),
        duration: 2.0,
        ease: 'power3.inOut',
        onUpdate: () => {
          window.scrollTo(0, scrollObj.y);
        }
      });
    }
  } else {
    // Se estamos no modo livre, voamos a câmera suavemente até o planeta
    focusCameraOnPlanet(idx);
  }
}

// Focar câmera no planeta durante o Modo Livre
function focusCameraOnPlanet(idx) {
  const cfg = spaceConfig[idx];
  
  // Pegar posição real do planeta
  const planetPos = new THREE.Vector3(cfg.px, 0, cfg.pz);
  
  // No caso da Lua
  if (cfg.id === 'lua') {
    planetPos.set(spaceConfig[5].px, 0, spaceConfig[5].pz);
  }

  // Desativar controles temporariamente durante o voo da câmera
  controls.enabled = false;

  const flyTime = uiState.reduceMotion ? 0 : 1.8;
  
  gsap.to(camera.position, {
    x: cfg.cx,
    y: cfg.cy,
    z: cfg.cz,
    duration: flyTime,
    ease: 'power2.inOut',
    onUpdate: () => {
      camera.lookAt(planetPos);
    },
    onComplete: () => {
      // Atualizar o target do controle de órbita para o planeta
      controls.target.copy(planetPos);
      controls.enabled = true;
      updateActiveUI(idx);
    }
  });
}

// Alternar Modo de Navegação (Guiado vs Livre)
function handleModeChange(isGuided) {
  if (isGuided) {
    // Desativar OrbitControls e reatar ao spline
    controls.enabled = false;

    // Tween suave de volta ao trilho spline correspondente ao scroll atual
    const currentScrollProg = scrollTriggerInstance.progress;
    cameraPathSpline.getPointAt(currentScrollProg, cameraPosVal);
    lookAtPathSpline.getPointAt(currentScrollProg, cameraLookTargetVal);

    const transitionTime = uiState.reduceMotion ? 0 : 1.5;

    gsap.to(camera.position, {
      x: cameraPosVal.x,
      y: cameraPosVal.y,
      z: cameraPosVal.z,
      duration: transitionTime,
      ease: 'power2.inOut'
    });

    gsap.to(currentLookTarget, {
      x: cameraLookTargetVal.x,
      y: cameraLookTargetVal.y,
      z: cameraLookTargetVal.z,
      duration: transitionTime,
      ease: 'power2.inOut',
      onUpdate: () => {
        camera.lookAt(currentLookTarget);
      }
    });
  } else {
    // Habilitar controles orbitais centralizados no corpo atual
    const activeCfg = spaceConfig[uiState.currentIdx];
    const planetPos = new THREE.Vector3(activeCfg.px, 0, activeCfg.pz);
    
    controls.target.copy(planetPos);
    controls.enabled = true;
  }
}

// Resetar para Visão Geral
function handleResetOverview() {
  // Se não estiver no guiado, retornar
  toggleMode(true);
  
  // Rolar para a seção 0 (Entrada) ou seção final dependendo da preferência. Rolar para o topo (Entrada) é ótimo
  const scrollObj = { y: window.scrollY };
  gsap.to(scrollObj, {
    y: 0,
    duration: uiState.reduceMotion ? 0 : 2.5,
    ease: 'power3.inOut',
    onUpdate: () => {
      window.scrollTo(0, scrollObj.y);
    }
  });
}

// Alternar Qualidade Gráfica de Forma Dinâmica
function handleQualityChange(quality) {
  // Ajustar contagem de estrelas deletando e recriando
  scene.remove(starfieldMesh);
  starfieldMesh = createStarfield(scene, quality === 'high' ? 4000 : 1200);

  // Ajustar visibilidade de atmosferas
  scene.traverse(node => {
    if (node.name.includes('_mesh') === false && node.material && node.material.vertexShader) {
      // É um shader de atmosfera/glow
      node.visible = quality === 'high';
    }
  });

  // Ajustar nuvens da terra
  animatedObjects.forEach(obj => {
    if (obj.type === 'clouds') {
      obj.mesh.visible = quality === 'high';
    }
  });
}

// --- LOOP DE RENDERIZAÇÃO E ANIMAÇÃO ---

function animate(time) {
  requestAnimationFrame(animate);

  // Atualizar órbitas, rotações de planetas e flares solares
  // Se qualidade gráfica for baixa, podemos travar atualizações de partículas pesadas
  const skipFlares = uiState.graphicsQuality === 'low';
  
  updateCelestialBodies(time);

  // Modo de Câmera
  if (uiState.isGuidedMode) {
    // Lerp suave para suavizar o scrub do scroll
    camera.position.lerp(cameraPosVal, 0.06);
    currentLookTarget.lerp(cameraLookTargetVal, 0.06);
    camera.lookAt(currentLookTarget);
  } else {
    // OrbitControls conduz o movimento da câmera
    controls.update();
  }

  renderer.render(scene, camera);
}

// Tratador de Redimensionamento
function onWindowResize() {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
}

// --- FLUXO DE INICIALIZAÇÃO INICIAL COM LOADING BAR ---

window.addEventListener('DOMContentLoaded', () => {
  const loader = document.getElementById('loader');
  const loaderBar = document.getElementById('loader-bar');
  const loaderPercent = document.getElementById('loader-percentage');

  // Inicializar o motor 3D
  initEngine();
  
  // Inicializar a Interface
  initUI({
    onNavigate: handleNavigateToIndex,
    onModeChange: handleModeChange,
    onQualityChange: handleQualityChange,
    onResetOverview: handleResetOverview
  });

  setupScrollTrigger();

  // Simulação acelerada de carregamento dos shaders e texturas procedurais
  let progress = 0;
  const interval = setInterval(() => {
    progress += Math.floor(Math.random() * 12) + 5;
    if (progress >= 100) {
      progress = 100;
      clearInterval(interval);
      
      // Finalizar carregamento
      setTimeout(() => {
        loader.classList.add('fade-out');
        
        // Pequena animação inicial de entrada da câmera
        const startPoint = spaceConfig[0];
        camera.position.set(startPoint.cx, startPoint.cy + 200, startPoint.cz + 200);
        cameraPosVal.set(startPoint.cx, startPoint.cy, startPoint.cz);
        
        gsap.to(camera.position, {
          x: startPoint.cx,
          y: startPoint.cy,
          z: startPoint.cz,
          duration: 3.5,
          ease: 'power2.out'
        });
      }, 500);
    }
    
    if (loaderBar) loaderBar.style.width = `${progress}%`;
    if (loaderPercent) loaderPercent.textContent = `${progress}%`;
  }, 50);

  // Iniciar loop de animação
  requestAnimationFrame(animate);
});
