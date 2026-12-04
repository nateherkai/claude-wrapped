// Claude Wrapped: text the scanner writes into the page data, per language.
// English lives in wrapped.mjs; other languages override it here, keyed the same way.
// The page's own text is translated in assets/template.html.

export const LANGS = { en: 'en', 'pt': 'pt-BR', 'pt-br': 'pt-BR' };
export const normLang = v => LANGS[String(v || 'en').toLowerCase()] || 'en';

// Portuguese is gendered: --gender f picks the feminine forms, anything else the masculine (the generic form).
export function strings(lang, gender) {
  if (lang !== 'pt-BR') return null;
  const G = (f, m) => (gender === 'f' ? f : m);
  return {
    personas: {
      architect: { name: G('A Arquiteta', 'O Arquiteto'), tagline: 'Você veio para construir, e construiu muito.', desc: 'A maior parte do seu tempo com o Claude virou coisa feita: arquivos novos, grandes edições, sistemas inteiros. Você pensa na planta e deixa o Claude assentar os tijolos.' },
      owl: { name: 'A Coruja', tagline: 'Suas melhores ideias aparecem depois que escurece.', desc: 'Boa parte dos seus prompts chegou depois das 21h. Enquanto todo mundo dormia, você e o Claude estavam entregando.' },
      lark: { name: G('A Madrugadora', 'O Madrugador'), tagline: 'Primeiro o café, depois o Claude.', desc: 'Você rende mais antes de a maioria das pessoas abrir o notebook. É de manhã que a mágica acontece.' },
      delegator: { name: G('A Delegadora', 'O Delegador'), tagline: `Por que fazer ${G('sozinha', 'sozinho')} se dá para comandar um time?`, desc: 'Você criou subagentes como quem tem orçamento infinito para contratar. Você usa o Claude como um time, não como um chat.' },
      shipper: { name: G('A Entregadora', 'O Entregador'), tagline: 'Se não tem commit, não aconteceu.', desc: 'Suas sessões terminam em commits. Para você, o Claude é um colega que precisa colocar as coisas no ar.' },
      toolsmith: { name: G('A Ferramenteira', 'O Ferramenteiro'), tagline: 'Você criou as ferramentas que criam as coisas.', desc: 'Skills, comandos e conectores movem o seu fluxo de trabalho. Você transformou o Claude na sua própria máquina sob medida.' },
      marathoner: { name: G('A Maratonista', 'O Maratonista'), tagline: 'Você não abre uma sessão. Você se muda para ela.', desc: 'Suas sessões são longas e profundas. Quando você pega um problema, fica com ele até resolver.' },
      speedrunner: { name: G('A Speedrunner', 'O Speedrunner'), tagline: 'Entra, resolve, próxima.', desc: 'Muitas sessões curtas e certeiras. Você sabe exatamente o que quer, pede e segue em frente.' },
      wordsmith: { name: G('A Escritora', 'O Escritor'), tagline: 'Seu teclado tem voz.', desc: 'Roteiros, posts, e-mails e esboços. O Claude foi mais seu parceiro de escrita do que de código.' },
      detective: { name: G('A Detetive', 'O Detetive'), tagline: 'Nenhum bug sobrevive a você.', desc: 'Você passou o ano caçando o que estava quebrado e por quê. Mensagem de erro não te assusta: ela mostra onde procurar.' },
      explorer: { name: G('A Exploradora', 'O Explorador'), tagline: 'Um projeto novo a cada piscada.', desc: 'Você passou por mais projetos do que muita gente toca numa carreira inteira. Curiosidade é o seu sistema operacional.' },
      diplomat: { name: G('A Diplomata', 'O Diplomata'), tagline: 'Educação, até com máquinas.', desc: `Você disse "por favor" e "${G('obrigada', 'obrigado')}" mais do que quase todo mundo. Quando a IA dominar o mundo, você está na lista dos protegidos.` },
    },
    legend: {
      B: [G('Construtora', 'Construtor'), 'Você escreve mais do que lê.'], R: [G('Leitora', 'Leitor'), 'Você explora antes de mexer em qualquer coisa.'],
      D: [G('Delegadora', 'Delegador'), 'Você passa trabalho para subagentes.'], S: ['Solo', 'Você e o Claude, um a um.'],
      O: ['Coruja', 'Seu pico é tarde.'], L: ['Cotovia', 'Seu pico é cedo.'],
      M: ['Maratona', 'Sessões longas e profundas.'], Q: [G('Rápida', 'Rápido'), 'Sessões curtas e certeiras.'],
    },
    traits: { Builder: G('Construtora', 'Construtor'), 'Night owl': 'Coruja', Delegator: G('Delegadora', 'Delegador'), Marathoner: G('Maratonista', 'Maratonista') },
    // The clock slide reads "Você é <article> <label>."
    clock: {
      'Night Owl': ['uma', 'Coruja da madrugada'], 'Early Bird': [G('uma', 'um'), G('Madrugadora', 'Madrugador')],
      'Morning Builder': [G('uma', 'um'), G('Construtora da manhã', 'Construtor da manhã')],
      'Afternoon Grinder': [G('uma', 'um'), G('Operária da tarde', 'Operário da tarde')],
      'Evening Shipper': [G('uma', 'um'), G('Entregadora da noite', 'Entregador da noite')],
    },
    useCases: {
      'Building apps & sites': 'Apps e sites', 'Fixing bugs': 'Corrigir bugs', 'Automation & agents': 'Automação e agentes',
      'Writing & content': 'Escrita e conteúdo', 'Data & analysis': 'Dados e análise', 'Research & learning': 'Pesquisa e estudo',
      'Design & media': 'Design e mídia', 'DevOps & setup': 'Configuração e deploy', 'Refactoring & cleanup': 'Refatorar e organizar',
      'Testing & review': 'Testes e revisão', 'Everything else': 'Todo o resto',
    },
    hour: h => `${h}h`,
  };
}
