// RACE TO RICHES – edit questions here. correctAnswer: "blue" | "yellow" | "green" | "red"
//     If a question has more than one correct answer, use a list: ["blue", "yellow"]
// ja: the Japanese translation, shown in ONE small line under the English question. Type it between the quotation marks.
//     Leave it as "" (empty) to show no Japanese for that question.
// Optional for one question: preview: 15 (seconds before the answers appear), time: 30 (countdown seconds),
//     audio: "assets/name.mp3" (adds a PLAY AUDIO button; no countdown music).
//     revealAudio: "assets/name.mp3" (a second, slow version: its button appears on the answer reveal).
const questions = [
  // 1
  { question: "'Selamat siang!' is a greeting in which country?", ja: "「スラマッ・シアン」は、どこの国のあいさつでしょう？", options: { blue: "Vietnam", yellow: "Indonesia", green: "Thailand", red: "the Philippines" }, correctAnswer: "yellow" },
  // 2  (the correct answer depends on the day you play: "Saturday" is right only on a Friday)
  { question: "What day is it tomorrow?", ja: "明日は何曜日ですか？", options: { blue: "It's Saturday.", yellow: "It's Sasaday.", green: "It's Thursday.", red: "It's Sunday." }, correctAnswer: "blue" },
  // 3
  { question: "Which month is missing?\nJanuary · February · March · April · May · July\nAugust · September · October · November · December", ja: "抜けている月は何月ですか？", options: { blue: "4月", yellow: "6月", green: "8月", red: "10月" }, correctAnswer: "yellow" },
  // 4
  { question: "Which month is missing?\n9月 · 6月 · 3月 · 4月 · 2月 · 1月\n12月 · 8月 · 5月 · 11月 · 7月", ja: "抜けている月は何月ですか？", options: { blue: "June", yellow: "August", green: "October", red: "December" }, correctAnswer: "green" },
  // 5
  { question: "Which translation is wrong?", ja: "英語と日本語の訳の組み合わせが間違っているものはどれですか？", options: { blue: "金 — gold", yellow: "会う — meet", green: "木曜日 — Thursday", red: "買う — cow" }, correctAnswer: "red" },
  // 6  (2 answers)
  { question: "Which TWO animals can fly?\n(ランナー2人で答えるとポイント2倍！)", ja: "飛べる動物はどれでしょうか", options: { blue: "Penguin", yellow: "Eagle", green: "Ostrich", red: "Crow" }, correctAnswer: ["yellow", "red"] },
  // 7  (2 answers)
  { question: "Which TWO animals lay eggs?\n(ランナー2人で答えるとポイント2倍！)", ja: "卵を産む動物はどれでしょうか？", options: { blue: "Snake", yellow: "Dog", green: "Chicken", red: "Rabbit" }, correctAnswer: ["blue", "green"] },
  // 8  (3 answers)
  { question: "What does a plant need to grow?\n当てはまるものをすべて選びましょう。", ja: "", options: { blue: "Sunlight", yellow: "Air", green: "Salt", red: "Water" }, correctAnswer: ["blue", "yellow", "red"] },
  // 9
  { question: "Which of these countries does NOT have four seasons\n(spring, summer, fall and winter)?", ja: "", options: { blue: "America", yellow: "the U.K.", green: "Japan", red: "Singapore" }, correctAnswer: "red" },
  // 10  (intro, introImage and revealImage need support in the main game code)
  { intro: "This Japanese kanji is read 'taito', 'daito' or 'otodo'. Look carefully!", introImage: "assets/kanji-taito.png", question: "How many \"dragons\" are there in the kanji?", ja: "", options: { blue: "two", yellow: "three", green: "four", red: "five" }, correctAnswer: "yellow", revealImage: "assets/kanji-taito.png" },
    // 11  (audio question: put q11.mp3 in the assets folder)
  { question: "Listen to the audio. What did you hear?", ja: "音声を聞いてください。何と聞こえましたか？", audio: "assets/q11.mp3", revealAudio: "assets/q11slow.mp3", preview: 15, time: 25, options: { blue: "I have a nice spa.", yellow: "I have a nice bath.", green: "I have a nice bag.", red: "I have an ice bar." }, correctAnswer: "yellow" },
  // 12  (audio: put q12.mp3 in the assets folder)
  { question: "常識問題です！\n音声をよく聞いてね！\n (Lion = ライオン)", ja: "", audio: "assets/q12.mp3", preview: 15, time: 30, options: { blue: "0", yellow: "5", green: "6", red: "11" }, correctAnswer: "blue" },
  // 13
  { question: "数学問題です！\nMr. Suzuki had 30 apples. He gave 15 apples to his friends. He ate 2 apples for breakfast. 10 apples turned bad (腐った), so he threw them away (捨てた). He got 7 apples from Ms. Endo.\nHow many apples does Mr. Suzuki have now?", ja: "", options: { blue: "He has 7 apples now.", yellow: "He has 14 apples now.", green: "He has 10 apples now.", red: "He has 3 apples now." }, correctAnswer: "green", preview: 30, time: 30 },
  // 14–19: sample questions from your original file
  { question: "Which jewel is clear and very hard?", ja: "", options: { blue: "Pearl", yellow: "Diamond", green: "Coal", red: "Pebble" }, correctAnswer: "yellow" },
  { question: "What is the opposite of 'rich'?", ja: "", options: { blue: "Happy", yellow: "Fast", green: "Poor", red: "Kind" }, correctAnswer: "green" },
  { question: "Which sentence is a question?", ja: "", options: { blue: "I like pizza.", yellow: "Close the door.", green: "What a nice day!", red: "Where do you live?" }, correctAnswer: "red" },
  { question: "'There ___ two apples on the table.'", ja: "", options: { blue: "are", yellow: "is", green: "am", red: "be" }, correctAnswer: "blue" },
  { question: "Which word has the SAME sound as 'two'?", ja: "", options: { blue: "Tow", yellow: "Too", green: "Toe", red: "Tie" }, correctAnswer: "yellow" },
  { question: "What do we call money in coins and notes?", ja: "", options: { blue: "Weather", yellow: "Furniture", green: "Cash", red: "Fashion" }, correctAnswer: "green" },
  // 20  (every answer is correct)
  { question: "Did you enjoy Furano English Camp?", ja: "当てはまるものをすべて選びましょう。", options: { blue: "Yes!", yellow: "Of course!", green: "I enjoyed it very much!", red: "I want more!" }, correctAnswer: ["blue", "yellow", "green", "red"] }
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
