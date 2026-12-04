// Claude Wrapped: helpers shared by the Claude Code scanner and the claude.ai chat export reader.

export const GAP_CAP_MS = 10 * 60 * 1000; // idle gaps longer than this do not count as active time

// Use-case "genres", scored from the first prompts of each session or chat.
export const CATEGORIES = [
  ['Building apps & sites', /\b(build|app|website|site|landing page|component|frontend|front-end|react|next\.?js|ui|page|feature|implement|dashboard|game|prototype|mvp|extension)\b/g],
  ['Fixing bugs', /\b(bug|bugs|error|errors|fix|fixing|broken|crash|crashing|failing|fails|doesn'?t work|not working|issue|traceback|exception|stack trace|debug)\b/g],
  ['Automation & agents', /\b(automate|automation|workflow|n8n|zapier|make\.com|agent|agents|cron|schedule|scheduled|webhook|integration|mcp|pipeline|bot|scrape|scraper)\b/g],
  ['Writing & content', /\b(write|writing|rewrite|script|post|linkedin|email|copy|blog|article|caption|newsletter|youtube|outline|tweet|thread|hook|title|description|proposal)\b/g],
  ['Data & analysis', /\b(data|analy[sz]e|analysis|csv|spreadsheet|sheet|excel|chart|report|metrics|sql|database|numbers|stats|dashboard|forecast)\b/g],
  ['Research & learning', /\b(research|explain|what is|how does|how do|learn|compare|summari[sz]e|understand|teach|why does|find out)\b/g],
  ['Design & media', /\b(design|logo|thumbnail|image|images|video|animation|animate|color|font|style|brand|branding|figma|render|edit|photo|music)\b/g],
  ['DevOps & setup', /\b(deploy|deployment|install|setup|set up|config|configure|server|docker|git|github|vercel|netlify|env|ssh|vps|aws|domain|dns|ci)\b/g],
  ['Refactoring & cleanup', /\b(refactor|clean ?up|organi[sz]e|rename|simplify|restructure|reorgani[sz]e|migrate|migration|tidy)\b/g],
  ['Testing & review', /\b(test|tests|testing|review|audit|verify|check|qa|lint|coverage)\b/g],
];

// Whole-word matcher that also works for accented words (\b only knows ASCII letters).
const words = (list, flags = 'gu') => new RegExp(`(?<![\\p{L}\\p{N}_])(?:${list})(?![\\p{L}\\p{N}_])`, flags);

// Portuguese keywords for the same genres, so prompts written in Portuguese are scored too.
// Counted on top of the English ones, whatever language the page is shown in.
export const CATEGORIES_PT = {
  'Building apps & sites': words('construir|construa|desenvolver|desenvolva|aplicativo|p[áa]gina|componente|telas?|funcionalidade|implementar|implemente|jogo|prot[óo]tipo|sistema|plataforma|extens[ãa]o'),
  'Fixing bugs': words('erro|erros|corrigir|corrija|corrige|consertar|conserta|conserte|quebrado|quebrou|travando|travou|falha|falhando|n[ãa]o funciona|n[ãa]o est[áa] funcionando|depurar'),
  'Automation & agents': words('automatizar|automatize|automa[çc][ãa]o|fluxo|agente|agentes|agendar|agendado|agendamento|integra[çc][ãa]o|rob[ôo]|raspar'),
  'Writing & content': words('escrever|escreva|reescrever|reescreva|texto|roteiro|roteiros|legenda|legendas|artigo|reda[çc][ãa]o|carta|t[íi]tulo|descri[çc][ãa]o|proposta|curr[íi]culo|carrossel'),
  'Data & analysis': words('dados|analisar|analise|an[áa]lise|planilha|tabela|gr[áa]fico|relat[óo]rio|m[ée]tricas|n[úu]meros|estat[íi]sticas|previs[ãa]o'),
  'Research & learning': words('pesquisar|pesquise|pesquisa|explique|explicar|o que [ée]|como funciona|como fa[çc]o|aprender|comparar|compare|resuma|resumir|resumo|entender|me ensine|ensinar|estudar|estudo|prova|flashcards|mat[ée]ria|aula'),
  'Design & media': words('imagem|imagens|v[íi]deo|anima[çc][ãa]o|cor|cores|fonte|estilo|marca|identidade visual|foto|fotos|m[úu]sica|capa|banner|paleta|logotipo'),
  'DevOps & setup': words('instalar|instale|instala[çc][ãa]o|configurar|configure|configura[çc][ãa]o|servidor|publicar|dom[íi]nio'),
  'Refactoring & cleanup': words('refatorar|refatore|limpar|organizar|organize|renomear|renomeie|simplificar|simplifique|reorganizar|migrar|migra[çc][ãa]o'),
  'Testing & review': words('testar|teste|testes|revisar|revise|revis[ãa]o|auditar|verificar|verifique|conferir|confira|checar'),
};

export function categorize(text) {
  if (!text) return 'Everything else';
  const t = text.toLowerCase();
  let cat = null, best = 0;
  for (const [name, re] of CATEGORIES) {
    const n = (t.match(re) || []).length + (t.match(CATEGORIES_PT[name]) || []).length;
    if (n > best) { best = n; cat = name; }
  }
  return cat || 'Everything else';
}

export const pad = n => (n < 10 ? '0' + n : '' + n);
export const dayKey = d => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
export const inc = (o, k, n = 1) => { o[k] = (o[k] || 0) + n; };

export function wordCount(s) {
  let n = 0, inWord = false;
  for (let i = 0; i < s.length; i++) {
    const c = s.charCodeAt(i);
    const ws = c === 32 || c === 10 || c === 9 || c === 13;
    if (!ws && !inWord) { n++; inWord = true; } else if (ws) inWord = false;
  }
  return n;
}

export function newAgg() {
  return {
    files: 0, bytes: 0, subagentFiles: 0,
    models: {},               // model -> { msgs, input, output, cacheRead, cacheWrite }
    tools: {}, skills: {}, slash: {}, mcp: {}, agentTypes: {}, langs: {},
    hours: new Array(24).fill(0), weekdays: new Array(7).fill(0),
    days: {},                 // YYYY-MM-DD -> { prompts, msgs, minutes, tokens, sessions }
    sessions: [],
    prompts: 0, promptWords: 0, slashPrompts: 0,
    please: 0, thanks: 0, sorry: 0, swears: 0, pushback: 0, allCaps: 0, questions: 0, wow: 0,
    interrupts: 0, absolutelyRight: 0, greatQuestion: 0, claudeWords: 0, assistantTurns: 0,
    gitCommits: 0, gitPushes: 0, webSearches: 0, webFetches: 0, subagentsSpawned: 0, todoUpdates: 0,
    linesWritten: 0, filesTouched: 0,
    entrypoints: {}, versions: {},
    firstPrompt: null, longestPrompt: null,
  };
}

// The receipts in Portuguese.
const PT_PLEASE = words('por favor|pfv|pf|porfa', 'u');
const PT_THANKS = words('obrigad[oa]s?|brigad[oa]|obg|valeu|vlw|agrade[çc]o', 'u');
const PT_SORRY = words('desculpa|desculpe|foi mal|perd[ãa]o', 'u');
const PT_SWEARS = words('porra|caralho|merda|pqp|vsf|aff+s?', 'u');
const PT_PUSHBACK = words('t[áa] errad[oa]|est[áa] errad[oa]|ainda n[ãa]o (funciona|funcionou|deu certo|mudou)|ainda (t[áa]|est[áa]) (errad[oa]|quebrad[oa])|n[ãa]o era isso|n[ãa]o funcionou|tenta de novo|tente de novo|voc[êe] quebrou', 'u');
const PT_WOW = words('uau|incr[íi]vel|perfeit[oa]|lind[oa]|amei|adorei|maravilhos[oa]|sensacional', 'u');
const PT_RIGHT = words('absolutamente cert[oa]|toda a? ?raz[ãa]o', 'iu');
const PT_GREATQ = words('[óo]tima pergunta|excelente pergunta', 'iu');

// Counts one human prompt into the aggregate: words, the receipts, questions, and ALL CAPS.
// Returns the prompt's word count.
export function scorePrompt(A, prompt) {
  const words = wordCount(prompt);
  A.promptWords += words;
  const low = prompt.toLowerCase();
  if (/\b(please|pls|plz)\b/.test(low) || PT_PLEASE.test(low)) A.please++;
  if (/\b(thank you|thanks|thx|ty|appreciate it)\b/.test(low) || PT_THANKS.test(low)) A.thanks++;
  if (/\b(sorry|my bad|apologies)\b/.test(low) || PT_SORRY.test(low)) A.sorry++;
  if (/\b(wtf|wth|ffs|fuck\w*|shit\w*|damn\w*|goddamn|ugh+|bruh)\b/.test(low) || PT_SWEARS.test(low)) A.swears++;
  if (/\b(that'?s wrong|still (not|broken|doesn'?t|isn'?t)|not what i (asked|wanted)|doesn'?t work|try again|you broke|nope)\b/.test(low) || PT_PUSHBACK.test(low)) A.pushback++;
  if (/\b(wow|amazing|incredible|perfect|beautiful|love it|nailed it|awesome|insane)\b/.test(low) || PT_WOW.test(low)) A.wow++;
  if (prompt.includes('?')) A.questions++;
  const letters = prompt.replace(/[^A-Za-z]/g, '');
  if (letters.length >= 12 && letters.replace(/[^A-Z]/g, '').length / letters.length > 0.75) A.allCaps++;
  return words;
}

// Counts one Claude reply's text: words and the catchphrases.
export function scoreReply(A, text) {
  A.claudeWords += wordCount(text);
  if (/absolutely right/i.test(text) || PT_RIGHT.test(text)) A.absolutelyRight++;
  if (/great question/i.test(text) || PT_GREATQ.test(text)) A.greatQuestion++;
}
