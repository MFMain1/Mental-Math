/**
 * subject/config.js: everything that makes this app about one subject.
 *
 * The engine (src/components, src/utils, src/questions, scripts/) reads these values and never
 * names a subject itself. To make a new subject app, change this file and the other files in
 * src/subject/, plus the icons in public/. Leave the engine alone, so an engine improvement can
 * be copied from one subject app to another without touching its content.
 *
 * This file is plain data (no imports): the app, the build (vite.config.js) and the content
 * check (scripts/check-content.mjs) all read it.
 */
export default {
  /* ------------------------------------------------------------------ */
  /* Identity                                                            */
  /* ------------------------------------------------------------------ */

  // Storage key for progress on the device. Every app needs its own: all your GitHub Pages
  // apps live on the same site (<user>.github.io), so two apps with the same id would share
  // one save. Lowercase letters, digits and dashes. Never change it after you start studying.
  id: 'mental-math',

  name: 'Mental Math', // home screen title, install name and browser tab
  shortName: 'Mental Math', // label under the Home Screen icon (12 characters or fewer)
  description: 'Short lessons and daily practice, so you can run the numbers in your head when you need them. Works fully offline.',
  tagline: 'from quick sums to sound estimates', // Path tab: "N modules in N phases, <tagline>"

  /* ------------------------------------------------------------------ */
  /* Look                                                                */
  /* ------------------------------------------------------------------ */

  theme: {
    // Status bar, splash screen and the install background. Matches ink-900 in src/subject/theme.css.
    background: '#15181d',
    // One color per phase on the Path and Progress tabs: coral, mint, violet, sand, sky.
    phaseColors: ['#fa7470', '#7de3c6', '#9088f7', '#e3c08f', '#8fb8f0'],
    // The accent color for buttons, progress bars and the active tab is set in
    // src/subject/theme.css, where Tailwind can see it.
    // Simulation canvas colors (src/utils/draw.js COLORS). Place value keeps one color in every
    // picture: ones are mint (lime), tens are coral (pink), hundreds are violet.
    simColors: {
      panel: 'rgba(34, 39, 47, 0.94)',
      grid: 'rgba(170, 180, 195, 0.09)',
      gridMajor: 'rgba(170, 180, 195, 0.20)',
      axis: 'rgba(214, 220, 229, 0.55)',
      text: '#eceff3',
      muted: '#a3acb9',
      faint: '#6f7987',
      cyan: '#8fb8f0',
      amber: '#e3c08f',
      pink: '#fa7470',
      lime: '#7de3c6',
      violet: '#9088f7',
      green: '#7de3c6',
    },
    // Reference sheet diagram colors (src/components/diagrams/primitives.jsx C), same meaning.
    diagramColors: {
      axis: '#6f7987',
      text: '#a3acb9',
      cyan: '#8fb8f0',
      amber: '#e3c08f',
      pink: '#fa7470',
      violet: '#9088f7',
      lime: '#7de3c6',
    },
  },

  /* ------------------------------------------------------------------ */
  /* Words on screen                                                     */
  /* ------------------------------------------------------------------ */

  labels: {
    // The reference sheet that grows with every finished lesson (the Σ button in a lesson).
    // For a subject without equations call it "Key ideas", "Rules", "Glossary" and so on.
    reference: {
      tab: 'Methods', // bottom tab label
      title: 'Method sheet', // sheet heading
      item: 'method', // one entry, lower case
      items: 'methods', // several entries, lower case
      pinned: 'Methods on screen', // panel shown under a question
      pickTitle: 'Pick your method', // strategy step title
      buttonSymbol: 'shapes', // how the text refers to the header button
    },
    // The second reference tab (src/subject/data/mathMoves.json) is off: the method sheet already
    // holds every move this app teaches.
    skills: {
      enabled: false,
      tab: 'Number facts',
      title: 'Number facts',
      subtitle: 'Small facts the methods lean on',
      intro: 'The small facts the methods lean on, each with what it is, why it works and an example.',
      item: 'Number fact',
    },
    // Field names shown when a module is opened on the Path tab (from src/subject/data/curriculum.json).
    module: {
      concepts: 'You will be able to',
      refresher: 'Builds on',
      simulation: 'Touch picture',
    },
    // Text for a "preview" module that opens early (a module with "preview": true).
    previewNote: 'Preview module: open early so you can try it now.',
  },

  /* ------------------------------------------------------------------ */
  /* Timed practice                                                      */
  /* ------------------------------------------------------------------ */

  // For subjects that need speed as well as understanding: a sprint on Home with fresh problems
  // from the skills in src/subject/data/practice.json. Off until Module 1 brings the first real
  // skills: the starting skill check can only be taken once.
  practice: {
    enabled: false,
    seconds: 120, // length of a sprint
  },

  /* ------------------------------------------------------------------ */
  /* Teaching styles                                                     */
  /* ------------------------------------------------------------------ */

  // Every lesson plays the same card sequence. For mental math: a real moment when someone needs a
  // number now, a Euclid style picture (numbers as lengths, products as rectangles you can cut),
  // Arthur Benjamin's left to right method said out loud, and Enrico Fermi's habit of guessing the
  // size of an answer before working it out.
  teaching: {
    hook: {
      label: 'The Moment', // card 1: when the number is needed
      wonder: 'What makes it hard',
      relational: 'Compared with what?',
      begin: 'Begin',
    },
    picture: {
      label: 'See the Shape', // card 2: the picture to handle, before any method is named
      tryThis: 'Try this',
      locked: 'Move the picture first',
      reveal: 'What does the picture show?',
      shows: 'What the picture shows',
    },
    explain: {
      label: 'Say It From the Left', // card 3: plain words, spoken in the order you work
      toy: 'Small numbers first',
      what: 'What you do',
      measures: 'What the numbers stand for',
      why: 'Why we use it',
      everyday: 'In everyday life',
      show: 'Show the method',
      formula: 'The method',
      names: 'Now it has a name',
    },
    sanity: {
      label: 'Right Size?', // the size of the answer, at an extreme and under scaling
      limit: 'Push it to the extreme',
      scaling: 'Double it or halve it',
      reveal: 'Guess first, then check',
    },
  },

  /* ------------------------------------------------------------------ */
  /* Content rules (npm run check, which runs before every build)        */
  /* ------------------------------------------------------------------ */

  rules: {
    // Minimum derivation-first questions ("plan.derive") per lesson, per module and per exam,
    // by phase id. Phases not listed use "default". All 0 here: difficulty rises with the size of
    // the numbers and the target times, not with derivations.
    ramp: {
      default: { lesson: 0, module: 0, exam: 0 },
    },
    moduleExamMin: 6, // questions in every end-of-module exam
    phaseExamPerModule: 3, // questions per written module in every end-of-phase exam
    equationsPerLesson: 1, // sheet entries every lesson adds (0 turns the rule off)
    questionsShowEquations: true, // every graded question lists sheet entries or has a plan
    keypadNeedsPlan: true, // every number-answer question has strategy coaching ("plan")
    firstStepSimulation: true, // every lesson opens on a simulation (picture before symbols)
    sanityKinds: ['limit', 'scaling'], // sanity check kinds every lesson's questions must include
    hookMaxSentences: 3, // the opening story stays short
    deepDive: { sections: 2, reading: 2 }, // minimum offline sections and chapter pointers per lesson
    meaningMax: 140, // characters in an equation's one-line meaning
    // Words the content may not use (whole words, any case). Titles and book names are exempt.
    bannedWords: [
      'delve', 'intricate', 'tapestry', 'pivotal', 'underscore', 'underscores', 'underscored', 'landscape',
      'foster', 'testament', 'enhance', 'enhances', 'enhanced', 'crucial', 'showcase', 'vibrant', 'realm',
      'seamless', 'seamlessly', 'robust', 'leverage', 'elevate', 'embark', 'unlock', 'unlocks', 'unlocked',
      'harness', 'meticulous', 'meticulously', 'garner', 'interplay', 'journey', 'game-changer',
    ],
    // Text the content may not contain (exact, case sensitive), with the reason shown on a match.
    bannedText: [{ text: 'ChemE', why: 'use an everyday application instead of a ChemE bridge' }],
  },
}
