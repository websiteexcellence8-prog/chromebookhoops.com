// CHROMEBOOK HOOPS: HOW HE FEELS
// Change a number, save, and refresh the game. Seconds, centimeters, meters and degrees.
window.FEEL = {
  body: {                // how loose he is. 0 = stiff, 1 = normal, 1.5 = extra
    stand: 1,            // shoulders, head and free arm while he dribbles in place
    steps: 1,            // little steps in place
    moves: 1,            // how hard he sells a crossover with his shoulders and head
    run: 1,              // lean, shoulders and arms while running
  },
  arms: {                // his arms in a dribble move
    moves: 1,            // 0 = they hang still, 1 = they whip, reach and guard
    speed: 1.25,         // how fast they can go
  },
  run: {                 // you and the AI both use these, so it stays fair
    jog: 1.5,            // arrows only. Bigger = faster
    sprint: 2.3,         // with Shift, or a double tap
    start: 1.35,         // how hard he takes off, stops and turns
    feet: 1.3,           // how fast his legs turn over
  },
  stance: {              // standing with the ball
    drop: 11,            // cm his hips sink. Bigger = lower
    feet: 1.6,           // how far apart his feet are, in shoulder widths
    lean: 24,            // degrees his chest leans forward
    bounce: 8,           // cm he bobs with each dribble
    sway: 11,            // cm his weight shifts side to side
    dribbleHigh: 67,     // cm the ball comes up from the floor
    dribbleFast: 1.35,   // 1 = the old speed
  },
  moves: {               // seconds each move takes, and cm he slides with it
    'Crossover': { time: 0.42, slide: 260 },
    'Between the Legs': { time: 0.41, slide: 133 },
    'Behind the Back': { time: 0.44, slide: 228 },
    'Hesitation': { time: 0.38, slide: 38 },
    'Step Back': { time: 0.39, slide: 170 },
    'Wide Swing': { time: 0.46, slide: 60 },
    others: { time: 0.46, slide: 1 },       // here 1 = as far as the first version of the game
  },
  // Combos: hold Q and tap an arrow, or tap Q alone. Each move is [name, how far]. 1 = normal distance, 0.5 = half
  combos: {
    Left: { name: 'SHAKE AND BAKE', moves: [['Crossover', 0.55], ['Between the Legs', 0.8], ['Crossover', 1.2]] },
    Right: { name: 'ANKLE TAX', moves: [['Hesitation', 1], ['In and Out', 0.8], ['Crossover', 1.3]] },
    Up: { name: 'DOWNHILL', moves: [['In and Out', 0.7], ['Crossover', 0.7], ['Spin Move', 1.3]] },
    Down: { name: 'GET BACK', moves: [['Between the Legs', 0.7], ['Behind the Back', 0.7], ['Step Back', 1]] },
    Alone: [
      { name: 'SWITCHBLADE', moves: [['Between the Legs', 0.5], ['Between the Legs', 0.5], ['Behind the Back', 0.8], ['Crossover', 1.2]] },
      { name: 'TORNADO', moves: [['Behind the Back', 0.6], ['Spin Move', 0.8], ['Crossover', 1.1]] },
      { name: 'YO-YO', moves: [['Crossover', 0.5], ['Crossover', 0.5], ['Hesitation', 1], ['Snatch Back', 1]] },
      { name: 'LIGHTS OUT', moves: [['Hang Hesi', 1], ['Shammgod', 1], ['Behind the Back', 1]] },
    ],
  },
  comboTime: 1,          // smaller = faster combos
  comboAnkles: 0.45,     // chance the last move drops a defender who is sliding the wrong way
  chain: {
    nextFrom: 0.70,      // the next move can start this far into the current one (0.70 = last 30%)
    remember: 0.40,      // seconds early you can press the next button
    blend: 0.08,         // seconds to melt from one pose into the next
  },
  swing: {               // the wide swing
    reach: 88,           // cm the ball goes out to the side
    height: 61,          // cm off the floor (his knee is about 50)
    lean: 27,            // degrees he leans that way
    farLeg: 66,          // cm the straight leg goes out the other way
  },
  burst: {
    distance: 2.7,       // meters
    time: 0.45,          // seconds, with the short slide at the end. Most of it is done by 0.33
    push: 2.2,           // bigger = faster off the push, longer slide
    lower: 5,            // cm lower than his stance
    lean: 20,            // degrees he leans into it
    cost: 0.15,          // stamina each burst uses (1 = the whole bar)
    refill: 0.25,        // stamina that comes back every second
  },
  bigs: { slower: 1.15, burst: 0.8 },      // "Burly" players: moves take 15% longer, bursts go 80% as far
  shot: {
    windUp: 0.40,        // how much of the shot is spent loading up before he leaves the floor
    slower: 1.15,        // standing jump shots: 1 = the old speed, bigger = slower and smoother
    dip: 17,             // how far his hips sink in the wind up
    down: 0.95,          // time coming down compared with going up
    soft: 17,            // how much his knees give when he lands
    release: 0.38,       // seconds from the button to the green spot, out of a move or burst
    window: 0.35,        // how many seconds after a move the quick shot still counts
    green: 1.7,          // the quick meter is fast, so its green spot is this much bigger
    drift: 0.22,         // how much sideways speed he keeps in the air
    celebrate: 0.35,     // chance he drops to a knee after a make (0 = never)
    kneelTime: 1.3,
  },
  defense: {
    late: 0.20,          // seconds the defender is behind you
    low: 23,             // cm he sits down
    stumble: 0.35,       // chance he trips when you burst the other way
    stumbleSpeed: 1.3,   // m/s he has to be sliding for that
    stumbleTime: 0.8,
  },
  screen: { hold: 4, wait: 5, speed: 4.4, slow: 0.35, slowTime: 0.6 },      // seconds he holds it, seconds before the next one, his speed, how slow the defender gets and for how long
  camera: {
    behind: 6.1, high: 5.0,      // meters
    zoom: 560,           // bigger = closer
    lower: 135,          // how far below the middle of the screen he stands
    follow: 5.5,         // bigger = sticks tighter to him
  },
  ring: { size: 47, color: '#dfe8ff', hot: '#ff7a1f', hotAfter: 2 },      // cm, and how many makes in a row light it up
};
