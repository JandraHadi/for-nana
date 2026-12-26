// 💖 EDIT YOUR TEXT AND SONGS HERE 💖
//
// - Only change the words between the "quotes", and keep the comma at the end.
// - Need a quote mark inside your text? Use ' instead of ".
// - Press Ctrl+S to save. The website updates by itself.

const content = {
  // ---------- FIRST PAGE ----------
  question: "Will you be my Valentine, Nana?",
  yesButton: "Yes",

  // The "No" button shows the next line each time it is clicked
  noButtonTexts: [
    "No",
    "Are you sure, sayang?",
    "Really sure?",
    "Think again!",
    "Last chance!",
    "Surely not?",
    "You might regret this!",
    "Give it another thought!",
    "Are you absolutely certain?",
    "This could be a mistake!",
    "U Have a heart!💕",
    "Don't be so cold!",
    "Wouldn't you reconsider?",
    "Is that your final answer?",
    "You're breaking my heart ;(",
    "But... why? 😢",
    "Please, pretty please? 💖",
    "I can't take this! 😫",
    "Are you sure you want to do this to me? 😢",
    "You're gonna hurt my feelings! 😥",
    "I need you to reconsider, like now! 😓",
    "I believe in you, don't disappoint me! 💔",
    "My heart says yes, what about yours? ❤️",
    "Don't leave me hangingg! 😬",
    "Plsss? :( You're breaking my heart 💔",
  ],

  // ---------- POPUPS ---------- (<br/> starts a new line)
  // The first time "Yes" is clicked
  firstYesPopup:
    "I love you sooo Much My Bubuuu, Pipi Princess from Paris (Parongpong tiris) !!!❤️, You’ve stolen my heart completely, pls click yes again! 🥰💖 🥰✨",

  // When "Yes" is clicked again and the final page opens
  // (also on the first "Yes" if "No" was already clicked 4 times)
  finalYesPopup:
    "I love you so much sayanggg!! ❤️ You are my everything, my joy, my forever. Every moment with you is a memory I’ll cherish forever, and my heart beats only for you.</br> Will you be the love of my life forever?",

  // When "No" was clicked 25 times
  manyNoPopup:
    "My love for you is endless, like the stars in the sky—shining for you every night, even if you don’t always notice. 🌟 I’ll wait patiently, proving every day that you’re my everything. ❤️ Please press ‘Yes’ and let’s make this a forever story. 🥰✨<br/>'True love never gives up; it grows stronger with time.'",

  // ---------- FINAL PAGE ----------
  finalTitle: "I Love You, Nanaa sayanggg !!!",
  finalSubtitle: "You’re the love of my life.",

  // Sentences that slide across the box, one after another
  movingSentences: [
    "You light up my world like no one else.",
    "Every moment with you feels like magic.",
    "My world begins and ends with you in it.",
    "You're the reason my heart beats faster.",
    "Life feels complete when you're around.",
    "I can't imagine my future without you.",
    "You're my sunshine on the darkest days.",
    "With you, every day is a blessing.",
    "You’re the missing piece that completes my heart.",
    "You make even ordinary moments feel extraordinary.",
    "You make my world brighter and happier.",
    "You're the dream I never want to wake up from.",
    "Will you be the love of my life forever?",
  ],

  // ---------- BOTTOM CORNER ----------
  madeBy: "Jandra Ganteng Banget",

  // ---------- SONGS ----------
  // 1. Copy your song into the folder: src/assets/AudioTracks
  // 2. Write its exact file name here, including .mp3
  // The first song plays first, then the next one follows.

  // Final page, after "Yes"
  yesSongs: [
    "love_señorita.mp3",
    "love_shapeofmyheart.mp3",
    "love_kota.mp3",
    "love_drop dead.mp3",
  ],

  // While "No" is being clicked
  noSongs: [
    "Rejection_WeDontTalkAnyMore.mp3",
    "Rejection_LoseYouToLoveMe.mp3",
    "Reject_withoutMe.mp3",
    "Neutral_Base_IHateU.mp3",
  ],
};

export default content;
