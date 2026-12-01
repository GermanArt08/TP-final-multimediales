(() => {
  const stage = document.querySelector('#mapStage');
  const world = document.querySelector('#mapWorld');
  const nodeLayer = document.querySelector('#mapNodes');
  const connections = document.querySelector('#connections');
  const liveState = document.querySelector('#liveState');
  const memoryLabel = document.querySelector('#memoryLabel');
  const interactionHint = document.querySelector('#interactionHint');
  const hintText = document.querySelector('#hintText');
  const mapCount = document.querySelector('#mapCount');
  const zoomLabel = document.querySelector('#zoomLabel');
  const storageKey = 'casualidades-mapa-v2';
  const topics = [
    { title: 'La gota', category: 'AGUA · CERCA', image: 'img/gota.png', alt: 'Una gota de agua', text: 'Una corriente encuentra una salida. Del azar aparece una dirección; de esa dirección, otras.', color: '#9bcdb5' },

    { title: 'Los árboles', category: 'ÁRBOL · RAÍCES', image: 'img/arbol.jpg', alt: 'Un árbol y su ramaje', text: 'Una copa y unas raíces se despliegan en sentidos contrarios; ambas exploran el espacio.', color: '#b3b38c' },
    { title: 'Los árboles', category: 'ÁRBOL · RAÍCES', image: 'img/arbol2.jpeg', alt: 'Un árbol y su ramaje', text: 'El tronco se divide en brazos que tantean el aire hasta encontrar un claro.', color: '#b3b38c' },
    { title: 'Los árboles', category: 'ÁRBOL · RAÍCES', image: 'img/arbol3.jpg', alt: 'Un árbol y su ramaje', text: 'Cada rama vuelve a repetir el gesto del tronco, en una escala más pequeña.', color: '#b3b38c' },
    { title: 'Los árboles', category: 'ÁRBOL · RAÍCES', image: 'img/arbol4.jpeg', alt: 'Un árbol y su ramaje', text: 'La copa convierte la búsqueda de luz en un dibujo que se abre hacia el cielo.', color: '#b3b38c' },
    { title: 'Los árboles', category: 'ÁRBOL · RAÍCES', image: 'img/arbol5.jpg', alt: 'Un árbol y su ramaje', text: 'Un mismo impulso se separa, se aleja y vuelve a multiplicarse.', color: '#b3b38c' },
    { title: 'Los árboles', category: 'ÁRBOL · RAÍCES', image: 'img/arbol6.jpg', alt: 'Un árbol y su ramaje', text: 'Las ramas guardan el registro de cómo el árbol ocupó su espacio.', color: '#b3b38c' },
    { title: 'Los árboles', category: 'ÁRBOL · RAÍCES', image: 'img/arbol7.jpg', alt: 'Un árbol y su ramaje', text: '¿Se parece a un río porque ambos aprendieron a rodear obstáculos?', color: '#b3b38c' },
    { title: 'Los árboles', category: 'ÁRBOL · RAÍCES', image: 'img/arbol8.jpg', alt: 'Un árbol y su ramaje', text: 'Debajo de la copa, las raíces repiten en silencio su mapa invertido.', color: '#b3b38c' },

    { title: 'La raíz', category: 'TIERRA · BAJO LA SUPERFICIE', image: 'img/raices2.jpg', alt: 'Raíces de un ombú', text: 'A oscuras, una raíz tantea el terreno. Crecer también es buscar sin saber dónde termina el camino.', color: '#c1a880' },
    { title: 'La raíz', category: 'TIERRA · BAJO LA SUPERFICIE', image: 'img/raices.jpg', alt: 'Raíces de un ombú', text: 'Sin ver el destino, las raíces se abren paso y encuentran otras rutas bajo tierra.', color: '#c1a880' },

    { title: 'El río', category: 'PAISAJE · DISTANCIA', image: 'img/rio_parana.jpg', alt: 'Un curso de agua visto desde arriba', text: 'El agua rodea lo que encuentra. Con el tiempo, cada desvío se vuelve cauce y memoria.', color: '#89b8bf' },
    { title: 'El río', category: 'PAISAJE · DISTANCIA', image: 'img/rio2.jpg', alt: 'Un curso de agua visto desde arriba', text: 'El cauce se divide, se reúne y continúa cambiando con el terreno.', color: '#89b8bf' },
    { title: 'El río', category: 'PAISAJE · DISTANCIA', image: 'img/rio3.jpg', alt: 'Un curso de agua visto desde arriba', text: 'Desde lejos, el agua dibuja sobre la tierra las huellas de su recorrido.', color: '#89b8bf' },

    { title: 'La hoja', category: 'VEGETAL · DETALLE', image: 'img/hoja1.jpg', alt: 'Nervaduras de una hoja', text: 'Una vena principal se reparte en venas menores: el dibujo de la vida llevando agua hacia la luz.', color: '#a9cc91' },
    { title: 'La hoja', category: 'VEGETAL · DETALLE', image: 'img/hoja5.jpg', alt: 'Nervaduras de una hoja', text: 'Una red delicada distribuye el agua hasta los bordes más pequeños.', color: '#a9cc91' },
    { title: 'La hoja', category: 'VEGETAL · DETALLE', image: 'img/hoja6.jpg', alt: 'Nervaduras de una hoja', text: 'El patrón se bifurca para sostener una superficie entera con líneas mínimas.', color: '#a9cc91' },
    { title: 'La hoja', category: 'VEGETAL · DETALLE', image: 'img/hoja7.jpg', alt: 'Nervaduras de una hoja', text: 'Una vena principal se vuelve muchas: una cartografía viva hecha de flujo.', color: '#a9cc91' },
    { title: 'La hoja', category: 'VEGETAL · DETALLE', image: 'img/hoja8.jpg', alt: 'Nervaduras de una hoja', text: 'Al mirar de cerca, cada ramita parece repetir la forma de la hoja completa.', color: '#a9cc91' },
    { title: 'La hoja', category: 'VEGETAL · DETALLE', image: 'img/hoja9.jpg', alt: 'Nervaduras de una hoja', text: '¿Es un dibujo, o el rastro visible de algo que está circulando?', color: '#a9cc91' },

    { title: 'La DLA', category: 'MATERIA · PARTÍCULAS', image: 'img/DLA.PNG', alt: '', text: 'Partículas que vagan al azar quedan pegadas al tocar un agregado. Poco a poco, el azar dibuja una forma.', color: '#d0bd91' },
    { title: 'La DLA', category: 'MATERIA · PARTÍCULAS', image: 'img/DLA2.PNG', alt: '', text: 'Un agregado crece cuando nuevas partículas quedan atrapadas en su borde.', color: '#d0bd91' },
    { title: 'La DLA', category: 'MATERIA · PARTÍCULAS', image: 'img/DLA3.PNG', alt: '', text: 'Cada encuentro es azaroso; la forma final parece seguir una regla.', color: '#d0bd91' },

    { title: 'El coral', category: 'MAR · COLONIA', image: 'img/coral.jpg', alt: '', text: 'Una colonia vive como muchas. Cada organismo suma un pequeño borde a una arquitectura compartida.', color: '#c7888d' },
    { title: 'El coral', category: 'MAR · COLONIA', image: 'img/coral2.jpg', alt: '', text: 'Muchos organismos diminutos dejan una huella común sobre el arrecife.', color: '#c7888d' },
    { title: 'El coral', category: 'MAR · COLONIA', image: 'img/coral3.jpg', alt: '', text: 'La colonia construye lentamente una figura que ningún individuo dibuja solo.', color: '#c7888d' },
    { title: 'El coral', category: 'MAR · COLONIA', image: 'img/coral4.jpg', alt: '', text: 'Bajo el agua, la vida ramificada ofrece refugio a otras formas de vida.', color: '#c7888d' },

    { title: 'El rayo', category: 'CIELO · INSTANTE', image: 'img/rayo.jpg', alt: 'Rayo', text: 'La descarga encuentra el paso de menor resistencia. El cielo escribe, en un instante, una ruta ramificada.', color: '#d7ad82' },
    { title: 'El rayo', category: 'CIELO · INSTANTE', image: 'img/rayo2.jpg', alt: 'Rayo', text: 'La descarga se abre en caminos breves antes de encontrar tierra.', color: '#d7ad82' },
    { title: 'El rayo', category: 'CIELO · INSTANTE', image: 'img/rayo3.jpg', alt: 'Rayo', text: 'Por una fracción de segundo, la tormenta hace visible su red.', color: '#d7ad82' },

    { title: 'La ágata dendrítica', category: 'MINERAL · TIEMPO LENTO', image: 'img/agata.jpg', alt: '', text: 'Dentro de la piedra, inclusiones minerales parecen ramas detenidas. Un paisaje aparece donde no hubo semilla.', color: '#c2a889' },
    { title: 'La ágata dendrítica', category: 'MINERAL · TIEMPO LENTO', image: 'img/agata2.jpg', alt: '', text: 'La piedra guarda un paisaje mineral que recuerda a las ramas de un árbol.', color: '#c2a889' },
    { title: 'La ágata dendrítica', category: 'MINERAL · TIEMPO LENTO', image: 'img/agata3.jpg', alt: '', text: 'Sin crecer ni moverse, las inclusiones parecen conservar el gesto de una bifurcación.', color: '#c2a889' },

    { title: 'La vena de la hoja', category: 'VEGETAL · FLUJO', image: 'img/hoja3.jpg', alt: 'Detalle de una hoja y sus nervaduras', text: 'Las nervaduras distribuyen agua y sostén. El dibujo hace visible un sistema de conexiones.', color: '#a3c99a' },
    { title: 'La vena de la hoja', category: 'VEGETAL · FLUJO', image: 'img/hoja2.jpg', alt: 'Detalle de una hoja y sus nervaduras', text: 'Las líneas se ramifican para que el agua alcance cada parte de la hoja.', color: '#a3c99a' },
    { title: 'La vena de la hoja', category: 'VEGETAL · FLUJO', image: 'img/hoja4.jpg', alt: 'Detalle de una hoja y sus nervaduras', text: 'Una red de caminos sostiene el tejido y acompaña su crecimiento.', color: '#a3c99a' },

  ];
  // Etapas narrativas: cada actualización avanza una vez; la última permanece abierta.
  // Las imágenes y los textos originales permanecen en topics, conservando sus índices
  // para que la memoria de las versiones anteriores siga pudiendo reconstruirse.
  const phaseStorageKey = 'casualidades-fenomeno-v1';
  const groups = {
    hojas: topic => topic.title === 'La hoja' || topic.title === 'La vena de la hoja',
    arboles: topic => topic.title === 'Los árboles' || topic.title === 'La raíz',
    rios: topic => topic.title === 'El río',
    dla: topic => topic.title === 'La DLA',
    coral: topic => topic.title === 'El coral',
    rayo: topic => topic.title === 'El rayo',
    agata: topic => topic.title === 'La ágata dendrítica',
    gota: topic => topic.title === 'La gota'
  };
  const phases = [
    { id: 'hojas', label: 'LAS HOJAS', description: 'Todo empieza en las nervaduras de una hoja.' },
    { id: 'arboles', label: 'LOS ÁRBOLES', description: 'Las mismas bifurcaciones, ahora en ramas y raíces.' },
    { id: 'rios', label: 'LOS RÍOS', description: 'El agua dibuja caminos sobre la tierra.' },
    { id: 'dla', label: 'LA DLA', description: 'El azar también puede formar estructuras ramificadas.' },
    { id: 'encuentros', label: 'TODAS LAS FORMAS', description: 'Hojas, árboles, ríos, DLA, corales, rayos, ágatas y gotas se encuentran.' }
  ];
  function readAndAdvancePhase() {
    try {
      const stored = localStorage.getItem(phaseStorageKey);
      const previous = stored === null ? -1 : Number(stored);
      const next = Number.isInteger(previous) && previous >= 0
        ? Math.min(previous + 1, phases.length - 1) : 0;
      localStorage.setItem(phaseStorageKey, String(next));
      return next;
    } catch {
      // Si el navegador bloquea el almacenamiento, la obra sigue en la primera etapa.
      return 0;
    }
  }
  const phaseIndex = readAndAdvancePhase();
  const currentPhase = phases[phaseIndex];
  const phaseTopicIndices = topics.map((topic, index) => ({ topic, index }))
    .filter(({ topic }) => phaseIndex === phases.length - 1 || groups[currentPhase.id](topic))
    .map(({ index }) => index);
  let topicDeck = [];

  function shuffle(items) {
    const result = [...items];
    for (let i = result.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [result[i], result[j]] = [result[j], result[i]];
    }
    return result;
  }

  // Al llegar a la última etapa, aparecen también todos los fenómenos menos
  // frecuentes. Cada uno tiene su primer turno antes de la mezcla general.
  const finalGroups = ['hojas', 'arboles', 'rios', 'dla', 'coral', 'rayo', 'agata', 'gota'];
  let finalPrelude = phaseIndex === phases.length - 1
    ? shuffle(finalGroups).map(group => {
      const options = topics.map((topic, index) => groups[group](topic) ? index : -1).filter(index => index !== -1);
      return options[Math.floor(Math.random() * options.length)];
    }).filter(index => Number.isInteger(index))
    : [];

  function nextTopicIndex() {
    if (finalPrelude.length) return finalPrelude.pop();
    if (!topicDeck.length) topicDeck = shuffle(phaseTopicIndices);
    return topicDeck.pop();
  }

  function updatePhaseUI() {
    document.querySelector('#phaseNumber').textContent = `ETAPA ${phaseIndex + 1} / ${phases.length}`;
    document.querySelector('#phaseTitle').textContent = currentPhase.label;
    document.querySelector('#phaseDescription').textContent = currentPhase.description;
    document.querySelector('#restart').firstChild.textContent =
      phaseIndex === phases.length - 1 ? 'Seguir expandiendo ' : 'Siguiente fenómeno ';
  }

  const colors = topics.map(topic => topic.color);

  let nodes = [];
  let scale = 1, panX = 0, panY = 0;
  let active = false, pinchMode = false, spaceDown = false, panMode = false;
  let activePointer = null, seedPoint = null, latestPoint = null, branchStep = 0;
  let nextGrowth = 0, lastSave = 0, lastPointerClient = null;
  let pinchStart = null, panStart = null;
  const pointers = new Map();
  let nextId = 1;
  const rand = (min, max) => min + Math.random() * (max - min);
  const clamp = (value, min, max) => Math.max(min, Math.min(max, value));
  const finePointer = matchMedia('(pointer:fine)').matches;

  function stageSize() {
    const rect = stage.getBoundingClientRect();
    return { rect, width: rect.width, height: rect.height };
  }
  function worldPoint(clientX, clientY) {
    const { rect } = stageSize();
    return { x: (clientX - rect.left - panX) / scale, y: (clientY - rect.top - panY) / scale };
  }
  function updateTransform() {
    world.style.transform = `translate(${panX}px, ${panY}px) scale(${scale})`;
    zoomLabel.textContent = `${Math.round(scale * 100)}%`;
  }
  function updateCounts() {
    const total = nodes.length;
    const archived = nodes.reduce((count, node) => count + (node.archived ? 1 : 0), 0);
    mapCount.textContent = `${total} ${total === 1 ? 'fragmento' : 'fragmentos'} · ${archived} ${archived === 1 ? 'eco' : 'ecos'}`;
  }
  function setActive(value) {
    active = value;
    liveState.classList.toggle('is-growing', active);
    if (active) {
      memoryLabel.textContent = 'EL MAPA SIGUE CRECIENDO';
      interactionHint.classList.add('is-hidden');
    } else if (nodes.length) {
      memoryLabel.textContent = 'EL MAPA QUEDA EN PAUSA';
      if (nodes.length < 2) interactionHint.classList.remove('is-hidden');
    }
  }
  function getMemories() {
    try {
      const stored = JSON.parse(localStorage.getItem(storageKey) || '[]');
      return Array.isArray(stored) ? stored : [];
    } catch { return []; }
  }
  function saveMap() {
    if (!nodes.length) return;
    const tail = nodes.slice(-450);
    const keptIds = new Set(tail.map(node => node.id));
    const saved = tail.map(node => ({
      id: node.id,
      topic: node.topic,
      type: node.type,
      x: node.x,
      y: node.y,
      parent: keptIds.has(node.parent) ? node.parent : null,
      links: (node.links || []).filter(id => keptIds.has(id)),
      archived: true
    }));
    try { localStorage.setItem(storageKey, JSON.stringify(saved)); }
    catch { /* La obra sigue funcionando si el navegador no permite guardar. */ }
    lastSave = performance.now();
  }
  function addLoadedNode(item) {
    if (!Number.isFinite(item.x) || !Number.isFinite(item.y) || !Number.isInteger(item.topic) || !topics[item.topic]) return;
    const id = Number.isInteger(item.id) ? item.id : nextId;
    const node = { ...item, id, type: item.type === 'image' ? 'image' : 'text', archived: true };
    nextId = Math.max(nextId, id + 1);
    nodes.push(node);
    renderNode(node, false);
  }
  function restoreMap() {
    getMemories().forEach(addLoadedNode);
    updateConnections(); updateCounts();
    if (nodes.length) memoryLabel.textContent = 'UN ECO TE PRECEDE';
  }
  function makeElement(tag, className, text) {
    const element = document.createElement(tag);
    if (className) element.className = className;
    if (text !== undefined) element.textContent = text;
    return element;
  }
  function renderNode(node, animate = true) {
    const topic = topics[node.topic];
    const card = makeElement('article', `map-node ${node.type === 'image' ? 'image-node' : 'text-node'}${node.archived ? ' archive' : ''}`);
    card.style.left = `${node.x}px`; card.style.top = `${node.y}px`; card.style.setProperty('--node-color', colors[node.topic]);
    card.dataset.nodeId = node.id;
    if (!animate) card.style.animation = 'none';
    if (node.type === 'image' && topic.image) {
      const img = document.createElement('img'); img.src = topic.image; img.alt = topic.alt; img.draggable = false;
      img.addEventListener('error', () => { card.replaceChildren(makeTextContent(topic)); card.classList.remove('image-node'); card.classList.add('text-node'); }, { once: true });
      card.append(img);
      const cap = makeElement('div', 'node-cap'); cap.append(makeElement('p', 'node-kicker', topic.category), makeElement('h2', 'node-title', topic.title));
      card.append(cap);
    } else card.append(makeTextContent(topic));
    nodeLayer.append(card);
    node.element = card;
  }
  function makeTextContent(topic) {
    const content = makeElement('div', 'node-text');
    content.append(makeElement('p', 'node-kicker', topic.category), makeElement('h2', 'node-title', topic.title), makeElement('p', 'node-description', topic.text), makeElement('p', 'node-meta', 'UNA FORMA · OTRA ESCALA'));
    return content;
  }
  function nodeById(id) { return nodes.find(node => node.id === id); }
  function updateConnections() {
    const { width, height } = stageSize();
    const byId = new Map(nodes.map(node => [node.id, node]));
    connections.setAttribute('viewBox', `0 0 ${width} ${height}`);
    connections.replaceChildren();
    const drawn = new Set();
    for (const node of nodes) {
      const linkIds = node.links || (node.parent === null ? [] : [node.parent]);
      for (const linkId of linkIds) {
      const parent = byId.get(linkId);
      if (!parent) continue;
      const pair = [node.id, parent.id].sort((a, b) => a - b).join(':');
      if (drawn.has(pair)) continue;
      drawn.add(pair);
      const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
      const dx = node.x - parent.x, dy = node.y - parent.y;
      const curve = `M ${parent.x} ${parent.y} C ${parent.x + dx * .42} ${parent.y + dy * .08}, ${parent.x + dx * .58} ${parent.y + dy * .92}, ${node.x} ${node.y}`;
      path.setAttribute('d', curve); path.setAttribute('class', `connection${node.archived ? ' archive-connection' : ''}`);
      connections.append(path);
      }
    }
  }
  function nearestNodes(x, y, count = 2) {
    return nodes.map(node => ({ node, distance: Math.hypot(node.x - x, node.y - y) }))
      .sort((a, b) => a.distance - b.distance).slice(0, count).map(entry => entry.node);
  }
  function randomFreePosition() {
    const { width, height } = stageSize();
    const left = (0 - panX) / scale, top = (0 - panY) / scale;
    const right = (width - panX) / scale, bottom = (height - panY) / scale;
    for (let attempt = 0; attempt < 50; attempt++) {
      const x = rand(left + 110, right - 110), y = rand(top + 105, bottom - 105);
      const spacing = attempt < 28 ? 210 : 130;
      if (nodes.every(node => Math.hypot(node.x - x, node.y - y) > spacing)) return { x, y };
    }
    return { x: rand(left + 80, right - 80), y: rand(top + 80, bottom - 80) };
  }
  function createCard(point) {
    const topicIndex = nextTopicIndex();
    const topic = topics[topicIndex];
    const makeImage = Boolean(topic.image) && Math.random() < .58;
    const position = branchStep === 0 ? point : randomFreePosition();
    const closeItems = nearestNodes(position.x, position.y);
    const links = closeItems.map(item => item.id);
    const node = { id: nextId++, topic: topicIndex, type: makeImage ? 'image' : 'text', x: position.x, y: position.y, parent: links[0] ?? null, links, archived: false };
    nodes.push(node); renderNode(node);
    updateConnections(); updateCounts();
    branchStep++;
    if (nodes.length === 1) interactionHint.classList.add('is-hidden');
  }
  function beginGrowth(e) {
    if (e.button === 2) {
      panMode = true; panStart = { x: e.clientX, y: e.clientY, panX, panY };
      stage.setPointerCapture?.(e.pointerId); e.preventDefault(); return;
    }
    if (e.button !== undefined && e.button !== 0) return;
    if (e.pointerType === 'touch') {
      pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
      if (pointers.size >= 2) {
        setActive(false); pinchMode = true;
        const points = [...pointers.values()];
        const mid = { x: (points[0].x + points[1].x) / 2, y: (points[0].y + points[1].y) / 2 };
        pinchStart = { distance: Math.hypot(points[0].x - points[1].x, points[0].y - points[1].y), scale, world: worldPoint(mid.x, mid.y) };
        return;
      }
    }
    activePointer = e.pointerId; stage.setPointerCapture?.(e.pointerId);
    latestPoint = worldPoint(e.clientX, e.clientY); seedPoint = { ...latestPoint }; branchStep = 0;
    setActive(true); createCard(latestPoint); nextGrowth = performance.now() + 440;
  }
  function movePointer(e) {
    if (e.pointerType === 'touch' && pointers.has(e.pointerId)) pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (pinchMode && pointers.size >= 2 && pinchStart) {
      const points = [...pointers.values()];
      const mid = { x: (points[0].x + points[1].x) / 2, y: (points[0].y + points[1].y) / 2 };
      const distance = Math.hypot(points[0].x - points[1].x, points[0].y - points[1].y);
      applyZoom(pinchStart.scale * distance / Math.max(1, pinchStart.distance), mid, pinchStart.world);
      return;
    }
    if (panMode && panStart) {
      panX = panStart.panX + e.clientX - panStart.x; panY = panStart.panY + e.clientY - panStart.y; updateTransform(); return;
    }
    if (e.pointerId !== activePointer) return;
    latestPoint = worldPoint(e.clientX, e.clientY);
    lastPointerClient = { x: e.clientX, y: e.clientY };
  }
  function endPointer(e) {
    if (e.pointerType === 'touch') pointers.delete(e.pointerId);
    if (activePointer === e.pointerId) { activePointer = null; setActive(false); saveMap(); }
    if (panMode) { panMode = false; panStart = null; }
    if (pinchMode && pointers.size === 0) { pinchMode = false; pinchStart = null; }
  }
  function applyZoom(nextScale, screenPoint, anchorWorld) {
    const { rect } = stageSize();
    const localX = screenPoint.x - rect.left, localY = screenPoint.y - rect.top;
    scale = clamp(nextScale, .35, 2.8);
    panX = localX - anchorWorld.x * scale; panY = localY - anchorWorld.y * scale;
    updateTransform();
  }
  function zoomAt(nextScale, x, y) { applyZoom(nextScale, { x, y }, worldPoint(x, y)); }
  function fitMap() {
    if (!nodes.length) { scale = 1; panX = 0; panY = 0; updateTransform(); return; }
    const { width, height } = stageSize();
    const minX = Math.min(...nodes.map(n => n.x - (n.type === 'image' ? 105 : 100)));
    const maxX = Math.max(...nodes.map(n => n.x + 105));
    const minY = Math.min(...nodes.map(n => n.y - 100));
    const maxY = Math.max(...nodes.map(n => n.y + 100));
    const contentWidth = Math.max(220, maxX - minX), contentHeight = Math.max(180, maxY - minY);
    scale = clamp(Math.min((width - 100) / contentWidth, (height - 180) / contentHeight), .35, 1.5);
    panX = (width - contentWidth * scale) / 2 - minX * scale;
    panY = (height - contentHeight * scale) / 2 - minY * scale;
    updateTransform();
  }
  function archiveCurrentMap() {
    setActive(false); activePointer = null; saveMap(); window.location.reload();
  }
  function startFromBeginning() {
    if (!window.confirm('¿Empezar de cero? Se borrarán los fragmentos guardados en este navegador y volverás a la etapa de hojas.')) return;
    try {
      localStorage.removeItem(storageKey);
      localStorage.removeItem(phaseStorageKey);
    } catch { /* Si no se puede guardar, tampoco se puede borrar. */ }
    window.location.reload();
  }
  function animationFrame(now) {
    if (active && now >= nextGrowth) {
      if (latestPoint) createCard(latestPoint);
      const moved = lastPointerClient ? Math.hypot(latestPoint.x - seedPoint.x, latestPoint.y - seedPoint.y) : 0;
      nextGrowth = now + clamp(510 - moved * 1.4, 260, 510);
    }
    if (nodes.length && now - lastSave > 7000) saveMap();
    requestAnimationFrame(animationFrame);
  }

  stage.addEventListener('pointerdown', beginGrowth);
  stage.addEventListener('pointermove', movePointer);
  stage.addEventListener('pointerup', endPointer);
  stage.addEventListener('pointercancel', endPointer);
  stage.addEventListener('lostpointercapture', endPointer);
  stage.addEventListener('wheel', e => {
    e.preventDefault();
    zoomAt(scale * (e.deltaY < 0 ? 1.12 : .89), e.clientX, e.clientY);
  }, { passive: false });
  stage.addEventListener('contextmenu', e => e.preventDefault());
  document.querySelector('#zoomIn').addEventListener('click', () => { const { width, height } = stageSize(); zoomAt(scale * 1.2, width / 2, height / 2); });
  document.querySelector('#zoomOut').addEventListener('click', () => { const { width, height } = stageSize(); zoomAt(scale / 1.2, width / 2, height / 2); });
  document.querySelector('#fitMap').addEventListener('click', fitMap);
  document.querySelector('#restart').addEventListener('click', archiveCurrentMap);
  document.querySelector('#startOver').addEventListener('click', startFromBeginning);
  window.addEventListener('resize', () => { updateConnections(); });

  hintText.textContent = finePointer ? 'Mantené el click para sumar imágenes y palabras · rueda para zoom · click derecho + arrastre para desplazarte' : 'Mantené el dedo para sumar imágenes y palabras · pellizcá para acercar y desplazarte';
  restoreMap();
  updatePhaseUI();
  updateTransform();
  requestAnimationFrame(animationFrame);
})();
