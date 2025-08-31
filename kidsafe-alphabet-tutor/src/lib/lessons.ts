/**
 * A catalogue of data for each letter of the English alphabet.  Each
 * entry includes a phoneme, a plain‑language sound description,
 * example words (with fun emojis) and a list of suggested activities.
 * Feel free to expand or customise these entries; the UI will use
 * whatever is provided.
 */
export const alphabetData: Record<string, {
  phoneme: string;
  sound: string;
  words: string[];
  activities: string[];
}> = {
  'A': {
    phoneme: '/ay/',
    sound: 'like "apple"',
    words: ['🍎 Apple', '🐜 Ant', '✈️ Airplane'],
    activities: [
      'Can you say the letter A? Press the microphone and try!',
      'Find something that starts with A!',
      'Show me the letter A with your hand!',
    ],
  },
  'B': {
    phoneme: '/bee/',
    sound: 'like "ball"',
    words: ['⚽ Ball', '🐻 Bear', '📚 Book'],
    activities: [
      'Can you make the /b/ sound? Press your lips together!',
      'Find something that starts with B!',
      'Can you bounce like a ball?',
    ],
  },
  'C': {
    phoneme: '/see/',
    sound: 'like "cat"',
    words: ['🐱 Cat', '🚗 Car', '🎂 Cake'],
    activities: [
      'Can you say C? It sounds like /k/!',
      'Show me something that starts with C!',
      'Can you crawl like a cat?',
    ],
  },
  'D': {
    phoneme: '/dee/',
    sound: 'like "dog"',
    words: ['🐶 Dog', '🦆 Duck', '🚪 Door'],
    activities: [
      'Can you say D? It sounds like /d/!',
      'Find something that starts with D!',
      'Can you dance like a dog?',
    ],
  },
  'E': {
    phoneme: '/ee/',
    sound: 'like "elephant"',
    words: ['🐘 Elephant', '🦅 Eagle', '🥚 Egg'],
    activities: [
      'Can you say E? It sounds like /eh/!',
      'Find something that starts with E!',
      'Can you pretend to be an elephant?',
    ],
  },
  'F': {
    phoneme: '/ef/',
    sound: 'like "fish"',
    words: ['🐟 Fish', '🦊 Fox', '🌸 Flower'],
    activities: [
      'Can you say F? It sounds like /f/!',
      'Find something that starts with F!',
      'Can you flap your arms like a fish?',
    ],
  },
  'G': {
    phoneme: '/gee/',
    sound: 'like "goat"',
    words: ['🐐 Goat', '🍇 Grapes', '🎸 Guitar'],
    activities: [
      'Can you say G? It sounds like /g/!',
      'Find something that starts with G!',
      'Can you gallop like a goat?',
    ],
  },
  'H': {
    phoneme: '/aitch/',
    sound: 'like "hat"',
    words: ['🎩 Hat', '🏠 House', '🏥 Hospital'],
    activities: [
      'Can you say H? It sounds like /h/!',
      'Find something that starts with H!',
      'Can you hop like a hare?',
    ],
  },
  'I': {
    phoneme: '/eye/',
    sound: 'like "ice"',
    words: ['🍦 Ice cream', '📱 iPad', '🧊 Ice cube'],
    activities: [
      'Can you say I? It sounds like /ih/!',
      'Find something that starts with I!',
      'Can you pretend to slide on ice?',
    ],
  },
  'J': {
    phoneme: '/jay/',
    sound: 'like "jam"',
    words: ['🍯 Jam', '👖 Jeans', '🎷 Jazz'],
    activities: [
      'Can you say J? It sounds like /j/!',
      'Find something that starts with J!',
      'Can you jump like a jackrabbit?',
    ],
  },
  'K': {
    phoneme: '/kay/',
    sound: 'like "kite"',
    words: ['🪁 Kite', '🥝 Kiwi', '🔑 Key'],
    activities: [
      'Can you say K? It sounds like /k/!',
      'Find something that starts with K!',
      'Can you kick like a kangaroo?',
    ],
  },
  'L': {
    phoneme: '/el/',
    sound: 'like "lion"',
    words: ['🦁 Lion', '🍋 Lemon', '🦎 Lizard'],
    activities: [
      'Can you say L? It sounds like /l/!',
      'Find something that starts with L!',
      'Can you leap like a lion?',
    ],
  },
  'M': {
    phoneme: '/em/',
    sound: 'like "monkey"',
    words: ['🐵 Monkey', '🌝 Moon', '🎶 Music'],
    activities: [
      'Can you say M? It sounds like /m/!',
      'Find something that starts with M!',
      'Can you move like a monkey?',
    ],
  },
  'N': {
    phoneme: '/en/',
    sound: 'like "nose"',
    words: ['👃 Nose', '📰 Newspaper', '🥜 Nut'],
    activities: [
      'Can you say N? It sounds like /n/!',
      'Find something that starts with N!',
      'Can you nod your head?',
    ],
  },
  'O': {
    phoneme: '/oh/',
    sound: 'like "octopus"',
    words: ['🐙 Octopus', '🍊 Orange', '🦉 Owl'],
    activities: [
      'Can you say O? It sounds like /o/!',
      'Find something that starts with O!',
      'Can you open and close your hands like an octopus?',
    ],
  },
  'P': {
    phoneme: '/pee/',
    sound: 'like "pig"',
    words: ['🐖 Pig', '🥧 Pie', '🅿️ Parking'],
    activities: [
      'Can you say P? It sounds like /p/!',
      'Find something that starts with P!',
      'Can you pretend to pick apples?',
    ],
  },
  'Q': {
    phoneme: '/cue/',
    sound: 'like "queen"',
    words: ['👑 Queen', '🐧 Penguin', '❓ Question'],
    activities: [
      'Can you say Q? It sounds like /kw/!',
      'Find something that starts with Q!',
      'Can you quack like a duck?',
    ],
  },
  'R': {
    phoneme: '/ar/',
    sound: 'like "rabbit"',
    words: ['🐰 Rabbit', '🤖 Robot', '🌈 Rainbow'],
    activities: [
      'Can you say R? It sounds like /r/!',
      'Find something that starts with R!',
      'Can you run like a rabbit?',
    ],
  },
  'S': {
    phoneme: '/ess/',
    sound: 'like "snake"',
    words: ['🐍 Snake', '⭐ Star', '🌞 Sun'],
    activities: [
      'Can you say S? It sounds like /s/!',
      'Find something that starts with S!',
      'Can you slither like a snake?',
    ],
  },
  'T': {
    phoneme: '/tee/',
    sound: 'like "tiger"',
    words: ['🐯 Tiger', '🌲 Tree', '🚂 Train'],
    activities: [
      'Can you say T? It sounds like /t/!',
      'Find something that starts with T!',
      'Can you tiptoe like a tiger?',
    ],
  },
  'U': {
    phoneme: '/you/',
    sound: 'like "umbrella"',
    words: ['☂️ Umbrella', '🦄 Unicorn', '🆙 Up'],
    activities: [
      'Can you say U? It sounds like /uh/!',
      'Find something that starts with U!',
      'Can you pretend to hold an umbrella?',
    ],
  },
  'V': {
    phoneme: '/vee/',
    sound: 'like "violin"',
    words: ['🎻 Violin', '🏐 Volleyball', '🥦 Vegetable'],
    activities: [
      'Can you say V? It sounds like /v/!',
      'Find something that starts with V!',
      'Can you pretend to play a violin?',
    ],
  },
  'W': {
    phoneme: '/double‑u/',
    sound: 'like "whale"',
    words: ['🐳 Whale', '🌊 Wave', '💧 Water'],
    activities: [
      'Can you say W? It sounds like /w/!',
      'Find something that starts with W!',
      'Can you wiggle like a worm?',
    ],
  },
  'X': {
    phoneme: '/ex/',
    sound: 'like "xylophone"',
    words: ['❌ X‑ray', '⚔️ Crossed swords', '🔀 Shuffle'],
    activities: [
      'Can you say X? It sounds like /ks/!',
      'Find something that starts with X!',
      'Can you make an X with your arms?',
    ],
  },
  'Y': {
    phoneme: '/why/',
    sound: 'like "yellow"',
    words: ['💛 Yellow', '🛳️ Yacht', '🧒 Young'],
    activities: [
      'Can you say Y? It sounds like /y/!',
      'Find something that starts with Y!',
      'Can you yaw like you are tired?',
    ],
  },
  'Z': {
    phoneme: '/zee/',
    sound: 'like "zebra"',
    words: ['🦓 Zebra', '🧟 Zombie', '⚡ Zap'],
    activities: [
      'Can you say Z? It sounds like /z/!',
      'Find something that starts with Z!',
      'Can you zigzag like a zebra?',
    ],
  },
};