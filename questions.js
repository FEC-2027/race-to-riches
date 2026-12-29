// RACE TO RICHES – edit questions here. correctAnswer: "blue" | "yellow" | "green" | "red"
//     If a question has more than one correct answer, use a list: ["blue", "yellow"]
// ja: the Japanese translation, shown in ONE small line under the English question. Type it between the quotation marks.
//     Leave it as "" (empty) to show no Japanese for that question.
// Optional for one question: preview: 15 (seconds before the answers appear), time: 30 (countdown seconds),
//     audio: "assets/name.mp3" (adds a PLAY AUDIO button; no countdown music).
//     revealAudio: "assets/name.mp3" (a second, slow version: its button appears on the answer reveal).
//     slides: ["assets/a.png", "assets/b.png"] (pictures that change every 2 seconds until the next question).
//     image: "assets/name.png" (one picture shown beside the question the whole time, e.g. a map).
const questions = [
  // 1
  { question: "'Selamat siang!' is a greeting in which country?", ja: "「スラマッ・シアン」は、どこの国のあいさつでしょう？", options: { blue: "Vietnam", yellow: "Thailand", green: "Indonesia", red: "the Philippines" }, correctAnswer: "green" },
  // 2  (directions: put map.jfif in the assets folder)
  { question: "Go straight for 1 block. Turn right.\nGo straight for 1 block. Turn left.\nGo straight for 2 blocks.\nYou can see it on your right.", image: "assets/map.jfif", preview: 20, options: { blue: "It's a castle.", yellow: "It's a shrine.", green: "It's a restaurant.", red: "It's a cake shop." }, correctAnswer: "blue" },
  // 3
  { question: "Which month is missing?\nJanuary · February · March · April · May · July · August · September · October · November · December", ja: "抜けている月は何月ですか？", options: { blue: "4月", yellow: "8月", green: "10月", red: "6月" }, correctAnswer: "red" },
  // 4
  { question: "Which month is missing?\n9月 · 6月 · 3月 · 4月 · 2月 · 1月 · 12月 · 8月 · 5月 · 11月 · 7月", ja: "抜けている月は何月ですか？", options: { blue: "June", yellow: "October", green: "August", red: "December" }, correctAnswer: "yellow" },
  // 5
  { question: "Which translation is wrong?", ja: "英語と日本語の訳の組み合わせが間違っているものはどれですか？", options: { blue: "会う — meet", yellow: "木曜日 — Thursday", green: "金 — king", red: "買う — buy" }, correctAnswer: "green" },
  // 6  (2 answers)
  { question: "Which TWO animals can fly?\nランナー2人で答えると\nポイント2倍！", ja: "飛べる動物はどれでしょうか?", options: { blue: "Eagle", yellow: "Penguin", green: "Ostrich", red: "Parrot" }, correctAnswer: ["blue", "red"] },
  // 7  (3 answers)
  { question: "What does a plant need to live and grow?\n当てはまるものを\nすべて選びましょう。", ja: "植物が生きるために必要なものは何ですか？", options: { blue: "Sunlight", yellow: "Salt", green: "Air", red: "Water" }, correctAnswer: ["blue", "green", "red"] },
  // 8
  { question: "Which of these countries DOES NOT have four seasons\n(spring, summer, fall and winter)?", ja: "", options: { blue: "Singapore", yellow: "America", green: "the U.K.", red: "Japan" }, correctAnswer: "blue" },
  // 9  (intro, introImage and revealImage need support in the main game code)
  { intro: "This is \"レモン\" in Japanese kanji. \nLOOK CAREFULLY!", preview: 20, introImage: "assets/kanji.png", question: "What is <u>under</u> \"心\"?", ja: "", options: { blue: "木", yellow: "宀部 (うかんむり)", green: "皿", red: "丁" }, correctAnswer: "green", revealImage: "assets/kanji.png" },
    // 10  (audio question: put q11.mp3 in the assets folder)
  { question: "Listen to the audio. What did you hear?", ja: "音声を聞いてください。何と聞こえましたか？", audio: "assets/q11.mp3", revealAudio: "assets/q11slow.mp3", preview: 15, time: 25, options: { blue: "I have a nice spa.", yellow: "I have a nice bath.", green: "I have a nice bag.", red: "I have an ice bar." }, correctAnswer: "yellow" },
  // 11  (audio: put q12.mp3 in the assets folder)
  { question: "常識問題です！\nLISTEN CAREFULLY！\n (Lion = ライオン)", audio: "assets/q12.mp3", preview: 15, time: 30, options: { blue: "5", yellow: "6", green: "11", red: "0" }, correctAnswer: "red" },
  // 12
  { question: "MATH TIME！\nEmily had 50 stickers (シール). She gave 10 stickers to her friend. Emily's teacher gave her 2 stickers, but she lost them.\nHow many stickers does Emily have now?", ja: "", options: { blue: "40 stickers", yellow: "36 stickers", green: "50 stickers", red: "44 stickers" }, correctAnswer: "blue", preview: 30, time: 30 },
 // 13  (2 answers)
  { question: "Which TWO animals lay eggs?\nランナー2人で答えると\nポイント2倍！", ja: "卵を産む動物はどれでしょうか？", options: { blue: "Dog", yellow: "Snake", green: "Chicken", red: "Rabbit" }, correctAnswer: ["yellow", "green"] },
  // 14 
  { question: "Guess the country!", slides: ["assets/turkey_1.png", "assets/turkey_2.png", "assets/turkey_3.png", "assets/turkey_4.png"], ja: "これらの写真は、どこの国でしょうか？", options: { blue: "Egypt", yellow: "Turkey", green: "Morocco", red: "Greece" }, correctAnswer: "yellow" },
  // 15  (every answer is correct)
  { question: "Did you enjoy Furano English Camp?", ja: "当てはまるものをすべて選びましょう。", options: { blue: "Yes!", yellow: "Of course!", green: "Yes, I enjoyed it very much!", red: "I'm having so much fun!" }, correctAnswer: ["blue", "yellow", "green", "red"] }
];

// RACE TO RICHES – PRACTICE QUESTION. Shown once, right after the homepage button, before Question 1.
// It is NOT counted: no points, not part of the 20 questions, and it never affects the podium.
// To remove the practice round completely, delete this whole block (or the lines of the practiceQuestion).
const practiceQuestion = { question: "Which is NOT a letter of the alphabet?", ja: "アルファベットではないのはどれ？", options: { blue: "H", yellow: "2", green: "O", red: "S" }, correctAnswer: "yellow" };

// RACE TO RICHES – answering (countdown) music. Put your 3 audio files in the assets folder and list them here.
// One track is picked at random for each question (all 3 are used before any repeats).
const musicFiles = [
  "assets/kahoot-game1.mp3",
  "assets/kahoot-game2.mp3",
  "assets/kahoot-game3.mp3"
];

// RACE TO RICHES – sound effects (put these files in the assets folder too).
//   gong     : plays when the correct answer is revealed (Kahoot-style gong)
//   points   : plays every time you click a +400 / +600 / +800 / +1000 button
// (The podium music already contains the applause and cheers, so there is no separate applause file.)
// If a file is missing, that sound is simply skipped (the game keeps working).
const soundFiles = {
  gong: "assets/kahoot-gong.mp3",
  points: "assets/kahoot-point.mp3"
};

// RACE TO RICHES – background music (volume: 0 = silent ... 1 = full; 1 is the maximum; do NOT go above 1).
//   homeMusic   : HOMEPAGE (and Settings) - loops until you start the game
//   podiumMusic : FINAL PODIUM - starts automatically when the podium opens and plays ONCE (no repeat)
// Both are silent during the questions.
const homeMusic = { file: "assets/kahoot-lobby.mp3", volume: 1 };
const podiumMusic = { file: "assets/kahoot-podium.mp3", volume: 1 };

// RACE TO RICHES – podium timing (AUTO mode). Seconds into the podium music when each team starts to appear:
//   [ 4th AND 3rd place together, 2nd place, 1st place (champion) ]
// The card rises for about 2 seconds, so if you want it to LAND on a cheer, use a number about 2 seconds earlier.
const podiumCues = [3, 7.5, 13.5];
