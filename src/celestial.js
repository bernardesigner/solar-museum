// Gerenciamento e Geração de Corpos Celestes 3D com Texturas Procedurais
import * as THREE from 'three';

// --- SHADERS CUSTOMIZADOS PARA GLOW E ATMOSFERA ---

// Shader de Vértice para Efeito Fresnel (Glow)
const glowVertexShader = `
  varying vec3 vNormal;
  varying vec3 vViewPosition;
  void main() {
    vNormal = normalize(normalMatrix * normal);
    vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
    vViewPosition = -mvPosition.xyz;
    gl_Position = projectionMatrix * mvPosition;
  }
`;

// Shader de Fragmento para Efeito Fresnel
const glowFragmentShader = `
  varying vec3 vNormal;
  varying vec3 vViewPosition;
  uniform vec3 glowColor;
  uniform float coefficient;
  uniform float power;
  void main() {
    vec3 normal = normalize(vNormal);
    vec3 viewDir = normalize(vViewPosition);
    float intensity = pow(coefficient - dot(normal, viewDir), power);
    gl_FragColor = vec4(glowColor, intensity);
  }
`;

// --- GERADORES DE TEXTURAS PROCEDURAIS VIA HTML5 CANVAS ---

// Textura de Ruído/Crateras (Mercúrio, Lua, Plutão)
function createCrateredTexture(baseColor, detailColor, craterCount = 40) {
  const size = 512;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');

  // Preenchimento de base
  ctx.fillStyle = baseColor;
  ctx.fillRect(0, 0, size, size);

  // Adicionar variação sutil de ruído no fundo
  for (let i = 0; i < size * 5; i++) {
    const x = Math.random() * size;
    const y = Math.random() * size;
    const r = Math.random() * 2;
    ctx.fillStyle = Math.random() > 0.5 ? 'rgba(255,255,255,0.03)' : 'rgba(0,0,0,0.08)';
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }

  // Desenhar crateras (sombra preta e borda branca de relevo)
  for (let i = 0; i < craterCount; i++) {
    const cx = Math.random() * size;
    const cy = Math.random() * size;
    const cr = 4 + Math.random() * 25;

    // Sombra interna da cratera
    ctx.fillStyle = 'rgba(0, 0, 0, 0.25)';
    ctx.beginPath();
    ctx.arc(cx, cy, cr, 0, Math.PI * 2);
    ctx.fill();

    // Borda iluminada (relevo)
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.12)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.arc(cx - cr*0.1, cy - cr*0.1, cr, Math.PI * 0.75, Math.PI * 1.75);
    ctx.stroke();

    // Borda escura (sombra projetada)
    ctx.strokeStyle = 'rgba(0, 0, 0, 0.3)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.arc(cx + cr*0.1, cy + cr*0.1, cr, Math.PI * 1.75, Math.PI * 0.75);
    ctx.stroke();
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

// Textura do Sol (Erupções de energia)
function createSunTexture() {
  const size = 1024;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');

  // Gradiente radial base
  const grad = ctx.createRadialGradient(size/2, size/2, 0, size/2, size/2, size/2);
  grad.addColorStop(0, '#ffffff');
  grad.addColorStop(0.2, '#ffea00');
  grad.addColorStop(0.5, '#ff8000');
  grad.addColorStop(0.8, '#e63900');
  grad.addColorStop(1.0, '#330000');
  
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);

  // Adicionar turbulência solar (manchas e fluxos)
  for (let i = 0; i < 200; i++) {
    const x = Math.random() * size;
    const y = Math.random() * size;
    const w = 20 + Math.random() * 80;
    const h = 5 + Math.random() * 20;
    const angle = Math.random() * Math.PI * 2;

    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(angle);
    ctx.fillStyle = Math.random() > 0.4 ? 'rgba(255, 255, 200, 0.08)' : 'rgba(50, 0, 0, 0.25)';
    ctx.beginPath();
    ctx.ellipse(0, 0, w, h, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

// Textura de Gigante Gasoso (Faixas atmosféricas - Júpiter/Saturno)
function createGasBandedTexture(colors, spotDetails = null) {
  const size = 1024;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');

  // Criar faixas verticais (que se tornam horizontais na esfera)
  let currentY = 0;
  while (currentY < size) {
    const bandHeight = 10 + Math.random() * 60;
    const color = colors[Math.floor(Math.random() * colors.length)];
    
    // Gradiente sutil entre faixas
    const grad = ctx.createLinearGradient(0, currentY, 0, currentY + bandHeight);
    grad.addColorStop(0, color);
    grad.addColorStop(0.5, color);
    grad.addColorStop(1, colors[Math.floor(Math.random() * colors.length)]);

    ctx.fillStyle = grad;
    ctx.fillRect(0, currentY, size, bandHeight);
    currentY += bandHeight;
  }

  // Ondas e turbulência nas bordas das faixas
  for (let j = 0; j < 15; j++) {
    const y = Math.random() * size;
    ctx.fillStyle = 'rgba(0,0,0,0.06)';
    ctx.beginPath();
    ctx.moveTo(0, y);
    for (let x = 0; x <= size; x += 20) {
      const offset = Math.sin(x * 0.05 + j) * 15;
      ctx.lineTo(x, y + offset);
    }
    ctx.lineTo(size, size);
    ctx.lineTo(0, size);
    ctx.fill();
  }

  // Detalhes especiais como a Grande Mancha Vermelha (Jupiter)
  if (spotDetails) {
    const { x, y, rx, ry, color } = spotDetails;
    const gradSpot = ctx.createRadialGradient(x, y, 0, x, y, rx);
    gradSpot.addColorStop(0, color);
    gradSpot.addColorStop(0.7, '#661b00');
    gradSpot.addColorStop(1, 'transparent');

    ctx.fillStyle = gradSpot;
    ctx.beginPath();
    ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

// Textura da Terra (Oceanos, continentes e calotas polares)
function createEarthTexture() {
  const size = 1024;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');

  // 1. Oceanos (Base azul escuro profundo)
  ctx.fillStyle = '#0b2347';
  ctx.fillRect(0, 0, size, size);

  // Variação de profundidade oceânica
  const oceanGrad = ctx.createRadialGradient(size/2, size/2, 100, size/2, size/2, size/2);
  oceanGrad.addColorStop(0, '#0f3162');
  oceanGrad.addColorStop(1, '#051226');
  ctx.fillStyle = oceanGrad;
  ctx.fillRect(0, 0, size, size);

  // 2. Desenhar continentes procedurais (Ilhas e massas terrestres)
  ctx.fillStyle = '#1c5a24'; // Verde floresta
  
  // Gerador de formas terrestres orgânicas usando blocos interconectados
  const drawContinent = (cx, cy, radius, parts) => {
    ctx.beginPath();
    let x = cx;
    let y = cy;
    ctx.moveTo(x, y);
    
    for (let i = 0; i < parts; i++) {
      const angle = (i / parts) * Math.PI * 2;
      const noise = radius * (0.6 + Math.random() * 0.8);
      const px = cx + Math.cos(angle) * noise;
      const py = cy + Math.sin(angle) * noise;
      ctx.lineTo(px, py);
    }
    ctx.closePath();
    ctx.fill();
  };

  // Américas
  ctx.fillStyle = '#2d5a27';
  drawContinent(300, 500, 150, 24);
  drawContinent(250, 700, 120, 20);
  
  // África e Europa
  ctx.fillStyle = '#4b6a2f'; // Mais seco/marrom
  drawContinent(600, 480, 160, 26);
  ctx.fillStyle = '#1e5c1e';
  drawContinent(620, 300, 100, 18);
  
  // Ásia e Oceania
  ctx.fillStyle = '#28581e';
  drawContinent(850, 350, 180, 30);
  drawContinent(900, 700, 80, 15);

  // 3. Calotas Polares (Brancas)
  ctx.fillStyle = '#ffffff';
  // Polo Norte
  ctx.fillRect(0, 0, size, 80);
  // Polo Sul
  ctx.fillRect(0, size - 80, size, 80);
  
  // Transição suave dos polos
  const poleGradN = ctx.createLinearGradient(0, 70, 0, 140);
  poleGradN.addColorStop(0, 'rgba(255,255,255,1)');
  poleGradN.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = poleGradN;
  ctx.fillRect(0, 70, size, 70);

  const poleGradS = ctx.createLinearGradient(0, size - 140, 0, size - 70);
  poleGradS.addColorStop(0, 'rgba(255,255,255,0)');
  poleGradS.addColorStop(1, 'rgba(255,255,255,1)');
  ctx.fillStyle = poleGradS;
  ctx.fillRect(0, size - 140, size, 70);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

// Textura de Nuvens para Terra ou Vênus (Fração transparente)
function createAtmosphericCloudsTexture(color) {
  const size = 512;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');

  ctx.clearRect(0, 0, size, size);

  // Desenhar manchas difusas de nuvens/neblina
  for (let i = 0; i < 120; i++) {
    const x = Math.random() * size;
    const y = Math.random() * size;
    const r = 15 + Math.random() * 55;
    
    const grad = ctx.createRadialGradient(x, y, 0, x, y, r);
    grad.addColorStop(0, color);
    grad.addColorStop(0.5, color.replace('1.0', '0.4'));
    grad.addColorStop(1, 'rgba(255, 255, 255, 0)');

    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }

  return new THREE.CanvasTexture(canvas);
}

// Textura dos Anéis (Concentricidade e transparência - Saturno/Urano)
function createRingTexture(ringColors) {
  const width = 1024;
  const height = 4; // Textura 1D mapeada radialmente
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');

  ctx.clearRect(0, 0, width, height);

  // Criar divisões concêntricas (faixas verticais na textura 1D)
  let x = 0;
  while (x < width) {
    const stripeWidth = 2 + Math.floor(Math.random() * 25);
    const alpha = 0.15 + Math.random() * 0.85; // Transparências variáveis (ex: Divisão de Cassini)
    const color = ringColors[Math.floor(Math.random() * ringColors.length)];

    ctx.fillStyle = color.replace('1.0', alpha.toFixed(2));
    ctx.fillRect(x, 0, stripeWidth, height);
    
    // Lacunas ocasionais (preto transparente)
    if (Math.random() > 0.88) {
      const gapWidth = 5 + Math.floor(Math.random() * 10);
      ctx.clearRect(x + stripeWidth, 0, gapWidth, height);
      x += gapWidth;
    }
    
    x += stripeWidth;
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.ClampToEdgeWrapping;
  texture.wrapT = THREE.ClampToEdgeWrapping;
  return texture;
}

// Textura de Plutão (Coração Tombaugh Regio)
function createPlutoTexture() {
  const size = 512;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');

  // Fundo marrom-avermelhado escuro gelado
  const grad = ctx.createLinearGradient(0, 0, size, size);
  grad.addColorStop(0, '#593a27');
  grad.addColorStop(0.5, '#402419');
  grad.addColorStop(1, '#1b0e0a');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);

  // Adicionar manchas escuras e claras
  for (let i = 0; i < 40; i++) {
    const x = Math.random() * size;
    const y = Math.random() * size;
    const r = 20 + Math.random() * 60;
    ctx.fillStyle = Math.random() > 0.5 ? 'rgba(0,0,0,0.15)' : 'rgba(255,200,150,0.06)';
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }

  // O Coração de Plutão (Tombaugh Regio) - Desenho geométrico curvo no centro-baixo
  const hx = 220;
  const hy = 290;
  ctx.fillStyle = 'rgba(240, 235, 225, 0.85)'; // Gelo de nitrogênio esbranquiçado
  
  // Desenho simplificado de coração
  ctx.beginPath();
  ctx.moveTo(hx, hy);
  ctx.bezierCurveTo(hx - 40, hy - 40, hx - 80, hy + 10, hx, hy + 80);
  ctx.bezierCurveTo(hx + 80, hy + 10, hx + 40, hy - 40, hx, hy);
  ctx.closePath();
  ctx.fill();

  // Adicionar texturização no coração
  ctx.strokeStyle = 'rgba(255,255,255,0.4)';
  ctx.lineWidth = 2;
  ctx.stroke();

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

// --- CONSTRUTORES DE OBJETOS 3D DO SISTEMA SOLAR ---

// Objeto de Rastreamento Global para Animação
export const animatedObjects = [];

// 1. Criação do Campo de Estrelas (Starfield)
export function createStarfield(scene, count = 4000) {
  const geom = new THREE.BufferGeometry();
  const positions = new Float32Array(count * 3);
  const colors = new Float32Array(count * 3);
  
  const colorPalette = [
    new THREE.Color('#ffffff'), // Branca
    new THREE.Color('#9bb0ff'), // Azulada fria
    new THREE.Color('#ffcf7a'), // Amarelada quente
    new THREE.Color('#ff9db0')  // Avermelhada tênue
  ];

  for (let i = 0; i < count; i++) {
    // Posicionar estrelas em uma esfera gigante ao redor do sistema
    const u = Math.random();
    const v = Math.random();
    const theta = u * 2.0 * Math.PI;
    const phi = Math.acos(2.0 * v - 1.0);
    const radius = 2500 + Math.random() * 1500; // Raio gigante

    positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
    positions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
    positions[i * 3 + 2] = radius * Math.cos(phi);

    // Cor aleatória da paleta
    const col = colorPalette[Math.floor(Math.random() * colorPalette.length)];
    colors[i * 3] = col.r;
    colors[i * 3 + 1] = col.g;
    colors[i * 3 + 2] = col.b;
  }

  geom.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geom.setAttribute('color', new THREE.BufferAttribute(colors, 3));

  // Material de pontos brilhantes
  const mat = new THREE.PointsMaterial({
    size: 4.5,
    vertexColors: true,
    transparent: true,
    opacity: 0.8,
    sizeAttenuation: true
  });

  const starfield = new THREE.Points(geom, mat);
  scene.add(starfield);
  return starfield;
}

// 2. Criação do Sol (Mesh central, luzes e partículas de flare)
export function createSun(scene) {
  const sunGroup = new THREE.Group();
  
  // Geometria solar
  const geom = new THREE.SphereGeometry(30, 48, 48);
  const tex = createSunTexture();
  const mat = new THREE.MeshBasicMaterial({
    map: tex
  });
  
  const sunMesh = new THREE.Mesh(geom, mat);
  sunMesh.name = "SolMesh";
  sunGroup.add(sunMesh);

  // Brilho Corona Solar (Fresnel Glow)
  const glowGeom = new THREE.SphereGeometry(33, 32, 32);
  const glowMat = new THREE.ShaderMaterial({
    vertexShader: glowVertexShader,
    fragmentShader: glowFragmentShader,
    uniforms: {
      glowColor: { value: new THREE.Color('#ff7700') },
      coefficient: { value: 0.8 },
      power: { value: 2.0 }
    },
    transparent: true,
    blending: THREE.AdditiveBlending,
    side: THREE.BackSide
  });
  const sunGlow = new THREE.Mesh(glowGeom, glowMat);
  sunGroup.add(sunGlow);

  // Luz do Sol direcionada para iluminar outros planetas
  const sunLight = new THREE.PointLight(0xffffff, 4, 3000, 0.2); // Intensidade alta, decaimento físico suave
  sunLight.castShadow = false; // Desabilitado para excelente performance geral
  sunGroup.add(sunLight);

  // Luz de preenchimento ambiente sutil
  const ambientLight = new THREE.AmbientLight(0x0c0c1b);
  scene.add(ambientLight);

  // Partículas de Coroa/Ejeção Solar (Flares)
  const particleCount = 250;
  const flareGeom = new THREE.BufferGeometry();
  const positions = new Float32Array(particleCount * 3);
  const velocities = [];

  for (let i = 0; i < particleCount; i++) {
    // Ponto de partida na superfície solar
    const theta = Math.random() * Math.PI * 2;
    const phi = Math.acos((Math.random() * 2) - 1);
    const startRadius = 30;

    const x = startRadius * Math.sin(phi) * Math.cos(theta);
    const y = startRadius * Math.sin(phi) * Math.sin(theta);
    const z = startRadius * Math.cos(phi);

    positions[i * 3] = x;
    positions[i * 3 + 1] = y;
    positions[i * 3 + 2] = z;

    // Velocidade de dispersão para fora
    velocities.push({
      x: (Math.sin(phi) * Math.cos(theta)) * (0.05 + Math.random() * 0.15),
      y: (Math.sin(phi) * Math.sin(theta)) * (0.05 + Math.random() * 0.15),
      z: (Math.cos(phi)) * (0.05 + Math.random() * 0.15),
      life: Math.random(),
      speed: 0.01 + Math.random() * 0.02
    });
  }

  flareGeom.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  const flareMat = new THREE.PointsMaterial({
    size: 2.0,
    color: 0xffaa00,
    transparent: true,
    opacity: 0.6,
    blending: THREE.AdditiveBlending
  });
  const flarePoints = new THREE.Points(flareGeom, flareMat);
  sunGroup.add(flarePoints);

  // Adicionar ao array de animações
  animatedObjects.push({
    type: 'sun',
    group: sunGroup,
    mesh: sunMesh,
    flares: flarePoints,
    velocities: velocities,
    positionsAttr: flareGeom.getAttribute('position')
  });

  scene.add(sunGroup);
  return sunGroup;
}

// 3. Criação de Planetas Individuais
export function createPlanet(scene, config) {
  const planetGroup = new THREE.Group();
  planetGroup.position.set(config.x, 0, config.z);
  planetGroup.name = config.id;

  // Criar corpo principal (Mesh)
  const geom = new THREE.SphereGeometry(config.radius, 32, 32);
  let mat;
  let texture;

  // Determinar textura e material com base na tipagem e config do planeta
  switch (config.id) {
    case 'mercurio':
      texture = createCrateredTexture('#6b6b77', '#333339', 50);
      mat = new THREE.MeshStandardMaterial({ map: texture, roughness: 0.85, metalness: 0.1 });
      break;
    case 'venus':
      texture = createAtmosphericCloudsTexture('rgba(255, 220, 160, 1.0)');
      mat = new THREE.MeshStandardMaterial({ map: texture, roughness: 0.9, metalness: 0.0 });
      break;
    case 'terra':
      texture = createEarthTexture();
      mat = new THREE.MeshStandardMaterial({ map: texture, roughness: 0.5, metalness: 0.1 });
      
      // Adicionar camada de nuvens animada externa
      const cloudGeom = new THREE.SphereGeometry(config.radius + 0.15, 32, 32);
      const cloudTex = createAtmosphericCloudsTexture('rgba(255, 255, 255, 1.0)');
      const cloudMat = new THREE.MeshStandardMaterial({
        map: cloudTex,
        transparent: true,
        opacity: 0.45,
        blending: THREE.NormalBlending
      });
      const cloudMesh = new THREE.Mesh(cloudGeom, cloudMat);
      planetGroup.add(cloudMesh);
      animatedObjects.push({ type: 'clouds', mesh: cloudMesh, speed: 0.0007 });
      break;
    case 'lua':
      texture = createCrateredTexture('#8c8c9c', '#40404a', 60);
      mat = new THREE.MeshStandardMaterial({ map: texture, roughness: 0.9, metalness: 0.0 });
      break;
    case 'marte':
      texture = createCrateredTexture('#c05c3c', '#5e210d', 45); // Tons ferrugem marciana
      mat = new THREE.MeshStandardMaterial({ map: texture, roughness: 0.8, metalness: 0.1 });
      break;
    case 'jupiter':
      texture = createGasBandedTexture(
        ['#c4864c', '#e3b57f', '#a6623c', '#d6b38c', '#6b3218'],
        { x: 700, y: 720, rx: 65, ry: 40, color: '#aa3a00' } // Grande Mancha Vermelha
      );
      mat = new THREE.MeshStandardMaterial({ map: texture, roughness: 0.65 });
      break;
    case 'saturno':
      texture = createGasBandedTexture(['#dfc098', '#ccab7a', '#bfa075', '#a88a5d']);
      mat = new THREE.MeshStandardMaterial({ map: texture, roughness: 0.7 });
      break;
    case 'urano':
      texture = createAtmosphericCloudsTexture('rgba(165, 235, 245, 1.0)');
      mat = new THREE.MeshStandardMaterial({ map: texture, roughness: 0.8, metalness: 0.0 });
      break;
    case 'netuno':
      texture = createGasBandedTexture(['#1d3b85', '#2752bd', '#0e235a'], { x: 450, y: 500, rx: 50, ry: 30, color: '#001b54' });
      mat = new THREE.MeshStandardMaterial({ map: texture, roughness: 0.75 });
      break;
    case 'plutao':
      texture = createPlutoTexture();
      mat = new THREE.MeshStandardMaterial({ map: texture, roughness: 0.9, metalness: 0.0 });
      break;
    default:
      mat = new THREE.MeshStandardMaterial({ color: 0x888888 });
  }

  const planetMesh = new THREE.Mesh(geom, mat);
  planetMesh.name = config.id + "_mesh";
  planetMesh.castShadow = false;
  planetMesh.receiveShadow = false;
  planetGroup.add(planetMesh);

  // Adicionar atmosfera visual brilhante (Fresnel) para planetas com atmosfera
  if (config.hasAtmosphere) {
    const atmosGeom = new THREE.SphereGeometry(config.radius * 1.08, 32, 32);
    const atmosMat = new THREE.ShaderMaterial({
      vertexShader: glowVertexShader,
      fragmentShader: glowFragmentShader,
      uniforms: {
        glowColor: { value: new THREE.Color(config.atmosphereColor || '#00d2ff') },
        coefficient: { value: 0.1 },
        power: { value: 3.5 }
      },
      transparent: true,
      blending: THREE.AdditiveBlending,
      side: THREE.BackSide
    });
    const atmosMesh = new THREE.Mesh(atmosGeom, atmosMat);
    planetGroup.add(atmosMesh);
  }

  // Criar anéis (se aplicável - Saturno, Urano e Netuno)
  if (config.hasRings) {
    const ringTex = createRingTexture(config.ringColors || ['rgba(255,255,255,1.0)']);
    
    // Configurações de diâmetro interno e externo dos anéis
    const innerRadius = config.radius * 1.4;
    const outerRadius = config.radius * 2.3;
    
    // Geometria de anel plano
    const ringGeom = new THREE.RingGeometry(innerRadius, outerRadius, 64);
    
    // Mapeamento de textura planar radial corrigido
    const pos = ringGeom.attributes.position;
    const uv = ringGeom.attributes.uv;
    for (let i = 0; i < pos.count; i++) {
      const vx = pos.getX(i);
      const vy = pos.getY(i);
      const dist = Math.sqrt(vx * vx + vy * vy);
      // Mapeia a distância radial no eixo U (0 a 1) da textura
      const t = (dist - innerRadius) / (outerRadius - innerRadius);
      uv.setXY(i, t, 0.5);
    }
    uv.needsUpdate = true;

    const ringMat = new THREE.MeshBasicMaterial({
      map: ringTex,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.85
    });

    const ringMesh = new THREE.Mesh(ringGeom, ringMat);
    
    // Inclinar levemente os anéis (por exemplo, 20 a 30 graus no eixo X)
    ringMesh.rotation.x = Math.PI / 2 + (config.ringTilt || 0);
    planetGroup.add(ringMesh);
  }

  // Criar luas orfãs acopladas ao grupo
  if (config.moons && config.moons.length > 0) {
    config.moons.forEach(moonConfig => {
      const moonGroup = new THREE.Group();
      moonGroup.name = moonConfig.id + "_system";
      
      const moonTex = createCrateredTexture('#5c5c64', '#2c2c30', 20);
      const moonMat = new THREE.MeshStandardMaterial({ map: moonTex, roughness: 0.9 });
      const moonGeom = new THREE.SphereGeometry(moonConfig.radius, 16, 16);
      const moonMesh = new THREE.Mesh(moonGeom, moonMat);
      
      moonMesh.position.set(moonConfig.orbitRadius, 0, 0);
      moonMesh.name = moonConfig.id;
      moonGroup.add(moonMesh);
      planetGroup.add(moonGroup);

      // Linha de órbita sutil para a lua
      const moonOrbitGeom = new THREE.BufferGeometry();
      const points = [];
      const orbitSegs = 64;
      for (let i = 0; i <= orbitSegs; i++) {
        const theta = (i / orbitSegs) * Math.PI * 2;
        points.push(new THREE.Vector3(Math.cos(theta) * moonConfig.orbitRadius, 0, Math.sin(theta) * moonConfig.orbitRadius));
      }
      moonOrbitGeom.setFromPoints(points);
      const moonOrbitMat = new THREE.LineBasicMaterial({
        color: 0xffffff,
        transparent: true,
        opacity: 0.06
      });
      const moonOrbitLine = new THREE.Line(moonOrbitGeom, moonOrbitMat);
      planetGroup.add(moonOrbitLine);

      // Animação orbital da lua
      animatedObjects.push({
        type: 'moon',
        group: moonGroup,
        speed: moonConfig.speed || 0.02,
        mesh: moonMesh
      });
    });
  }

  // Rotação axial do planeta principal
  animatedObjects.push({
    type: 'planet',
    mesh: planetMesh,
    speed: config.rotationSpeed || 0.005
  });

  scene.add(planetGroup);
  return planetGroup;
}

// 4. Criação do Cinturão de Asteroides (InstancedMesh para performance ideal)
export function createAsteroidBelt(scene, count = 1200) {
  const innerRadius = 260; // Posicionado entre Marte e Júpiter
  const outerRadius = 310;
  
  // Geometria básica de rocha de asteroide
  const rockGeom = new THREE.DodecahedronGeometry(1.2, 1);
  const rockMat = new THREE.MeshStandardMaterial({
    color: 0x554d45,
    roughness: 0.9,
    metalness: 0.1
  });

  const instancedMesh = new THREE.InstancedMesh(rockGeom, rockMat, count);
  const dummy = new THREE.Object3D();
  const asteroidData = [];

  for (let i = 0; i < count; i++) {
    // Escolher raio e ângulo aleatórios
    const radius = innerRadius + Math.random() * (outerRadius - innerRadius);
    const theta = Math.random() * Math.PI * 2;
    
    // Espalhar ligeiramente no eixo Y para espessura tridimensional
    const y = (Math.random() - 0.5) * 12;

    const x = Math.cos(theta) * radius;
    const z = Math.sin(theta) * radius;

    dummy.position.set(x, y, z);
    
    // Escala aleatória
    const scale = 0.4 + Math.random() * 1.5;
    dummy.scale.set(scale, scale, scale);

    // Rotação inicial aleatória
    dummy.rotation.set(Math.random() * Math.PI, Math.random() * Math.PI, Math.random() * Math.PI);
    dummy.updateMatrix();
    instancedMesh.setMatrixAt(i, dummy.matrix);

    asteroidData.push({
      radius: radius,
      theta: theta,
      y: y,
      scale: scale,
      rotSpeedX: (Math.random() - 0.5) * 0.02,
      rotSpeedY: (Math.random() - 0.5) * 0.02,
      orbitSpeed: (0.0003 + Math.random() * 0.0005) * (innerRadius / radius) // Velocidade Kepleriana aproximada
    });
  }

  instancedMesh.instanceMatrix.needsUpdate = true;
  scene.add(instancedMesh);

  // Animar rotação orbital do cinturão
  animatedObjects.push({
    type: 'asteroids',
    mesh: instancedMesh,
    data: asteroidData,
    dummy: dummy
  });

  return instancedMesh;
}

// 5. Desenho das Linhas de Órbita Translúcidas
export function createOrbitLine(scene, radius, color = '#7f5af0') {
  const geom = new THREE.BufferGeometry();
  const points = [];
  const segments = 128;

  for (let i = 0; i <= segments; i++) {
    const theta = (i / segments) * Math.PI * 2;
    points.push(new THREE.Vector3(Math.cos(theta) * radius, 0, Math.sin(theta) * radius));
  }

  geom.setFromPoints(points);
  const mat = new THREE.LineBasicMaterial({
    color: new THREE.Color(color),
    transparent: true,
    opacity: 0.15,
    linewidth: 1 // Atenção: a maioria dos browsers ignora linewidth maior que 1 no WebGL padrão
  });

  const orbit = new THREE.Line(geom, mat);
  scene.add(orbit);
  return orbit;
}

// --- LOOP DE ATUALIZAÇÃO DOS EFEITOS 3D E MOVIMENTOS ---

export function updateCelestialBodies(time) {
  animatedObjects.forEach(obj => {
    switch (obj.type) {
      case 'planet':
        // Rotação axial do planeta
        obj.mesh.rotation.y += obj.speed;
        break;
      case 'clouds':
        // Rotação lenta da camada de nuvens
        obj.mesh.rotation.y += obj.speed;
        break;
      case 'moon':
        // Translação orbital da lua
        obj.group.rotation.y += obj.speed;
        // Rotação axial sincronizada da lua
        obj.mesh.rotation.y += obj.speed;
        break;
      case 'sun':
        // Rotação lenta do sol
        obj.mesh.rotation.y += 0.001;
        
        // Simulação de flares ativos (partículas)
        const posAttr = obj.positionsAttr;
        const positions = posAttr.array;
        
        for (let i = 0; i < obj.velocities.length; i++) {
          const vel = obj.velocities[i];
          
          positions[i * 3] += vel.x;
          positions[i * 3 + 1] += vel.y;
          positions[i * 3 + 2] += vel.z;

          // Ciclo de vida das partículas solar
          vel.life += vel.speed;
          if (vel.life >= 1.0) {
            // Reiniciar partícula na superfície solar
            const theta = Math.random() * Math.PI * 2;
            const phi = Math.acos((Math.random() * 2) - 1);
            const startRadius = 30;

            positions[i * 3] = startRadius * Math.sin(phi) * Math.cos(theta);
            positions[i * 3 + 1] = startRadius * Math.sin(phi) * Math.sin(theta);
            positions[i * 3 + 2] = startRadius * Math.cos(phi);

            vel.x = (Math.sin(phi) * Math.cos(theta)) * (0.05 + Math.random() * 0.15);
            vel.y = (Math.sin(phi) * Math.sin(theta)) * (0.05 + Math.random() * 0.15);
            vel.z = (Math.cos(phi)) * (0.05 + Math.random() * 0.15);
            vel.life = 0;
          }
        }
        posAttr.needsUpdate = true;
        break;
      case 'asteroids':
        // Translação de cada rocha no cinturão
        const count = obj.data.length;
        const dummy = obj.dummy;
        
        for (let i = 0; i < count; i++) {
          const rock = obj.data[i];
          rock.theta += rock.orbitSpeed; // Avançar órbita

          const x = Math.cos(rock.theta) * rock.radius;
          const z = Math.sin(rock.theta) * rock.radius;

          dummy.position.set(x, rock.y, z);
          dummy.scale.set(rock.scale, rock.scale, rock.scale);
          
          // Rotacionar ligeiramente no próprio eixo
          dummy.rotation.x += rock.rotSpeedX;
          dummy.rotation.y += rock.rotSpeedY;
          dummy.updateMatrix();
          obj.mesh.setMatrixAt(i, dummy.matrix);
        }
        obj.mesh.instanceMatrix.needsUpdate = true;
        break;
    }
  });
}
