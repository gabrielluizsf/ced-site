// Every user-facing string, in both languages.
const pt = {
  meta: {
    title: 'Ced — Editor de código para Linux e Windows',
    description: 'Editor de código para Linux e Windows, feito em Rust, com LSP, terminal embutido, 8 temas, extensões em TypeScript e seus agentes de IA ao vivo.',
  },
  nav: { app: 'O app', features: 'Recursos', extensions: 'Extensões', install: 'Instalar', language: 'Idioma', main: 'Principal', skip: 'Pular para o conteúdo' },
  hero: {
    kicker: 'SISTEMA ONLINE',
    lead: 'Feito em Rust, com LSP e terminal embutido. Você escolhe as cores, cria extensões em TypeScript e acompanha seus agentes de IA trabalhando.',
    cta: 'Instalar o Ced',
    secondary: 'Ver o app',
    platforms: 'Para Linux e Windows',
  },
  showcase: {
    title: 'Oito temas, uma janela',
    lead: 'Fotos do próprio editor. Escolha uma tela e um tema: o site muda junto.',
    picker: 'Tema',
    view: 'Tela',
    views: { editor: 'Editor', agents: 'Agentes', extensions: 'Extensões' },
    alt: {
      editor: 'O Ced com um arquivo Rust aberto, a árvore de arquivos e o terminal com a saída do programa',
      agents: 'Grafo ao vivo com quatro agentes de IA, as mensagens entre eles e as etapas da tarefa',
      extensions: 'Tela de extensões do Ced: campo para instalar, a lista com chaves para ligar e desligar e as permissões da extensão Git',
    },
  },
  features: {
    title: 'O que vem no editor',
    lead: 'O essencial para abrir um projeto e trabalhar nele.',
    languages: 'Linguagens com LSP',
    items: [
      ['LSP', 'Autocompletar, ir para definição, documentação do símbolo, erros e avisos.', 'Ctrl+Space'],
      ['Terminal embutido', 'Vários terminais, com divisões lado a lado ou empilhadas.', "Ctrl+'"],
      ['Agentes ao vivo', 'Um grafo de quem criou quem, o que cada agente roda agora e as mensagens entre eles: Claude Code, Codex e OpenCode.', 'IA'],
      ['Controlável por IA', 'Seus agentes abrem arquivos, leem os problemas, rodam os testes e mostram as etapas do trabalho no Ced.', 'MCP'],
      ['Busca rápida', 'Encontre arquivos e conteúdo do projeto.', 'Ctrl+P'],
      ['Executar e testar', 'Rode o arquivo ou projeto atual, ou as suítes de teste, no terminal.', 'F5'],
      ['Do seu jeito', 'Troque os atalhos e o tema, ou instale temas e linguagens novos por extensão.', 'Ajustes'],
      ['Feito em Rust', 'Código aberto com licença MIT.', 'Rust'],
    ],
  },
  extensions: {
    title: 'Extensões que dizem o que vão fazer',
    lead: 'Extensões são escritas em TypeScript. Git, Docker e Agents já vêm no Ced. Antes de instalar, você revisa o que cada uma pede.',
    points: [
      ['Permissões declaradas', 'Programas que pode executar, acesso à pasta do projeto e partes da interface que altera. O que não foi declarado, o motor bloqueia.'],
      ['Mais permissões, nova revisão', 'Se a extensão instalada passar a pedir mais do que você aceitou, ela é bloqueada até você reinstalar e revisar.'],
      ['Fácil de instalar', 'Cole um link do GitHub ou escolha uma pasta. Não é preciso instalar mais nada para rodar TypeScript.'],
    ],
    warning: 'A rede de um programa externo não é filtrada: quem pode executar o git consegue o que o git consegue. Instale só de quem você confia.',
    example: 'Exemplo: permissões da extensão Git',
  },
  install: {
    title: 'Instalar',
    lead: 'Um comando no terminal, sem sudo nem administrador. O script baixa a versão mais recente do GitHub e confere o SHA-256 antes de instalar.',
    tabs: 'Sistema operacional',
    linux: 'Linux x86_64, no terminal:',
    windows: 'Windows 64 bits, no PowerShell:',
    copy: 'Copiar', copied: 'Copiado!', failed: 'Selecione e copie',
    view: 'Ver o script',
    releases: 'Versões no GitHub',
  },
  footer: { tagline: 'Ced — editor de código customizável, para Linux e Windows.', source: 'Código no GitHub', top: 'Voltar ao topo' },
};

export type Dictionary = typeof pt;

const en: Dictionary = {
  meta: {
    title: 'Ced — The code editor you make your own',
    description: 'Code editor for Linux and Windows, built in Rust, with LSP, an embedded terminal, 8 themes, TypeScript extensions and a live view of your AI agents.',
  },
  nav: { app: 'The app', features: 'Features', extensions: 'Extensions', install: 'Install', language: 'Language', main: 'Main', skip: 'Skip to content' },
  hero: {
    kicker: 'SYSTEM ONLINE',
    lead: 'Built in Rust, with LSP and an embedded terminal. Pick the colours, write extensions in TypeScript and watch your AI agents at work.',
    cta: 'Install Ced',
    secondary: 'See the app',
    platforms: 'For Linux and Windows',
  },
  showcase: {
    title: 'Eight themes, one window',
    lead: 'Pictures of the editor itself. Pick a screen and a theme: the page changes with it.',
    picker: 'Theme',
    view: 'Screen',
    views: { editor: 'Editor', agents: 'Agents', extensions: 'Extensions' },
    alt: {
      editor: 'Ced with a Rust file open, the file tree and the terminal showing the program’s output',
      agents: 'Live graph of four AI agents, the messages between them and the steps of the task',
      extensions: 'Ced’s extensions screen: a field to install one, the list with on/off switches and the Git extension’s permissions',
    },
  },
  features: {
    title: 'What is in the editor',
    lead: 'The essentials to open a project and work on it.',
    languages: 'Languages with LSP',
    items: [
      ['LSP', 'Completion, go to definition, symbol documentation, errors and warnings.', 'Ctrl+Space'],
      ['Embedded terminal', 'Several terminals, split side by side or stacked.', "Ctrl+'"],
      ['Live agents', 'A graph of who created whom, what each agent is running now and the messages between them: Claude Code, Codex and OpenCode.', 'AI'],
      ['AI controllable', 'Your agents open files, read the problems, run the tests and show the steps of their work in Ced.', 'MCP'],
      ['Quick search', 'Find files and contents across the project.', 'Ctrl+P'],
      ['Run and test', 'Run the current file or project, or the test suites, in the terminal.', 'F5'],
      ['Your way', 'Change the shortcuts and the theme, or add themes and languages with extensions.', 'Settings'],
      ['Built in Rust', 'Open source under the MIT license.', 'Rust'],
    ],
  },
  extensions: {
    title: 'Extensions that say what they will do',
    lead: 'Extensions are written in TypeScript. Git, Docker and Agents come with Ced. Before installing, you review what each one asks for.',
    points: [
      ['Declared permissions', 'Programs it may run, access to the project folder and the parts of the interface it changes. Anything undeclared is blocked by the engine.'],
      ['More permissions, new review', 'If an installed extension starts asking for more than you accepted, it is blocked until you reinstall and review it.'],
      ['Easy to install', 'Paste a GitHub link or choose a folder. Nothing else is needed to run TypeScript.'],
    ],
    warning: 'The network access of an external program is not filtered: whoever may run git can do what git can do. Only install from people you trust.',
    example: 'Example: the Git extension’s permissions',
  },
  install: {
    title: 'Install',
    lead: 'One command in your terminal, no sudo or administrator. The script downloads the latest release from GitHub and checks its SHA-256 before installing.',
    tabs: 'Operating system',
    linux: 'Linux x86_64, in a terminal:',
    windows: '64-bit Windows, in PowerShell:',
    copy: 'Copy', copied: 'Copied!', failed: 'Select and copy',
    view: 'View the script',
    releases: 'Releases on GitHub',
  },
  footer: { tagline: 'Ced — a customizable code editor for Linux and Windows.', source: 'Source on GitHub', top: 'Back to top' },
};

export const dictionaries = { pt, en };
export type Locale = keyof typeof dictionaries;
