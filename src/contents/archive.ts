import { ArchiveProject } from "~/validations/archive";

/** Newest first. Each has a write-up in `src/markdown/archive/{slug}.mdx`. */
const archiveContent: ArchiveProject[] = [
  {
    slug: "magnetic-induction-tomography",
    title: "Magnetic induction tomography",
    year: "2024",
    stage: "university",
    team: false,
    tags: ["Python", "PyTorch", "Deep learning"],
    summary:
      "My dissertation: using deep learning to turn magnetic sensor readings into images of metal objects.",
    cover: "magnetic-induction-tomography/sensor",
    repos: [
      {
        label: "Repository",
        name: "EE40140-Magnetic-Induction-Tomography",
      },
    ],
  },
  {
    slug: "eeg-spikes",
    title: "Brain signal classification",
    year: "2023",
    stage: "university",
    team: false,
    tags: ["Python", "Signal processing", "Machine learning"],
    summary:
      "Finding and classifying neuron spikes in increasingly noisy brain recordings.",
    cover: "eeg-spikes/clean",
    repos: [
      {
        label: "Repository",
        name: "EE40094-EEG-Spike-Classification-Coursework",
      },
    ],
  },
  {
    slug: "water-tester",
    title: "Handheld water-quality tester",
    year: "2023",
    stage: "university",
    team: true,
    tags: ["React Native", "TypeScript", "Redux", "Firebase", "Bluetooth"],
    summary:
      "A team-designed handheld water tester, and the mobile app I built to collect, chart and map its readings.",
    cover: "water-tester/render-1",
    repos: [],
  },
  {
    slug: "image-filtering",
    title: "Radar and ultrasound image filtering",
    year: "2023",
    stage: "university",
    team: false,
    tags: ["Python", "Image processing"],
    summary:
      "Comparing 14 noise-reduction filters to find which best prepares an image for edge detection.",
    cover: "image-filtering/edges-island",
    repos: [
      {
        label: "Repository",
        name: "EE40054-Image-Filtering-Coursework",
      },
    ],
  },
  {
    slug: "genetic-algorithms",
    title: "Genetic algorithms",
    year: "2023",
    stage: "university",
    team: false,
    tags: ["Python", "Optimisation"],
    summary:
      "Writing a genetic algorithm and measuring which settings help it find a solution faster.",
    cover: "genetic-algorithms/heatmap-mutation",
    repos: [
      {
        label: "Repository",
        name: "EE40094-Genetic-Algorithms-Coursework",
      },
    ],
  },
  {
    slug: "neural-networks",
    title: "Neural network from scratch",
    year: "2023",
    stage: "university",
    team: false,
    tags: ["Python", "NumPy", "Machine learning"],
    summary:
      "A neural network written by hand that reads handwritten digits with 98.32% accuracy.",
    cover: "neural-networks/learning-rate",
    repos: [
      {
        label: "Repository",
        name: "EE40094-Neural-Networks-Coursework",
      },
    ],
  },
  {
    slug: "parallel-computing",
    title: "Parallel computing in C",
    year: "2022–2023",
    stage: "university",
    team: false,
    tags: ["C", "MPI", "Threads"],
    summary:
      "Solving one numerical problem with threads and with a computing cluster, and measuring when each pays off.",
    cover: "parallel-computing/distributed-size",
    repos: [
      {
        label: "Distributed memory",
        name: "CM30225-Distributed-Memory-Coursework",
      },
      {
        label: "Shared memory",
        name: "CM30225-Shared-Memory-Coursework",
      },
    ],
  },
  {
    slug: "unity-games",
    title: "Unity 3D games",
    year: "2022",
    stage: "personal",
    team: false,
    tags: ["Unity", "C#", "Game"],
    summary:
      "Four small 3D games built while learning Unity with GameDev.tv, ending with a tower defence game that finds its own paths.",
    cover: "unity-games/argon-assault",
    repos: [
      {
        label: "Realm Rush",
        name: "GameDevTV-Unity3D-RealmRush",
      },
      {
        label: "Argon Assault",
        name: "GameDevTV-Unity3D-ArgonAssault",
      },
      {
        label: "Project Boost",
        name: "GameDevTV-Unity3D-ProjectBoost",
      },
      {
        label: "Obstacle Course",
        name: "GameDevTV-Unity3D-ObstacleCourse",
      },
    ],
  },
  {
    slug: "university-rpg",
    title: "University RPG",
    year: "2021–2022",
    stage: "personal",
    team: false,
    tags: ["Unity", "C#", "Game"],
    summary:
      "An unfinished 2D role-playing game about student life, with an explorable halls of residence and an inventory.",
    cover: "university-rpg/halls",
    repos: [
      {
        label: "Repository",
        name: "University-RPG",
      },
    ],
  },
  {
    slug: "wordle-solver",
    title: "Wordle solver",
    year: "2022",
    stage: "personal",
    team: false,
    tags: ["Python", "AI"],
    summary:
      "A program that plays Wordle by choosing the words that reveal the most. It solved 53 of 54 logged daily puzzles.",
    cover: "wordle-solver/puzzle-369",
    repos: [
      {
        label: "Repository",
        name: "AI-Wordle-Solver",
      },
    ],
  },
  {
    slug: "ai-2048",
    title: "2048 player",
    year: "2022",
    stage: "personal",
    team: false,
    tags: ["Python", "AI"],
    summary:
      "A program that reads 2048 from the screen by colour and plans three moves ahead.",
    cover: "ai-2048/results",
    repos: [
      {
        label: "Repository",
        name: "AI-2048",
      },
    ],
  },
  {
    slug: "micromouse",
    title: "Micromouse electronics",
    year: "2021",
    stage: "university",
    team: true,
    tags: ["Electronics", "PSpice", "Arduino"],
    summary:
      "The sensing, steering and motor circuits for a wire-following robot mouse, proved in simulation when the pandemic stopped us building it.",
    cover: "micromouse/led-purple",
    repos: [],
  },
  {
    slug: "sudoku-solver",
    title: "Sudoku solver",
    year: "2021",
    stage: "university",
    team: false,
    tags: ["Python", "NumPy", "AI"],
    summary:
      "An agent that solves Sudoku puzzles by combining depth-first search with constraint satisfaction.",
    cover: "sudoku-solver/solved",
    repos: [
      {
        label: "Repository",
        name: "CM20252-AI-Sodoku-Solver",
      },
    ],
  },
  {
    slug: "circuit-analysis",
    title: "Circuit analysis program",
    year: "2021",
    stage: "university",
    team: false,
    tags: ["Python", "NumPy", "Electronics"],
    summary:
      "A Python program that works out the voltage, current, power and gain of a circuit at any frequency from a text description.",
    cover: "circuit-analysis/filter-response",
    repos: [
      {
        label: "Repository",
        name: "EE20084-Circuit-Analysis-Coursework",
      },
    ],
  },
  {
    slug: "pc-case",
    title: "Custom PC case",
    year: "2017–2019",
    stage: "sixth-form",
    team: false,
    tags: ["Fusion 360", "CAD", "Simulation"],
    summary:
      "Two desktop computer cases, designed, stress-tested and rendered in Fusion 360 for my Extended Project Qualification.",
    cover: "pc-case/side-by-side",
    repos: [],
  },
  {
    slug: "shogi",
    title: "Shogi",
    year: "2017–2018",
    stage: "sixth-form",
    team: false,
    tags: ["Visual Basic", "Game"],
    summary:
      "A two-player version of the Japanese relative of chess, built in Visual Basic over 21 versions for A-level Computer Science.",
    cover: "shogi/promoted-bishop",
    repos: [],
  },
  {
    slug: "nuffield-research",
    title: "Nuffield research placement",
    year: "2018",
    stage: "sixth-form",
    team: false,
    tags: ["Research", "Fusion 360", "Simulation"],
    summary:
      "Designing and simulating five net-shaped implants to help torn tendons heal, on a placement at the University of East Anglia.",
    cover: "nuffield-research/safety-factor",
    repos: [],
  },
  {
    slug: "f1-in-schools",
    title: "F1 in Schools car",
    year: "2016–2017",
    stage: "school",
    team: true,
    tags: ["SolidWorks", "Fusion 360", "CFD", "3D printing", "CNC"],
    summary:
      "How a GCSE coursework brief became a regional win, a national final at Silverstone and four generations of model racing car.",
    cover: "f1-in-schools/regional-side",
    repos: [],
  },
  {
    slug: "storage-unit",
    title: "Retro storage unit",
    year: "2016–2017",
    stage: "school",
    team: false,
    tags: ["Woodwork", "Laser cutting", "3D printing", "SolidWorks"],
    summary:
      "A pine storage unit with curved aluminium ends, laser-engraved doors and 3D printed handles, made for GCSE Resistant Materials.",
    cover: "storage-unit/finished",
    repos: [],
  },
  {
    slug: "picaxe-buggy",
    title: "Line-following buggy",
    year: "2015–2016",
    stage: "school",
    team: false,
    tags: ["PICAXE", "Electronics", "PCB", "Vacuum forming"],
    summary:
      "A two-motor buggy that steered itself around a track using light sensors and a programmable chip.",
    cover: "picaxe-buggy/finished",
    repos: [],
  },
];

export default archiveContent;
