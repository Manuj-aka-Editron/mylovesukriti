/**
 * ============================================================================
 * A LITTLE WORLD FOR YOU — CENTRAL CONTENT & CONFIGURATION
 * ============================================================================
 * Edit any text, letter, contact link, countdown date, audio source, or
 * photograph path here. Everything updates across the website automatically.
 */

export interface LetterEntry {
  id: string;
  number: string;
  title: string;
  postmark: string;
  salutation: string;
  paragraphs: string[];
  closing: string;
}

export interface PolaroidItem {
  id: string;
  imageUrl: string; // Leave empty "" for placeholder, or set "./assets/photographs/photo-1.jpg"
  caption: string;
  date: string;
  rotation: string;
}

export const worldContent = {
  meta: {
    projectName: "A Little World For You",
    recipientName: "Jaanu",
    signatureName: "Yours, always.",
    customSignatureName: "Yours Betu",
    // Optional countdown target date (ISO format e.g. "2027-01-15T00:00:00").
    // Leave empty "" to keep the countdown hidden.
    nextMeetingDate: "",
    nextMeetingLabel: "Until I see you again",
  },

  // Contact configuration for "Whenever you need me"
  // Leave empty "" if you prefer not to show a direct tel/WhatsApp link yet.
  contact: {
    phoneNumber: "",
    whatsappNumber: "917988914606",
    whatsappPrefill: "Hey, I'm here and I want to talk.",
  },

  // PART 2 — OPENING EXPERIENCE
  opening: {
    envelopeHeading: "To my favourite person.",
    envelopeSubheading: "A little something I made for you.",
    buttonText: "Open your little world",
    soundHint: "Click to unseal",
  },

  // PART 3 — HOMEPAGE WELCOME & THINGS TO REMEMBER
  welcome: {
    heading: "Hey, Jaanu.",
    subheading: "Before you do anything else, take a little breath.",
    typewriterLines: [
      "I don't know how your day has been, or what's going through that pretty little head of yours right now.",
      "But I hope you remember something.",
      "You don't have to deal with everything alone.",
      "You don't have to pretend you're okay.",
      "And you never have to wonder whether you can talk to me.",
      "I'm here.",
    ],
  },

  rememberCards: [
    "You can always talk to me.",
    "You never have to pretend you're okay.",
    "You don't need perfect words to explain how you feel.",
    "Even if you have nothing to say, I'm happy to sit with you.",
    "You're never a burden.",
    "We don't have to solve everything immediately.",
    "You deserve patience, understanding, and reassurance.",
    "Distance doesn't change how important you are to me.",
    "I want to know about your happiest moments as much as your difficult ones.",
    "You don't have to be strong all the time.",
  ],

  // PART 4 — THE LETTER COLLECTION
  lettersSection: {
    heading: "Letters for you, my love.",
    subheading:
      "Some things deserve to be written down, so you can come back to them whenever you need.",
    letters: [
      {
        id: "lonely",
        number: "Letter 01",
        title: "When you feel lonely",
        postmark: "Across the miles",
        salutation: "My dearest Jaanu,",
        paragraphs: [
          "I know there are evenings when the room feels a little too quiet and the distance between us feels heavier than usual. I wish I could simply walk through the door, sit beside you, and take that quietness away.",
          "Even when we cannot be in the same room right now, please remember that you are never emotionally alone. My thoughts, my care, and my attention are always with you—not just when things are convenient, but in the ordinary, quiet hours too.",
          "Whenever the distance feels unfair, message me or call me. I want to listen to your day, understand how you're feeling, and stay right there with you until the night feels lighter.",
        ],
        closing: "Right beside you in every way I can,",
      },
      {
        id: "misunderstood",
        number: "Letter 02",
        title: "When you think nobody understands you",
        postmark: "No judgment here",
        salutation: "Dearest Jaanu,",
        paragraphs: [
          "You do not need to arrive with neat, well-organized sentences when something is weighing on you. You are allowed to be confused, quiet, tearful, frustrated, or unable to put a name to what feels wrong.",
          "With me, you never have to edit your feelings to make them easier for someone else to hear. I don't expect perfection or composure from you—I just want the truth of how you're doing.",
          "Take your time. Say it messy, say it slowly, or say nothing at all for a while. I am not here to judge you; I am here to understand you.",
        ],
        closing: "Always listening with an open heart,",
      },
      {
        id: "argument",
        number: "Letter 03",
        title: "When we have an argument",
        postmark: "Choosing us",
        salutation: "My Jaanu,",
        paragraphs: [
          "Disagreements are going to happen sometimes, especially when two people care deeply and are navigating life from afar. What matters to me is what we do after the frustration settles.",
          "A hard conversation does not change how much you mean to me. I never want us to become two people who swallow their feelings out of fear of conflict or distance.",
          "I want to learn how to hear you better, slow down when my pride gets in the way, apologize sincerely when I am wrong, and grow kinder together. You and I are on the same side, always.",
        ],
        closing: "Still learning, still choosing you,",
      },
      {
        id: "miss-me",
        number: "Letter 04",
        title: "When you miss me",
        postmark: "Counting the days",
        salutation: "Hey, my love,",
        paragraphs: [
          "If you're opening this because you miss me, I guarantee I'm missing you too. I miss the random conversations that go nowhere, the sound of your laugh when something catches you off guard, and simply hearing your voice in the middle of an ordinary day.",
          "I think about watching movies together without a screen separating us, sharing quiet walks, and all the small, unhurried things we haven't gotten to do enough yet.",
          "Hold onto that feeling of how good it will be the next time we're finally standing in front of each other. Every day that passes brings us one day closer.",
        ],
        closing: "Missing you more than I say,",
      },
      {
        id: "love-you",
        number: "Letter 05",
        title: "Just because I love you",
        postmark: "For no reason at all",
        salutation: "My Jaanu,",
        paragraphs: [
          "You didn't have to do anything special today to earn this letter. I just wanted you to have something to open on a completely normal afternoon and be reminded of how deeply you are loved.",
          "I love the warmth you bring into my life, the way you care about the little details, and the comfort of knowing I can be completely myself with you. Loving you doesn't feel like an effort—it feels like home.",
          "Thank you for being you, for letting me into your world, and for trusting me with your heart.",
        ],
        closing: "With all my love,",
      },
      {
        id: "cant-sleep",
        number: "Letter 06",
        title: "When you cannot sleep",
        postmark: "Late night",
        salutation: "Goodnight, Jaanu,",
        paragraphs: [
          "If your mind is still racing late at night, let's slow everything down for a minute. Drop your shoulders, unclench your jaw, and take one slow, deep breath.",
          "Whatever happened today—and whatever is waiting for you tomorrow—does not need to be solved at 2 a.m. Tomorrow is a fresh page, and you don't have to carry tonight's worries into your sleep.",
          "Close your eyes, let your thoughts rest, and imagine I'm right there keeping watch until morning.",
        ],
        closing: "Sleep peacefully, my love,",
      },
      {
        id: "reassurance",
        number: "Letter 07",
        title: "Read this whenever you need reassurance",
        postmark: "Always yours",
        salutation: "To my favourite person,",
        paragraphs: [
          "If doubt has been whispering in your ear today, let me be completely clear: you are important to me, you are appreciated, and you are loved.",
          "You never have to compete for my care or wonder where you stand with me. Even on busy days or quiet days, my heart hasn't moved an inch away from you.",
          "You are deeply cherished, Jaanu—today and every day after.",
        ],
        closing: "Certain of you, always,",
      },
    ] as LetterEntry[],
  },

  // PART 5 — THE M. MUSIC EXPERIENCE
  musicExperience: {
    title: "M.",
    artist: "Anıl Emre Daldal",
    // Configure a legitimate local audio file (e.g. "./assets/music/m.mp3")
    // OR a Spotify track ID (e.g. "623285334...") for an authorized Spotify embed.
    // If both are empty, the player clearly reports that no audio source is configured yet.
    localAudioUrl: "./assets/music/m.mp3",
    spotifyEmbedUrl: "",
    startTimeSeconds: 59, // Starts at 0:59
    // Time-synced English lines (in seconds) matched to playback time from 0:59 onward.
    // You can replace any line or timestamp below with your own short translated lines.
    syncedLines: [
      { time: 40, text: "It was obvious from the very first night" },
      { time: 45, text: "Where were you back then?" },
      { time: 50, text: "Just yesterday I was kissing you" },
      { time: 54, text: "You can't just tell me to \"Stop\" me" },
      { time: 58, text: "Your words, your eyes" },
      { time: 62, text: "Your hands are for me alone" },
      { time: 67, text: "My dreams, smiles" },
      { time: 72, text: "My hopes are for you alone" },
      { time: 77, text: "Before I could even find you, I'm losing myself" },
      { time: 83, text: "Now, in the sky" },
      { time: 86, text: "I find myself dancing with your own hands" },
      { time: 94, text: "Take me with you, my love" },
      { time: 103, text: "Give yourself to me, my love" },
      { time: 105, text: "Please come back, my love" },
      { time: 107, text: "Give yourself to me, my love" },
      { time: 109, text: "Take me with you, my darling" },
      { time: 112, text: "Give yourself back to me, my love" },
      { time: 113, text: "Please come back, my love" },
      { time: 122, text: "Give yourself back to me, my darling" },
    ],
    poeticPhrases: [
      "Some feelings are easier to hear than explain.",
      "Some songs feel like memories.",
      "Some people become a little part of every song.",
      "Somehow, this one reminds me of you.",
    ],
    endingLine1: "Some songs remind me of things I don't always know how to say.",
    endingLine2: "And somehow, this one reminds me of you.",
  },

  // PART 6 — 3000 LANGUAGES OF LOVE: TYPOGRAPHIC FLOWER ART
  bouquetSection: {
    aboveTitle: "Three beautiful flowers. Thousands of ways to say one thing.",
    subtitle: "If I could say I love you in every language in the world, I would.",
    tulipCaption:
      "Your first favourite. Some beautiful things always deserve a special place.",
    lilyCaption:
      "The flowers that became even more special after they found their way to you.",
    peonyCaption:
      "Soft, beautiful, and impossible not to admire. A little like someone I know.",
    belowLine1:
      "I wish I could tell you how much I love you in every language that has ever existed.",
    belowLine2:
      "Since I can't, I made you a little universe where every flower says it for me.",
    belowFinal: "Every petal, every word, every language... all for you, Jaanu.",
  },

  // PART 7 — WHENEVER YOU NEED ME
  wheneverSection: {
    heading: "Whenever you need me.",
    intro: [
      "You don't need a reason to talk to me.",
      "You don't need to wait until something goes wrong.",
      "You can call me because you're happy, because you're sad, because you miss me, because you have a random thought, or because you simply want to hear my voice.",
    ],
    cards: [
      {
        id: "hug",
        title: "I need a hug",
        message:
          "I wish I could wrap my arms around you right now and hold you until everything feels a little lighter. Until I can, consider this a very long virtual hug.",
      },
      {
        id: "talk",
        title: "I want to talk",
        message:
          "I'm listening, jaanu. Tell me whatever is on your mind. You don't have to organise your thoughts or find the perfect words.",
      },
      {
        id: "miss",
        title: "I just miss you",
        message:
          "I miss you too. I wish I could skip the distance sometimes and just be right there with you.",
      },
    ],
  },

  // PART 8 — THE FLOWER GARDEN
  gardenSection: {
    heading: "The Flower Garden",
    quote:
      "If I could, I'd fill your room with all three. Until then, here's a little garden that will always be yours.",
    flowers: [
      {
        id: "tulip",
        name: "Tulip",
        subtitle: "Your original favourite",
        annotation: "Fig. I — Tulipa",
        message:
          "You loved tulips before I even knew how to pick flowers for you. They remind me of how bright, graceful, and naturally lovely you are.",
      },
      {
        id: "lily",
        name: "Lily",
        subtitle: "The first flower you received",
        annotation: "Fig. II — Lilium",
        message:
          "The very first flower you ever received, and the one that quietly grew into your favourite. Anything that holds a special place in your heart holds one in mine too.",
      },
      {
        id: "peony",
        name: "Peony",
        subtitle: "Soft & timeless",
        annotation: "Fig. III — Paeonia",
        message:
          "Layered, gentle, and impossible to overlook. Every time I see peonies, I think of your softness and warmth.",
      },
    ],
  },

  // PART 9 — YOUR LITTLE SAFE SPACE
  safeSpace: {
    heading: "You can leave it here.",
    lines: [
      "Sometimes getting things out of your head is enough.",
      "You don't need to make sense.",
      "You don't need to explain anything to anyone.",
      "Just write.",
    ],
    placeholder: "Tell me what's going on in that pretty little head of yours...",
    privacyNote:
      "Private & local-only: your notes are saved exclusively in this browser on your device. Nothing is ever sent to any server or shared with anyone.",
  },

  // PART 10 — LITTLE INTERACTIVE SURPRISES
  hiddenEnvelope: {
    message:
      "You found my little secret.\n\nI hope you know how special you are to me.",
  },

  reassurances: [
    "You don't have to earn rest, kindness, or patience from me.",
    "Even on the days you feel quiet or distant, my care for you stays steady.",
    "You are allowed to have bad days without apologizing for them.",
    "Hearing your voice is still my favourite part of an ordinary day.",
    "You don't have to carry everything in silence—I'm right here.",
    "Every small detail you share with me matters to me.",
    "Distance is temporary; how much I care about you is not.",
    "You never look foolish for feeling deeply.",
    "I'm proud of how hard you try, even when you feel tired.",
    "You don't have to explain why something hurt for me to care that it did.",
    "My favourite place to be is wherever we're talking without watching the clock.",
    "You are gentler and stronger than you give yourself credit for.",
    "If today felt heavy, let's leave it at the door together.",
    "You never have to shrink your feelings to fit someone else's comfort.",
    "Even when we disagree, I am still on your side.",
    "I notice the little things you do, and I appreciate them more than you know.",
    "You deserve softness, not just on good days, but especially on hard ones.",
    "I'm not going anywhere, Jaanu.",
    "You make ordinary afternoons feel worth remembering.",
    "You don't have to have all the answers right now.",
    "Whenever you're ready to talk, I'm ready to listen.",
    "You are deeply loved—not for being perfect, just for being you.",
    "There is no version of my future where I don't want you beside me.",
    "Your happiness and your peace both matter to me.",
    "Even across miles, you are the closest person to my heart.",
    "You can always be messy, honest, and unfiltered with me.",
    "I'd rather sit with you in silence than be anywhere else.",
    "You are worth the patience, the effort, and every mile.",
    "Thank you for trusting me with your heart.",
    "No matter how today went, I'm glad you're in my life.",
    "You are my favourite person to come home to, even from afar.",
    "Take a breath—you're doing better than you think.",
  ],

  flowerSurprises: [
    { flower: "Tulip", note: "A quiet tulip for the girl who brightens my days without trying." },
    { flower: "Lily", note: "A white lily—the very first flower you received, and the one that became your favourite." },
    { flower: "Peony", note: "A soft peony for your gentle heart and warm smile." },
  ],

  memoriesGallery: {
    heading: "A Little Memory Gallery",
    subtitle: "Faded frames waiting for our favourite photographs.",
    items: [
      {
        id: "p1",
        imageUrl: "./assets/photographs/photo-1.jpeg",
        caption: "The pic that takes my heart",
        date: "",
        rotation: "-rotate-2",
      },
      {
        id: "p2",
        imageUrl: "./assets/photographs/photo-2.jpeg",
        caption: "The way you're smiling while thinking melts me",
        date: "",
        rotation: "rotate-1",
      },
      {
        id: "p3",
        imageUrl: "./assets/photographs/photo-3.jpeg",
        caption: "every spot of your face looks absolutely perfect",
        date: "",
        rotation: "-rotate-1",
      },
      {
        id: "p4",
        imageUrl: "./assets/photographs/photo-4.jpeg",
        caption: "The way you smiled, ahhhh.... jaanu - you just hit a direct love arrow to my centre of the heart",
        date: "",
        rotation: "rotate-2",
      },
    ] as PolaroidItem[],
  },

  // PART 11 — FINAL LETTER
  finalLetter: {
    pauses: [
      "On the days when you feel like the whole world is a little too much, remember that you have someone who wants to hear every little thing.",
      "You don't have to be strong all the time.",
      "You don't have to face everything alone.",
      "You can always come to me.",
    ],
    handwrittenClosing:
      "I'm here, Jaanu. Always trying, always learning, and always choosing us.",
    signature: "Yours, always.",
  },
};
