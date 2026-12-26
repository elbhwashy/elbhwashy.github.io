/* All portfolio content lives here.
   To add a project: copy one block, change the text, and list its videos as ['YouTubeId', 'Label'].
   For a still image instead of a video, save it as assets/thumbs/img-<name>.webp and list ['img-<name>', 'Label'].
   Thumbnails: put assets/thumbs/<YouTubeId>.webp next to the others (if missing, YouTube's own image is used). */

/* Ways to reach you. Anything left empty is not shown on the site. */
const CONTACT = {
  email: 'sobhyelbhwashy@gmail.com',
  phones: ['+20 128 406 8486', '+20 155 023 3797'],  // each one gets a call link and a WhatsApp link
  linkedin: 'https://www.linkedin.com/in/sobhyelbhwashy/'
};

/* Visit counter: the account name from goatcounter.com. Empty means nothing is counted. */
const GOATCOUNTER = 'sobhyelbhwashy';

const CATEGORIES = [
  ['all', 'All work'],
  ['training', 'VR training'],
  ['education', 'VR education'],
  ['ar', 'Augmented reality'],
  ['game', 'Games'],
  ['experience', 'VR experiences'],
  ['multiplayer', 'Multiplayer'],
  ['design', 'Presentations']
];

/* Used in each project's "runs" list. */
const DEVICES = [
  ['any', 'Any device'],
  ['pc', 'PC'],
  ['vr', 'VR headset'],
  ['mobile', 'Mobile']
];

const PROJECTS = [
  {
    id: 'teknoverse', title: 'TeknoVerse Virtual Classroom', year: '2026', cats: ['education', 'multiplayer'], runs: ['pc', 'vr', 'mobile'], wide: true,
    summary: 'A shared VR classroom where teacher and students meet as avatars around the same 3D models.',
    details: 'An Arabic education platform for teaching together in VR. The teacher writes on a smart board, brings 3D models in from a library and decides what each student is allowed to do. Mixed reality places the same models in the real classroom.',
    features: ['Multiplayer sessions with named avatars', 'Interactive whiteboard for explanations and notes', '3D content library', 'Teacher-controlled permissions', 'Mixed reality mode'],
    tech: ['Unity', 'C#', 'Multiplayer networking', 'Mixed reality'],
    playlist: 'PLc_OpkRbsShG8T7Xi0bIxeUQctNorW3HG',
    videos: [['zwlpLWzXCE4', 'Learning together in multiplayer'], ['ELrxXy4kOYg', '3D content library'], ['y96ieuXASfM', 'Interactive whiteboard'], ['tIknCDHrjks', 'Permissions system'], ['oXmxA6Iz5os', 'Mixed reality']]
  },
  {
    id: 'anatomy', title: 'VR Human Anatomy Lab', year: '2022', cats: ['education'], runs: ['vr'], wide: true,
    summary: 'Pick up a heart, take a brain apart and walk around a skeleton, with every part named in Arabic and English.',
    details: 'An anatomy lab for students, healthcare professionals and other learners. Each organ can be grabbed, rotated and scaled, then separated into its parts so that learners can read what each one is and does. The lab also plays 360° video from real operating rooms.',
    features: ['Heart, brain and skeletal system in detail', 'Separate, inspect and reset individual parts', 'Bilingual Arabic and English labels', '360° operating-room video', 'Optimised for standalone headsets'],
    tech: ['Unity', 'C#', 'XR Interaction Toolkit', '3D visualisation', '360° video'], platform: 'Meta Quest 2 / Quest 3',
    playlist: 'PLc_OpkRbsShGm7GMK0KJJ48Z2SUHnjUsw',
    videos: [['fMKIuPp3puQ', 'Heart'], ['6HHYo1G1KxM', 'Brain'], ['Z-3JvbaSsog', 'Skeleton'], ['7RP44z1JXdg', '360° operating-room video']]
  },
  {
    id: 'world-defense', title: 'World Defense Show', year: '2022–2023', cats: ['experience', 'game'], runs: ['pc', 'vr'],
    summary: 'Man a vehicle-mounted gun in the desert, clear a building and fly in a jet cockpit.',
    details: 'A fast VR shooter in which players defend positions against waves of enemies using several weapons and military vehicles. It combines physical weapon handling with vehicle sequences, a shooting range and a flight experience.',
    features: ['Realistic weapon handling and shooting', 'Military trucks with mounted guns', 'Enemy AI in waves', 'Jet cockpit flight experience', 'Arabic in-game menus'],
    tech: ['Unity', 'C#', 'XR Interaction Toolkit', 'Enemy AI', 'Physics'], platform: 'Meta Quest 2 / Quest 3',
    playlist: 'PLc_OpkRbsShHNpvx48lo05xOxTiBQ-rXN',
    videos: [['RJ06xrDZ-Jk', 'Mounted gun and building clearance'], ['JyyL4blG_KI', 'Part 1: desert convoy and flight'], ['CmwXgJ6xEwY', 'Part 2: shooting range and menus']]
  },
  {
    id: 'fire-fighting', title: 'VR Fire Fighting', year: '2022', cats: ['training'], runs: ['vr'],
    summary: 'A classroom catches fire. Choose an extinguisher, aim correctly and put it out.',
    details: 'A school fire-safety exercise with an Arabic lesson board and an emergency number on display. The learner moves around the classroom, picks up an extinguisher and tackles the fire while a gauge shows progress.',
    features: ['Extinguisher handling with both hands', 'Fire that responds to the learner', 'Progress gauge in the scene', 'Teleport movement and on-controller hints'],
    tech: ['Unity', 'C#', 'VR interaction', 'Particle effects'],
    videos: [['DPzZJYSy83I', 'Full exercise']]
  },
  {
    id: 'cpr', title: 'VR CPR Training Simulator', year: '2022', cats: ['training'], runs: ['vr'],
    summary: 'Learn CPR on a virtual patient, with live compression rate and depth, then take the test unaided.',
    details: 'A first-aid simulator that takes the learner through patient assessment, chest compressions, rescue breaths and emergency response. A training mode teaches the steps on an adult casualty, a test mode measures the same skills without help, and a separate scenario covers a child. The Arabic interface carries Saudi Red Crescent Authority branding.',
    features: ['Real-time feedback on compression rate and depth', 'Defibrillator use during the scenario', 'Separate training and test modes', 'Adult and child scenarios', 'Step-by-step instructions and performance evaluation'],
    tech: ['Unity', 'C#', 'XR Interaction Toolkit', 'VR interaction systems'], platform: 'Meta Quest 2 / Quest 3',
    playlist: 'PLc_OpkRbsShGDsuN8-gekLO52ZvR0xQAr',
    videos: [['xFmmmPALiPU', 'Adult CPR: test mode'], ['6OMa_CtRxq0', 'Adult CPR: training mode'], ['uG7DNXv6A-4', 'Child CPR'], ['tABsfj9Jwd8', 'Introduction and course menu']]
  },
  {
    id: 'vr-gallery', title: 'VR Gallery', year: '2023', cats: ['experience'], runs: ['vr'],
    summary: 'A sunlit exhibition hall to walk through at your own pace.',
    details: 'A virtual gallery with a glass roof, a reception desk and framed photography on every wall, designed for showing artwork to remote visitors.',
    features: ['Architectural interior with natural light', 'Framed works with captions', 'Pointer navigation'],
    tech: ['Unity', 'C#', 'Architectural visualisation'],
    videos: [['7lfoloxfQsg', 'Gallery tour']]
  },
  {
    id: 'bac-vr', title: 'Bac VR Interactive Lessons', year: '2024', cats: ['education'], runs: ['vr'],
    summary: 'Short science activities: build molecules from atoms, push particles through a membrane, test Hooke’s law.',
    details: 'A chapter-based VR app of focused activities, made for Bac-Gulf. Students choose a lesson from a menu, work directly with the model in front of them and finish on a short written conclusion with audio narration.',
    features: ['Molecule building from single atoms', 'Ionic bonds shown on a 3D periodic table', 'Osmosis, diffusion and active transport', 'Tours of plant and animal cells', 'Newton’s third law, friction and Hooke’s law', 'Narrated information panels'],
    tech: ['Unity', 'C#', 'VR interaction', 'Hand presence'],
    playlist: 'PLc_OpkRbsShEgBlO7fXjq4AEr2Bv7GK2m',
    videos: [['7dP8ykAb_eo', 'Chemistry: crystal lattice'], ['7_Dm00PIACQ', 'Chemistry: molecules'], ['kelC2Ap8StM', 'Chemistry: ionic bond'], ['4C6k-5hEv9M', 'Biology: animal cell'], ['TkrJi8SWSys', 'Biology: plant cell'], ['eTihRH1suGs', 'Biology: osmosis'], ['srS7auIB9Is', 'Biology: diffusion'], ['ogCzBwXYpQo', 'Biology: active transport'], ['8MRlLSEBCGc', 'Physics: forces'], ['Z7tgButsuNY', 'Physics: motion']]
  },
  {
    id: 'golf-ar', title: 'E2O Green AR Golf App', year: '2022', cats: ['ar'], runs: ['mobile'],
    summary: 'A golf course companion that maps the course onto the grass, guides ground staff and adds AR mini-games.',
    details: 'A mobile AR app for golf courses, presented with the line “Augment your turf experience”. Staff follow AR arrows to their next task on the course, while players can place a miniature course map with a moving golf cart or play a ball-catching game.',
    features: ['AR staff tasking with on-course direction arrows', 'Miniature course map placed on real grass', 'Catch the Ball mini-game', 'Life-size golfer placed on the green'],
    tech: ['Unity', 'C#', 'Mobile AR', 'Plane detection'], platform: 'Phones and tablets',
    playlist: 'PLc_OpkRbsShF4G_-KxRsNAaS5f5WLuKfB',
    videos: [['EiZmvEQSLy8', 'Life-size golfer'], ['aTicY0aD11g', 'Course map in AR'], ['GVZTLN3Sn-s', 'App overview'], ['dvscDkM-awo', 'Staff tasking'], ['U_fExC1zMpA', 'Catch the Ball'], ['9-qfVzJvtXw', 'App walkthrough']]
  },
  {
    id: 'teknoverse-chemistry', title: 'TeknoVerse Chemistry Lab', year: '2026', cats: ['education'], runs: ['pc', 'vr', 'mobile'], wide: true,
    summary: 'Five hands-on chemistry experiments in Arabic, each with a guided mode, a free-practice mode and a quiz.',
    details: 'A virtual school laboratory where students handle droppers, flasks, gas valves and burners with their own hands. Guided mode walks them through every step with floating prompts and progress. Free mode removes the prompts and lets them run the experiment alone. A quiz on the classroom board then checks what they understood.',
    features: ['Formation of a precipitate', 'Baking soda and vinegar', 'Evolution of a gas', 'Burning magnesium ribbon in air', 'Oxidation and reduction', 'Live fill levels, measured volumes and valve states', 'Multiple-choice quiz with scoring for every experiment'],
    tech: ['Unity', 'C#', 'VR hand interaction', 'Arabic UI'],
    playlist: 'PLKOAoJ2-n85g',
    videos: [['ryZUk14bbJM', 'Baking soda and vinegar: free mode'], ['ZA7MFm3FNtE', 'Baking soda and vinegar: guided mode'], ['e7E__eik9L8', 'Baking soda and vinegar: quiz'], ['UHhcA5PcvsI', 'Gas evolution: guided mode'], ['5dwRZQDxUhI', 'Gas evolution: free mode'], ['TGmIhwoiCk0', 'Gas evolution: quiz'], ['ZS14Z-fhvxI', 'Magnesium ribbon: guided mode'], ['jnL7SgKDmwM', 'Magnesium ribbon: free mode'], ['RRJ0vVMk-1s', 'Magnesium ribbon: quiz'], ['y78HnZ5dfuA', 'Oxidation and reduction: guided mode'], ['NRpzjLmhATA', 'Oxidation and reduction: free mode'], ['0dTfxXhjJH4', 'Oxidation and reduction: quiz'], ['VXJSjLfAZCE', 'Precipitate: guided mode'], ['qj1BWHaGuao', 'Precipitate: free mode'], ['_kXp0PxAYVA', 'Precipitate: quiz']]
  },
  {
    id: 'science-lessons', title: 'VR Science Lessons', year: '2024', cats: ['education'], runs: ['vr'], wide: true,
    summary: 'Fifteen full lessons in physics, chemistry and biology, led by a virtual teacher in a room that changes to suit the topic.',
    details: 'A complete set of interactive lessons for school science. A virtual teacher explains each idea while the student handles the experiment, whether that is racing a toy car to read its motion, weighing the products of a reaction or standing inside an animal cell. Lessons close with questions on what was covered.',
    features: ['Physics: waves, motion, forces, kinetic particle theory', 'Chemistry: states of matter, bonding, reactions, energetics, simple molecules', 'Biology: cells, enzymes, biological molecules, gas exchange, transport, nervous system', 'Animated virtual teachers', 'Built-in lesson quizzes'],
    tech: ['Unity', 'C#', 'VR interaction', 'Character animation'],
    playlist: 'PLc_OpkRbsShETewOUjeKx7Iu3zP_DCnzF',
    videos: [['f4khGpy-Lbs', 'Physics: forces'], ['CFbJPhDQh28', 'Physics: motion'], ['eRnwtw1dzus', 'Physics: waves'], ['q1TJUcCt-pg', 'Physics: kinetic particle theory'], ['5t_ifbVag78', 'Chemistry: states of matter'], ['jpiwE-9SGFw', 'Chemistry: chemical reactions'], ['T5dQOtc3RuY', 'Chemistry: chemical energetics'], ['AGesW_fUKck', 'Chemistry: chemical bonding'], ['9pBArGkicIo', 'Chemistry: simple molecules and covalent bonds'], ['Vxe-ey3E68o', 'Biology: animal cell'], ['GhkxGsIY3ic', 'Biology: nervous system'], ['adfcPm3CiQw', 'Biology: gas exchange'], ['IqFujIOmVCI', 'Biology: movement in and out of the cell'], ['dCkGkFwTo9s', 'Biology: enzymes'], ['SGYuYjMwPEo', 'Biology: biological molecules']]
  },
  {
    id: 'infillion', title: 'Infillion Sci-Fi Showroom', year: '2022', cats: ['experience'], runs: ['vr'],
    summary: 'A branded space station with interactive ads, a shopping wall and a chess corner.',
    details: 'An Infillion-branded VR showroom set in space. Visitors walk through a futuristic lounge, watch video content and drag products from a screen into a virtual cart.',
    features: ['Branded sci-fi environment', 'Drag-and-drop shopping screen', 'Video walls', 'Free exploration'],
    tech: ['Unity', 'C#', 'VR interaction', 'Environment lighting'],
    videos: [['M6Yt3nRYdIo', 'Showroom tour']]
  },
  {
    id: 'car-360', title: 'VR 360 Car Driving', year: '2023', cats: ['experience'], runs: ['vr'],
    summary: 'Sit in a Ford-branded cabin, pick a famous road and choose the music for the drive.',
    details: 'A virtual test drive that places a detailed 3D car interior inside 360° footage. The passenger chooses a route such as the Golden Gate Bridge and a music genre, then takes the ride.',
    features: ['Detailed 3D car interior', 'Several 360° routes', 'Music selection by genre', 'Ray-based menu'],
    tech: ['Unity', 'C#', '360° video', 'VR UI'],
    videos: [['JLkQXDJBuMU', 'Route selection and drive']]
  },
  {
    id: 'safety-hazards', title: 'Safety Hazards Training', year: '2022', cats: ['training'], runs: ['pc', 'vr', 'mobile'],
    summary: 'Ten construction-site scenarios where trainees spot a hazard, hear the correct procedure from a virtual supervisor, then carry it out themselves.',
    details: 'A training simulator for employees, engineers and site workers, and the largest project from my full-time years. It recreates the risks of industrial, construction and operational workplaces so that people can practise the safe response without real danger. An Arabic-speaking supervisor introduces each scenario and the trainee can replay the explanation.',
    features: ['Suspended loads, crane lifts and helicopter deliveries', 'Fires in corridors, workshops and open sites, with working extinguishers', 'Safety harness fitting and work at height', 'Vehicle movement and traffic control on site', 'Immediate feedback and performance evaluation', 'Arabic guidance panels inside the scene'],
    tech: ['Unity', 'C#', 'XR Interaction Toolkit', '3D simulation'], platform: 'Meta Quest 2 / Quest 3',
    playlist: 'PLc_OpkRbsShEcOQ8Jeg7iE_-iAltuBB4S',
    videos: [['IXW6vloB19s', 'Scenario 2: corridor fire'], ['o7ZBjYvGEGE', 'Scenario 1: suspended loads'], ['Fe5ZD_MUOkc', 'Scenario 3: site traffic'], ['KwDTYT6mPlM', 'Scenario 4: workshop fire'], ['ZMOjCYAuDac', 'Scenario 5: crane lifting'], ['Ro7wivzae3M', 'Scenario 6: putting out a site fire'], ['ytReBPiBqG0', 'Scenario 7: harness and work at height'], ['mLGUE30uVF8', 'Scenario 8: open-site fire'], ['NsU-1i0kNgc', 'Scenario 9: helicopter load'], ['Mo5eMm2-Bpg', 'Scenario 10: vehicles on site']]
  },
  {
    id: 'vr-park', title: 'Themed Park', year: '2023', cats: ['experience', 'game'], runs: ['pc', 'vr', 'mobile'],
    summary: 'Follow the wooden signposts from one themed world to the next: forest, desert and more.',
    details: 'An outdoor park of themed zones that can be explored on a PC, in a headset or on a phone, joined by log-walled paths and large 3D signs that lead visitors between environments.',
    features: ['Themed forest and desert zones', 'Clear wayfinding with 3D signs', 'Stylised outdoor art'],
    tech: ['Unity', 'C#', 'VR locomotion'],
    videos: [['ZJ5YdQ1VIFU', 'Park tour']]
  },
  {
    id: 'ar-location', title: 'AR Location Characters', year: '2021', cats: ['ar'], runs: ['mobile'],
    summary: 'Life-size characters waiting at real places, who greet you, play a video and hand you a coupon.',
    details: 'A location-based AR app for outdoor promotions. Users walk to a spot and find a chef or a robot standing there through the phone camera. The character animates, shows video on a screen it holds and gives a reward to redeem.',
    features: ['Characters anchored to real-world locations', 'Video playback on objects in AR', 'Coupon rewards with a redemption window', 'In-app photo capture and scale controls'],
    tech: ['Unity', 'C#', 'Location-based AR'], platform: 'Phones and tablets',
    playlist: 'PLc_OpkRbsShFjc1YOC0Jh8cAwajK56vCP',
    videos: [['kPLCMuYqS4Q', 'Robot with coupon'], ['UrfbkJ_6fVc', 'Chef with coupon'], ['tRFJjTcL4BI', 'Chef with video screen'], ['e6CZsIt7a-8', 'Robot with video screen'], ['Oy_5rB05G9g', 'Walking up to the chef'], ['5ZQVs0BC074', 'Two characters in one place'], ['IP2Pwqs59gI', 'Chef greeting and reward'], ['jBfKbGn9F3Y', 'Third character']]
  },
  {
    id: 'vr-lingo', title: 'VR Lingo', year: '2023', cats: ['education'], runs: ['vr'],
    summary: 'Practise a language at a village market by talking to the stallholders and handling the goods.',
    details: 'A language-learning experience set in a stylised market village, where vocabulary is tied to the food, objects and people around the learner.',
    features: ['Market stalls with items to pick up', 'Characters to meet', 'Stylised village environment'],
    tech: ['Unity', 'C#', 'VR interaction'],
    videos: [['P1O8cq7p3gE', 'Market walkthrough']]
  },
  {
    id: 'escape-room', title: 'VR Escape Room', year: '2021', cats: ['experience', 'game'], runs: ['vr'],
    summary: 'An early VR escape room with colourful spaces to explore and objects to handle.',
    details: 'A simple escape room for VR, recorded in one long session together with other early VR samples, including the first version of the sci-fi lab.',
    features: ['Rooms to explore', 'Objects to grab and use', 'About ten minutes of footage'],
    tech: ['Unity', 'C#', 'VR interaction'],
    videos: [['eCThJir29bM', 'Escape room and early samples']]
  },
  {
    id: 'vr-shopping', title: 'VR Shopping', year: '2023', cats: ['experience'], runs: ['vr'],
    summary: 'Push a trolley through a supermarket and fill it by hand.',
    details: 'A supermarket simulation where shoppers pick real-size products from shelves and crates, drop them in the trolley and visit side areas such as an ice-cream counter.',
    features: ['Physical trolley with drop zones', 'Grab, inspect and return products', 'Several store areas'],
    tech: ['Unity', 'C#', 'VR interaction', 'Physics'],
    videos: [['cGP83_q41J8', 'Shopping trip']]
  },
  {
    id: 'child-room', title: 'VR Child Room', year: '2022', cats: ['experience'], runs: ['vr'],
    summary: 'A colourful playroom where toys can be picked up, sorted and put in place.',
    details: 'A child-friendly VR room full of toys. Glowing outlines show where each toy belongs, turning tidying up into a simple matching game.',
    features: ['Toys to grab and place', 'Glowing placement guides', 'Teleport movement'],
    tech: ['Unity', 'C#', 'VR interaction'],
    videos: [['zJ9kE96w7b0', 'Playroom session']]
  },
  {
    id: 'math-vr', title: 'MathVR', year: '2023', cats: ['education', 'game'], runs: ['vr'],
    summary: 'An arcade shooter where you have to solve the sum to hit the right target.',
    details: 'A space arcade game for multiplication and arithmetic. Questions appear ahead, the player shoots with two blasters and has to answer before the timer ends.',
    features: ['Two-handed blasters', 'Timed arithmetic questions', 'Levels, score and high score'],
    tech: ['Unity', 'C#', 'VR game development'],
    videos: [['1fviVt2DsRo', 'Gameplay']]
  },
  {
    id: 'aminar', title: 'AminAR Animal Book', year: '2020', cats: ['ar', 'education'], runs: ['mobile'],
    summary: 'Animals stand up from the pages of a children’s book, with their names spelled out in 3D letters.',
    details: 'An AR learning app for children. Pointing the phone at the book brings up an animal that can walk, make its sound, eat and move, and children can take a photo with it.',
    features: ['Walk, talk, food and animate buttons', '3D letters that spell the name', 'Photo capture'],
    tech: ['Unity', 'C#', 'ARCore'], platform: 'Phones and tablets',
    videos: [['img-aminar', 'Eagle page']]
  },
  {
    id: 'photon-multiplayer', title: 'VR Multiplayer with Photon', year: '2021–2022', cats: ['multiplayer'], runs: ['vr'],
    summary: 'Shared VR rooms where every player sees the same objects move, appear and change.',
    details: 'Networked VR prototypes built on Photon. Objects are loaded from a resource list and spawned for everyone in the room, and players can grab, throw and use them together. One demo shares a wall of construction-safety content.',
    features: ['Networked avatars and hands', 'Synchronised grabbing and throwing', 'Objects spawned across the network from an in-game menu', 'Shared media wall'],
    tech: ['Unity', 'C#', 'Photon Unity Networking', 'VR interaction'],
    videos: [['tyyaAhk23_o', 'Spawning networked objects'], ['ICOytSIQjqM', 'In-game menu and tools'], ['V1ioXiEYo5o', 'Shared media wall']]
  },
  {
    id: 'space-fight', title: 'SpaceFight', year: '2020', cats: ['game'], runs: ['pc', 'mobile'],
    summary: 'A 2D arcade game: dodge asteroids, shoot what you can and keep your health up.',
    details: 'A regular Unity game with no headset needed. The player flies through waves of asteroids and enemies, fights back and earns points while watching the health bar. It was built for PC and also runs on mobile.',
    features: ['Asteroid and enemy waves', 'Health and score', 'Explosion effects'],
    tech: ['Unity', 'C#', '2D game development'], platform: 'Windows, macOS and mobile',
    videos: [['1UKBduridJI', 'Gameplay']]
  },
  {
    id: 'ar-maintenance', title: 'AR Lab Training and Maintenance', year: '2023', cats: ['ar', 'training'], runs: ['mobile'],
    summary: 'Point a phone at lab equipment and follow the procedure step by step on top of the real device.',
    details: 'A mobile AR assistant for laboratory equipment, built with an ML agent. Training mode introduces a pipette through a 3D model. Maintenance mode follows an instrument through its procedure, with an instruction card for each step.',
    features: ['Separate training and maintenance modes', 'Step-by-step instruction cards', '3D equipment models with information points', 'Machine-learning agent'],
    tech: ['Unity', 'C#', 'Mobile AR', 'ML agent'], platform: 'Phones and tablets',
    playlist: 'PLc_OpkRbsShH6P4g-QYQvGdiF5m6TD8xG',
    videos: [['k_gWD4aV9nI', 'Maintenance mode'], ['vKHEMzHNf7s', 'Training mode']]
  },
  {
    id: 'ar-circuits', title: 'AR Electric Circuits', year: '2020–2021', cats: ['ar', 'education'], runs: ['mobile'],
    summary: 'Lay printed cards side by side to build a working circuit, then change the voltage and watch the bulb.',
    details: 'Students practise building circuits without an electronics kit. The cards print on a home printer and come alive through a phone. Lamps glow, switches turn on and off, and each part can be selected and adjusted while the app works out current, power and resistance live.',
    features: ['Several image targets tracked together', 'Live amperes, watts and ohms', 'Adjustable voltage and resistance'],
    tech: ['Unity', 'C#', 'Vuforia'], platform: 'Android / iOS',
    videos: [['7qQyIPRCldI', 'Full circuit demo'], ['5HdmnWAF3MA', 'Early prototype']]
  },
  {
    id: 'vr-lab', title: 'Sci-Fi VR Lab', year: '2021', cats: ['education', 'experience'], runs: ['vr'],
    summary: 'A futuristic lab where you scan chemical elements and lift planets off the table.',
    details: 'A VR science centre reached through lit corridors. Rooms hold a scanner for element cards, planets to pick up and compare, and larger interactive halls.',
    features: ['Element scanning station', 'Solar system models to handle', 'Several connected rooms', 'Video screens'],
    tech: ['Unity', 'C#', 'VR interaction'],
    playlist: 'PLc_OpkRbsShGjixbFfsAJaxsMlRsox9f2',
    videos: [['giE4CCE-ixY', 'Planets and halls'], ['28pzKiZE3OA', 'Corridors and element scanner']]
  },
  {
    id: 'knife-hit', title: 'Knife Hit Style 2D Game', year: '2020', cats: ['game'], runs: ['mobile'],
    summary: 'A one-tap mobile game: throw knives into a spinning target without hitting the ones already there.',
    details: 'A 2D arcade prototype for phones and tablets in the style of Knife Hit. The target speeds up and the player has a limited set of knives for each round.',
    features: ['One-tap controls', 'Rotating targets', 'Score and knife counter'],
    tech: ['Unity', 'C#', '2D game development'], platform: 'Android / iOS',
    videos: [['qjWCwSL3K_0', 'Gameplay in the Unity editor']]
  },
  {
    id: 'ar-cards', title: 'AR Business and Greeting Cards', year: '2020', cats: ['ar'], runs: ['mobile'],
    summary: 'Printed cards that open into video, contact buttons and a birthday cake.',
    details: 'Marker-based AR for print. A business card shows a photo, a playable video and tappable contact links. A greeting card grows a 3D birthday cake.',
    features: ['Tappable contact and social buttons', 'Video playing on the card', 'Animated 3D greeting'],
    tech: ['Unity', 'C#', 'Vuforia'], platform: 'Android / iOS',
    videos: [['-4MydnppoIY', 'Both cards together'], ['vdSLszotlHg', 'Business card'], ['yCUzupfACe8', 'Birthday card']]
  },
  {
    id: 'physics-lab', title: 'VR Physics Lab', year: '2022', cats: ['education'], runs: ['vr'],
    summary: 'A workbench for optics and circuits, with light rays you can see and components you can hold.',
    details: 'A school physics bench in VR. Students teleport to a station, pick up parts and see how coloured light rays and circuit components behave.',
    features: ['Visible light rays', 'Circuit components to place', 'Highlighted objects and controller hints'],
    tech: ['Unity', 'C#', 'VR interaction'],
    videos: [['YoJf4etufEY', 'Lab session']]
  },
  {
    id: 'crane', title: 'VR Crane Simulation', year: '2020', cats: ['training', 'experience'], runs: ['vr', 'mobile'],
    summary: 'Operate a tower crane from a phone-based VR headset, using a PS4 controller.',
    details: 'A simple crane simulation for Google Cardboard. The player looks around the site in stereo view and moves loads with a game controller while animated workers signal from the ground.',
    features: ['Stereo view on a phone', 'PS4 controller input', 'Animated site workers'],
    tech: ['Unity', 'C#', 'Google Cardboard', 'Mixamo animation'], platform: 'Android / iOS with Cardboard',
    videos: [['img-crane-1', 'Loading area'], ['img-crane-2', 'Worker signalling']]
  },
  {
    id: 'ar-samples', title: 'AR Product and Marker Demos', year: '2020–2021', cats: ['ar'], runs: ['mobile'],
    summary: 'Smaller builds: a wristwatch, a drone, a playable maze, a truck you can drive across the floor and an animated stand.',
    details: 'A collection of short AR builds covering product display, image tracking, surface placement and character animation.',
    features: ['Product viewing at real size', 'Playable maze on a marker', 'Truck placed on the floor and driven with on-screen arrows', 'AR stand with an animated character and menus'],
    tech: ['Unity', 'C#', 'Vuforia', 'AR Foundation'], platform: 'Android / iOS',
    playlist: 'PLc_OpkRbsShE06751G9KCZww93IlTk7ym',
    videos: [['hUMFaFQjBzE', 'AR wristwatch'], ['1EfJbEw2b_w', 'Marker maze'], ['XWXZ-cgBMLM', 'AR stand'], ['gNfS90_sLP0', 'AR truck'], ['I2MAbhvKIJY', 'AR treasure'], ['9jzSXHtkLCQ', 'AR drone']]
  },
  {
    id: 'showreels', title: 'VR Showreel', year: '2024', cats: ['experience'], runs: ['vr'],
    summary: 'Several VR projects in under four minutes.',
    details: 'A quick look at the Infillion showroom, VR Shopping, VR Park and other VR projects.',
    features: ['Under four minutes', 'Several projects in one video'],
    tech: ['Unity', 'C#', 'VR'],
    videos: [['hcRt6acfuH0', 'VR showreel']]
  },
  {
    id: 'prezi', title: 'Prezi Presentations', year: '2020–2026', cats: ['design'], runs: [],
    summary: 'Animated, zooming presentations for businesses, courses and pitches, a service clients still come back for.',
    details: 'Presentation design alongside my Unity work, from company introductions to training material. I also convert existing slides into Prezi and build fillable PDF forms.',
    features: ['Custom Prezi layouts and motion', 'Conversion from PowerPoint and Beautiful.ai', 'Artwork prepared in Photoshop', 'Fillable PDF forms'],
    tech: ['Prezi', 'PowerPoint', 'Adobe Photoshop'],
    videos: [['UknSi6AwyUU', 'Consumer research presentation'], ['a3hbg9AgYZA', 'Company introduction'], ['JO3qnJ927zQ', 'Presentation samples']]
  }
];

/* Client reviews from Upwork, Fiverr and the earlier website. Some are shortened. */
const REVIEWS = [
  ['Did a fantastic job on our VR app. He got it done on time and budget and the client was extremely happy! I highly recommend working with Sobhy!', 'Chase Hancock', 'United States', 'VR Test Drive Oculus App', 'Upwork'],
  ['His response was unbelievably fast. Very cooperative attitude. Went the extra mile to assist with my problems. He is the best seller on Fiverr I’ve ever worked with by a mile.', 'Ahmed Mohamed', 'Egypt', 'Ongoing collaboration', 'Fiverr'],
  ['Sobhy is a pleasure to work with. He’s so quick, proactive and very helpful. Good communication and respond fast. Rates are fair and don’t over charge. Highly recommend!', 'Priyan Jayamaha', 'New Zealand', 'AR game', 'Upwork'],
  ['The seller understands the requirement very well. Just a few reference and he knows what to do and also explained how the project works. What I liked was the speed of the delivery just in time for our presentation.', 'rcap15', '', 'AR prototype', 'Fiverr'],
  ['Quick turnarounds, good work, and flexible- I’ll be hiring him again.', 'Upwork client', '', 'Prezi work, July 2026', 'Upwork'],
  ['Fast response and good understanding the task, so I’m happy the delivery matching the requirements.', 'Luke Blackamore', 'United States', 'Oculus Quest, Rift and HTC Vive', 'Upwork'],
  ['Great implementation of save-load UI settings and set up full body avatar for VR.', 'Alex', 'Greece', 'Repeat client, VR game systems', 'Fiverr'],
  ['Sobhy is a very good developer, he will make sure your product works.', 'a_bana', 'United States', 'Repeat client', 'Fiverr'],
  ['Sobhy was fantastic to work with. We had a very short turn around to build a VR app from the ground up. He delivered above and beyond our expectations.', 'Upwork client', '', 'Unity VR app, 2022', 'Upwork'],
  ['We have worked with Sobhy multiple times, and he always delivers a great product and experience.', 'Upwork client', '', 'ShopXR app update, 2023', 'Upwork'],
  ['Delivers on the tasks and provides steady updates. Also goes to great effort trying to understand the requirements, gives feedback on what’s possible and offers alternative solutions where it makes sense.', 'Upwork client', '', 'VR training environment, 2022', 'Upwork'],
  ['Sobhy has excellent programming skills (C#) and is proficient in OOP concepts and VR development. He was very cooperative and responsive throughout the project!', 'Upwork client', '', 'VR sports application, 2022', 'Upwork']
];

const CONTRACTS = [
  ['Firebase integration and activity logging for a VR app', '2026'],
  ['Unity VR game for relaxation', '2024–2026'],
  ['PICO G2 4K VR app', '2024–2026'],
  ['Virtual reality app for Oculus Rift', '2023–2025'],
  ['VR development support', '2023–2025'],
  ['Unity app for Meta Quest', '2024'],
  ['Quest 2 app moved to the PICO SDK and optimised', '2023–2024'],
  ['Avatars for a VR game', '2023'],
  ['Multiplayer VR office', '2022–2023'],
  ['ShopXR app update', '2022–2023'],
  ['VR test drive app', '2022'],
  ['VR sports application', '2022'],
  ['AR golf game', '2022'],
  ['VR training environment', 'since 2021']
];
