// Claude Wrapped: translations for the strings the script writes into the page data.
// The page itself (assets/template.html) carries its own strings next to the English ones.
//
// Add a language by adding a block keyed by its code. Gendered strings are [masculine, feminine];
// --gender f picks the second form, anything else the first.

export const LANGS = ['en', 'es'];

export const ES = {
  archetypes: {
    architect: { name: ['El Arquitecto', 'La Arquitecta'], tagline: 'Viniste a construir, y construiste mucho.',
      desc: 'Casi todo tu tiempo con Claude fue para crear: archivos nuevos, cambios grandes, sistemas enteros. Tú piensas en planos y Claude pone los ladrillos.' },
    owl: { name: ['El Noctámbulo', 'La Noctámbula'], tagline: 'Tus mejores ideas llegan de noche.',
      desc: 'Buena parte de tus prompts llegaron después de las 21:00. Mientras los demás dormían, Claude y tú seguíais sacando cosas adelante.' },
    lark: { name: ['El Madrugador', 'La Madrugadora'], tagline: 'Primero café, luego Claude.',
      desc: 'Haces tu mejor trabajo antes de que la mayoría abra el portátil. Tus mañanas son donde ocurre la magia.' },
    delegator: { name: ['El Delegador', 'La Delegadora'], tagline: '¿Para qué trabajar en solitario si puedes dirigir un equipo?',
      desc: 'Lanzabas subagentes como quien tiene presupuesto ilimitado para contratar. Usas Claude como un equipo, no como un chat.' },
    shipper: { name: ['El Lanzador', 'La Lanzadora'], tagline: 'Si no está en un commit, no ha pasado.',
      desc: 'Tus sesiones acaban en commits. Tratas a Claude como un compañero que tiene que sacar el trabajo por la puerta.' },
    toolsmith: { name: ['El Forjador', 'La Forjadora'], tagline: 'Construiste las herramientas que construyen las cosas.',
      desc: 'Skills, comandos y conectores mueven tu forma de trabajar. Has convertido a Claude en tu propia máquina a medida.' },
    marathoner: { name: ['El Maratoniano', 'La Maratoniana'], tagline: 'Tú no empiezas una sesión: te mudas a ella.',
      desc: 'Tus sesiones son largas y profundas. Cuando coges un problema, no lo sueltas hasta terminarlo.' },
    speedrunner: { name: ['El Speedrunner', 'La Speedrunner'], tagline: 'Entrar, terminar, siguiente.',
      desc: 'Muchas sesiones cortas y certeras. Sabes exactamente lo que quieres, lo pides y pasas a otra cosa.' },
    wordsmith: { name: ['El Orfebre de Palabras', 'La Orfebre de Palabras'], tagline: 'Tu teclado tiene voz propia.',
      desc: 'Guiones, posts, correos y esquemas. Claude fue más tu compañero de escritura que de código.' },
    detective: { name: ['El Detective', 'La Detective'], tagline: 'Ningún bug sobrevive contigo.',
      desc: 'Pasaste el año cazando qué fallaba y por qué. Los mensajes de error no te asustan: te dicen dónde mirar.' },
    explorer: { name: ['El Explorador', 'La Exploradora'], tagline: 'Un proyecto nuevo cada vez que parpadeas.',
      desc: 'Has saltado entre más proyectos de los que mucha gente toca en toda su carrera. La curiosidad es tu sistema operativo.' },
    diplomat: { name: ['El Diplomático', 'La Diplomática'], tagline: 'Buenos modales, incluso con las máquinas.',
      desc: 'Dijiste «por favor» y «gracias» más que casi nadie. Cuando las IA tomen el control, estarás en la lista buena.' },
  },
  // The four-letter code gets Spanish letters so each one matches its word.
  codeLetters: { B: 'C', R: 'L', D: 'D', S: 'S', O: 'N', L: 'M', M: 'F', Q: 'R' },
  legend: {
    B: [['Constructor', 'Constructora'], 'Escribes más de lo que lees.'],
    R: [['Lector', 'Lectora'], 'Exploras antes de tocar nada.'],
    D: [['Delegador', 'Delegadora'], 'Repartes el trabajo entre subagentes.'],
    S: [['Solo', 'Sola'], 'Claude y tú, cara a cara.'],
    O: [['Noctámbulo', 'Noctámbula'], 'Rindes más tarde.'],
    L: [['Madrugador', 'Madrugadora'], 'Rindes más temprano.'],
    M: [['Fondista', 'Fondista'], 'Sesiones largas y profundas.'],
    Q: [['Rápido', 'Rápida'], 'Sesiones cortas y certeras.'],
  },
  clock: {
    'Night Owl': ['noctámbulo', 'noctámbula'],
    'Early Bird': ['madrugador', 'madrugadora'],
    'Morning Builder': ['constructor de mañanas', 'constructora de mañanas'],
    'Afternoon Grinder': ['currante de tarde', 'currante de tarde'],
    'Evening Shipper': ['lanzador de tarde-noche', 'lanzadora de tarde-noche'],
  },
  traits: { Builder: 'Construir', 'Night owl': 'De noche', Delegator: 'Delegar', Marathoner: 'Sesiones largas' },
  genres: {
    'Building apps & sites': 'Apps y webs',
    'Fixing bugs': 'Arreglar bugs',
    'Automation & agents': 'Automatización y agentes',
    'Writing & content': 'Escritura y contenido',
    'Data & analysis': 'Datos y análisis',
    'Research & learning': 'Investigar y aprender',
    'Design & media': 'Diseño y multimedia',
    'DevOps & setup': 'DevOps y configuración',
    'Refactoring & cleanup': 'Refactorizar y ordenar',
    'Testing & review': 'Tests y revisión',
    'Everything else': 'Todo lo demás',
  },
  benchmark: 'Anthropic: unos 13 $ por desarrollador y día activo, menos de 30 $ para el 90 % de los usuarios',
};

// Rewrites the display strings in the page data. Keys used for logic (useCases[].key) stay in English.
export function localize(data, lang, gender) {
  if (lang !== 'es') return data;
  const g = v => (Array.isArray(v) ? v[gender === 'f' ? 1 : 0] : v);
  const p = data.personality;
  const a = ES.archetypes[p.key];
  if (a) Object.assign(p, { name: g(a.name), tagline: a.tagline, desc: a.desc });
  if (ES.archetypes[p.runnerUpKey]) p.runnerUp = g(ES.archetypes[p.runnerUpKey].name);
  p.code = p.code.split('').map(c => ES.codeLetters[c] || c).join('');
  p.legend = p.legend.map(l => ({ letter: ES.codeLetters[l.letter] || l.letter, word: g(ES.legend[l.letter][0]), line: ES.legend[l.letter][1] }));
  p.traits = p.traits.map(t => ({ ...t, label: ES.traits[t.label] || t.label }));
  if (data.clock) {
    data.clock.label = g(ES.clock[data.clock.label] || data.clock.label);
    data.clock.peakLabel = `${String(data.clock.peakHour).padStart(2, '0')}:00`;
  }
  data.useCases = (data.useCases || []).map(u => ({ ...u, name: ES.genres[u.key] || u.name }));
  data.langs = (data.langs || []).map(l => (l.name === 'Plain text' ? { ...l, name: 'Texto plano' } : l));
  // Fixed names the claude.ai export reader gives its chats (scripts/chat-export.mjs).
  const proj = n => ({ 'Claude app chats': 'Chats de la app de Claude', 'the Claude app': 'la app de Claude' })[n] || n;
  data.projects = (data.projects || []).map(x => ({ ...x, name: proj(x.name) }));
  if (data.firstPrompt) data.firstPrompt.project = proj(data.firstPrompt.project);
  if (data.longestSession) data.longestSession.project = proj(data.longestSession.project);
  if (data.chat?.longest?.name === 'Untitled chat') data.chat.longest.name = 'Chat sin título';
  if (data.value) data.value.benchmark = ES.benchmark;
  return data;
}
