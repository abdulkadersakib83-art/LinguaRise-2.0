import { LessonMeta, RichStudentContent, RichTeacherContent } from '../types';
import { MODULE_MAP } from './curriculumIndex';

export interface FullLessonBundle {
  meta: LessonMeta;
  student: RichStudentContent;
  teacher: RichTeacherContent;
}

const FLAGSHIP_LESSONS: Record<string, { student: RichStudentContent; teacher: RichTeacherContent }> = {
  'l-m-0-1-1-1': {
    student: {
      introductionEn: 'Every fluent speaker begins by recognizing the 26 English letters and mastering the difference between letter names and their real spoken sounds.',
      introductionBn: 'ইংরেজি শেখার প্রথম ও সবচেয়ে জরুরি ধাপ হলো ২৬টি বর্ণ চেনা এবং বর্ণের নাম (Letter Name) ও তার প্রকৃত উচ্চারিত ধ্বনির (Sound) পার্থক্য বোঝা।',
      objectives: [
        'Identify and pronounce all 26 capital and small letters clearly',
        'Separate the 5 vowels (A, E, I, O, U) from the 21 consonants',
        'Recognize the difference between a letter name and its phonics sound',
      ],
      definitionBn: 'ইংরেজি বর্ণমালা (Alphabet) হলো ২৬টি প্রতীকের একটি সুশৃঙ্খল সেট, যার মধ্যে ৫টি স্বরবর্ণ (Vowel) এবং ২১টি ব্যঞ্জনবর্ণ (Consonant)। এগুলো মিলে ইংরেজিতে ৪৪টির মতো ধ্বনি তৈরি করে।',
      detailedExplanationBn: [
        'বাংলায় যেমন বর্ণ ও উচ্চারণ প্রায় এক, ইংরেজিতে তা সবসময় এক নয়। যেমন "A" বর্ণটির নাম "এই", কিন্তু "cat" শব্দে এর ধ্বনি /æ/ (অ্যা)।',
        'বড় হাতের অক্ষর (Capital Letters) বাক্যের শুরুতে, মানুষের নাম, শহর ও ভাষার নামের আগে বসে। ছোট হাতের অক্ষর (Small Letters) সাধারণ লেখায় সবচেয়ে বেশি ব্যবহৃত হয়।',
        'একবার ৫টি স্বরবর্ণের (A, E, I, O, U) মূল ধ্বনি ও ২১টি ব্যঞ্জনবর্ণের ধ্বনি শিখে গেলে আপনি নিজেই অচেনা সহজ ইংরেজি শব্দ পড়তে পারবেন।',
      ],
      rules: [
        { rule: 'Capital Letter Rule', structure: 'Sentence Start / Proper Noun → Capital (A–Z)', explanationBn: 'বাক্যের প্রথম অক্ষর এবং নির্দিষ্ট নাম (Dhaka, Rahim, English) সবসময় বড় হাতের হবে।', exception: 'I (আমি) শব্দটি বাক্যের যেখানেই থাকুক সবসময় বড় হাতের হবে।' },
        { rule: 'Vowel & Consonant Split', structure: '5 Vowels (a, e, i, o, u) + 21 Consonants', explanationBn: 'প্রতিটি ইংরেজি শব্দে অন্তত একটি Vowel ধ্বনি থাকে।', exception: '"y" কখনো কখনো Vowel-এর মতো কাজ করে (যেমন: sky, happy)।' },
      ],
      formulaBreakdown: [
        { part: 'C', role: 'Consonant', bn: 'ব্যঞ্জনবর্ণ', sample: 'c /k/, b /b/, p /p/' },
        { part: 'V', role: 'Vowel', bn: 'স্বরবর্ণ', sample: 'a /æ/, e /e/, i /ɪ/' },
        { part: 'C', role: 'Consonant', bn: 'ব্যঞ্জনবর্ণ', sample: 't /t/, n /n/, g /g/' },
      ],
      examples: [
        { level: 'Easy', en: 'A is for apple. B is for book.', bn: 'A দিয়ে আপেল। B দিয়ে বই।' },
        { level: 'Intermediate', en: 'Cat, pen, sit, box, and cup each contain one short vowel sound.', bn: 'Cat, pen, sit, box এবং cup প্রতিটি শব্দে একটি করে হ্রস্ব স্বরধ্বনি আছে।' },
        { level: 'Advanced', en: 'Although English has 26 letters, fluent readers actually decode roughly 44 distinct sounds.', bn: 'ইংরেজিতে ২৬টি বর্ণ থাকলেও দক্ষ পাঠকরা আসলে প্রায় ৪৪টি ভিন্ন ধ্বনি চিনে পড়েন।' },
      ],
      realLifeUsage: [
        'Spelling your name and email address over phone calls',
        'Reading street signs, forms, and digital interfaces accurately',
        'Pronouncing unfamiliar vocabulary by sounding out syllables',
      ],
      memoryTricks: [
        'Vowel sentence: "A E I O U — every word loves a vowel sound."',
        'Touch your throat while saying B vs P: B vibrates (voiced), P has only a puff of air (voiceless).',
      ],
      guidedPractice: [
        'Read aloud: A–a, B–b, C–c, D–d, E–e — first by name, then by sound.',
        'Blend slowly: /k/ + /æ/ + /t/ → cat; /p/ + /e/ + /n/ → pen.',
      ],
      independentPractice: [
        'Write your full name in CAPITAL letters, then in normal Title Case.',
        'List 5 objects in your room and circle every vowel inside each word.',
      ],
      fourSkills: {
        speaking: 'Spell your full name, city, and favorite food clearly letter by letter aloud.',
        listening: 'Listen to the audio playback of three vowels and notice whether the sound is short or long.',
        reading: 'Read these CVC words smoothly without pausing: bag, red, pin, hot, sun.',
        writing: 'Copy five uppercase-lowercase pairs and write one simple noun for each.',
      },
      commonMistakes: [
        { wrong: 'Writing small "i" for myself: "i am ready."', correct: 'I am ready.', reasonBn: 'নিজেকে বোঝাতে "I" সবসময় Capital Letter হবে।' },
        { wrong: 'Confusing letter name with sound (reading "cat" as "see-ay-tee").', correct: 'Blend sounds: /k/-/æ/-/t/ → cat.', reasonBn: 'শব্দ পড়তে বর্ণের নাম নয়, ধ্বনি (Phonics Sound) জোড়া লাগাতে হয়।' },
      ],
      quiz: [
        { id: 'q-01-1', type: 'mcq', prompt: 'How many vowels are in the standard English alphabet?', options: ['4', '5', '6', '21'], correctAnswer: '5', reasonEn: 'A, E, I, O, and U are the five English vowel letters.', explanationBn: 'ইংরেজি বর্ণমালায় A, E, I, O, U — এই ৫টি স্বরবর্ণ (Vowel) রয়েছে।' },
        { id: 'q-01-2', type: 'mcq', prompt: 'Which pronoun MUST always be capitalized?', options: ['he', 'we', 'i', 'you'], correctAnswer: 'i', reasonEn: 'The first-person singular pronoun "I" is always written uppercase.', explanationBn: 'নিজেকে বোঝানো "I" বাক্যের শুরুতে, মাঝে বা শেষে যেখানেই থাকুক বড় হাতের হবে।' },
        { id: 'q-01-3', type: 'correction', prompt: 'Fix the capitalization: "my name is karim from dhaka."', correctAnswer: 'My name is Karim from Dhaka.', reasonEn: 'Sentence starts and proper nouns require capital letters.', explanationBn: 'বাক্যের শুরু (My), ব্যক্তির নাম (Karim) ও শহরের নাম (Dhaka) বড় হাতের অক্ষরে হবে।' },
      ],
      homework: [
        'Practice writing A–Z (capital & small) neatly once in your notebook.',
        'Record yourself reading 10 simple three-letter words using the Pronunciation Studio.',
      ],
      revisionNotes: [
        '26 letters = 5 vowels + 21 consonants.',
        'Letter names ≠ Letter sounds.',
      ],
    },
    teacher: {
      teachingObjectives: [
        'Eliminate fear for zero-level learners by separating names from sounds calmly',
        'Ensure every learner can pronounce and write A–Z cleanly before moving to phonics',
      ],
      lessonPreparation: ['Prepare alphabet flashcard set (A–Z)', 'Mark the 5 vowels clearly in a contrasting color on the board'],
      requiredMaterials: ['Whiteboard & two markers', 'Alphabet chart / LinguaRise audio player', 'Student lined notebooks'],
      howToExplain: [
        'Start by greeting warmly in Bengali so beginners feel completely safe.',
        'Introduce the idea that letters have BOTH a name and a sound—compare it to a cat named "Mimi" whose sound is "meow".',
      ],
      bengaliScript: [
        '“আজ আমরা ইংরেজির একদম প্রথম দরজা খুলছি। ভয় পাওয়ার কোনো কারণ নেই—আমরা ধীরে ধীরে ২৬টি বর্ণের নাম এবং তার আসল শব্দ শিখব।”',
        '“একটি বিড়ালের যেমন নাম থাকে কিন্তু সে ডাকে অন্যভাবে, ঠিক তেমনি B বর্ণটির নাম ‘বি’, কিন্তু শব্দের ভেতরে এর আওয়াজ হলো ‘ব্’।”',
      ],
      boardNotes: [
        'ENGLISH ALPHABET = 26 Letters',
        'Vowels (5): A  E  I  O  U',
        'Consonants (21): B C D F G H J K L M N P Q R S T V W X Y Z',
        'Rule: Cat = /k/ + /æ/ + /t/  (Sounds make words!)',
      ],
      formulaExplanation: 'Use CVC boxes on the board to show learners physically how Consonant + Vowel + Consonant snaps together into a word.',
      teacherStudentDialogue: [
        { speaker: 'Teacher', line: 'What is the name of this letter?', bn: 'এই বর্ণটির নাম কী?' },
        { speaker: 'Student', line: 'It is B.', bn: 'এটি B।' },
        { speaker: 'Teacher', line: 'Great! And what sound does B make in "book"?', bn: 'দারুণ! "book" শব্দে B কী আওয়াজ করে?' },
        { speaker: 'Student', line: '/b/!', bn: '/ব্/!' },
      ],
      classroomActivities: ['Alphabet Echo Circle: teacher calls letter, students respond with sound + gesture', 'Vowel Hunt: learners circle vowels in 6 everyday words'],
      individualWork: 'Each student writes their full name and marks capital letters and vowels.',
      pairWork: 'Partners spell their hometown name aloud while the other writes it down without peeking.',
      groupWork: 'Small teams sort 12 word cards by opening vowel sound (a/e/i/o/u).',
      speakingDrills: ['Choral drill: A-/æ/, B-/b/, C-/k/, D-/d/, E-/e/ (3 rounds)', 'Name-spelling speed relay'],
      listeningActivities: ['Play UK/US audio of 5 simple words; learners hold up the matching vowel finger (1=A, 2=E, 3=I, 4=O, 5=U).'],
      errorCorrectionTechniques: ['Use gentle throat-touch modeling for voiced/voiceless errors instead of saying "Wrong".', 'Praise accurate effort before correcting letter-name confusion.'],
      homeworkInstructions: 'Ask students to bring 5 English words spotted on signs or packages around their neighborhood and circle their vowels.',
      assessmentRubric: [
        { criterion: 'Letter Recognition', excellent: 'Identifies all 26 letters instantly', developing: 'Identifies 20–25 with slight pause', needsWork: 'Confuses multiple letters (<20)' },
        { criterion: 'Sound vs Name', excellent: 'Cleanly blends CVC words by sound', developing: 'Needs cue for vowel sounds', needsWork: 'Spells letter names instead of blending' },
      ],
      timeManagement: [
        { phase: 'Warm-up & Welcome', minutes: 5, focus: 'Build comfort and explain name vs sound' },
        { phase: 'Core Alphabet & Vowels', minutes: 10, focus: 'Board mapping and choral drills' },
        { phase: 'Phonics Blending', minutes: 10, focus: 'CVC words and pair spelling' },
        { phase: 'Quick Check & Homework', minutes: 5, focus: 'Mini oral quiz and wrap-up' },
      ],
      studentEvaluation: ['Can the learner write their name with correct capitalization?', 'Can they blend at least 4 of 5 CVC words accurately?'],
    },
  },
  'l-m-1-4-1-1': {
    student: {
      introductionEn: 'Present Simple is the backbone of everyday English—used for habits, facts, routines, and permanent truths.',
      introductionBn: 'Present Simple হলো দৈনন্দিন ইংরেজির মেরুদণ্ড। অভ্যাস, চিরন্তন সত্য, দৈনন্দিন রুটিন ও স্থায়ী তথ্য বলতে এই Tense সবচেয়ে বেশি ব্যবহৃত হয়।',
      objectives: [
        'Explain when to use Present Simple accurately',
        'Form Affirmative, Negative, and Question sentences with do/does',
        'Apply the -s/-es rule for he, she, and it without mistakes',
      ],
      definitionBn: 'যে ক্রিয়ার কাজ বর্তমান সময়ে নিয়মিত ঘটে, অভ্যাস বোঝায় অথবা চিরন্তন সত্য প্রকাশ করে, তাকে Present Simple (Indefinite) Tense বলে।',
      detailedExplanationBn: [
        'Tense মানে হলো ক্রিয়ার সময়। Present Simple আমাদের বলে না যে কাজটি "এই মুহূর্তে" চলছে—বরং বলে কাজটি সাধারণত বা নিয়মিত ঘটে।',
        'মনে রাখার সহজ সূত্র: I, You, We, They-এর সাথে মূল Verb (V1) বসে। কিন্তু He, She, It বা যেকোনো একটি একবচন নামের সাথে Verb-এর শেষে -s বা -es যোগ করতে হয়।',
        'না-বাচক বা প্রশ্নবোধক বাক্যে do/does এসে গেলে মূল Verb থেকে -s/-es উঠে যায়—কারণ "does" ইতিমধ্যেই -es নিয়ে নিয়েছে!',
      ],
      rules: [
        { rule: 'Affirmative', structure: 'Subject + V1 (s/es for 3rd person singular) + Object', explanationBn: 'He/She/It বা একবচন Subject হলে Verb-এ s/es যুক্ত করুন।', exception: 'go→goes, watch→watches, study→studies (consonant+y → ies).' },
        { rule: 'Negative', structure: 'Subject + do not (don’t) / does not (doesn’t) + V1 + Object', explanationBn: 'Does বসে গেলে মূল verb-এ আর s/es থাকে না।' },
        { rule: 'Interrogative', structure: 'Do / Does + Subject + V1 + Object?', explanationBn: 'প্রশ্নের শুরুতে Do বা Does আনুন।' },
      ],
      formulaBreakdown: [
        { part: 'Subject', role: 'Doer (কর্তা)', bn: 'কাজটি যে করে', sample: 'She / They' },
        { part: 'V1(s/es)', role: 'Present Verb', bn: 'বর্তমান ক্রিয়া', sample: 'speaks / speak' },
        { part: 'Object', role: 'Receiver/Complement', bn: 'কর্ম / বাকি অংশ', sample: 'English every day' },
      ],
      examples: [
        { level: 'Easy', en: 'I read English for twenty minutes every morning.', bn: 'আমি প্রতিদিন সকালে বিশ মিনিট ইংরেজি পড়ি।' },
        { level: 'Intermediate', en: 'She does not miss her speaking practice, even on busy days.', bn: 'ব্যস্ত দিনেও সে তার স্পিকিং অনুশীলন মিস করে না।' },
        { level: 'Advanced', en: 'Water boils at 100°C, and the train departs promptly at 06:45.', bn: 'পানি ১০০° সেলসিয়াসে ফোটে এবং ট্রেন ঠিক সকাল ৬:৪৫-এ ছাড়ে।' },
      ],
      realLifeUsage: [
        'Explaining your daily routine and job responsibilities',
        'Stating scientific facts, schedules, and personal preferences',
        'Giving clear answers in job interviews ("I manage...", "I coordinate...")',
      ],
      memoryTricks: [
        'One S rule: Either the verb gets -s (She works) OR does gets -es (She does not work)—never both!',
        'Signal words: always, usually, often, sometimes, rarely, never, every day.',
      ],
      guidedPractice: [
        'Transform into negative: "He plays cricket every Friday." → "He does not play cricket every Friday."',
        'Transform into question: "You like coffee." → "Do you like coffee?"',
      ],
      independentPractice: [
        'Write 3 sentences about your own routine and 2 sentences about a friend using he/she.',
        'Read all 5 sentences aloud with clear final -s sounds.',
      ],
      fourSkills: {
        speaking: 'Describe your typical weekday in 45 seconds using at least 4 Present Simple verbs.',
        listening: 'Listen to the Café Dialogue and count how many Present Simple verbs Tariq uses.',
        reading: 'Scan your favorite routine paragraph and underline every -s/-es verb.',
        writing: 'Write a 5-line morning routine paragraph plus 2 questions to ask a partner.',
      },
      commonMistakes: [
        { wrong: 'He go to office every day.', correct: 'He goes to office every day.', reasonBn: 'He (3rd person singular) হওয়ায় go-এর সাথে -es যুক্ত হয়ে goes হবে।' },
        { wrong: 'Does she likes tea?', correct: 'Does she like tea?', reasonBn: 'প্রশ্নে Does চলে এলে likes থেকে s বাদ পড়ে শুধু like থাকে।' },
      ],
      quiz: [
        { id: 'q-14-1', type: 'mcq', prompt: 'Choose the correct sentence:', options: ['She work at a bank.', 'She works at a bank.', 'She working at a bank.', 'She does works at a bank.'], correctAnswer: 'She works at a bank.', reasonEn: 'Third-person singular subjects require -s on the verb in Present Simple.', explanationBn: 'She (3rd person singular) তাই verb-এ s যোগ করে "works" হবে।' },
        { id: 'q-14-2', type: 'mcq', prompt: 'Which question is grammatically correct?', options: ['Does he lives here?', 'Do he live here?', 'Does he live here?', 'Is he live here?'], correctAnswer: 'Does he live here?', reasonEn: 'Use "Does" + base form (live) without -s.', explanationBn: 'Does-এর পর মূল Verb-এর Base Form (live) বসে।' },
        { id: 'q-14-3', type: 'correction', prompt: 'Correct this sentence: "My brother don’t watch TV."', correctAnswer: "My brother doesn't watch TV.", reasonEn: 'Singular subject "my brother" pairs with "doesn’t".', explanationBn: 'My brother একবচন হওয়ায় don’t নয়, doesn’t বসে।' },
      ],
      homework: [
        'Write 6 affirmative, 3 negative, and 3 WH questions in Present Simple.',
        'Read them aloud twice and log any tricky verb in your notes.',
      ],
      revisionNotes: [
        'He/She/It → V1 + s/es (affirmative) | doesn’t + V1 (negative) | Does ... V1? (question).',
        'Never say "Does she works?" — always "Does she work?"',
      ],
    },
    teacher: {
      teachingObjectives: [
        'Contrast routine (Present Simple) with ongoing actions (Continuous) visually',
        'Eliminate double-s errors (Does he goes?) permanently through quick drills',
      ],
      lessonPreparation: ['Draw a simple habit timeline with repeated checkmarks on the board'],
      requiredMaterials: ['Whiteboard, habit timeline marker, daily routine prompt cards'],
      howToExplain: [
        'Begin by asking 3 learners what time they wake up every day—collect real sentences on the board.',
        'Highlight the "Magnet of S": show visually how -s moves from the verb onto DO→DOES in negatives and questions.',
      ],
      bengaliScript: [
        '“আজ আমরা দেখব কীভাবে ইংরেজিতে নিজের প্রতিদিনের রুটিন ও অভ্যাস নিখুঁতভাবে বলা যায়।”',
        '“একটি চমৎকার জাদু দেখুন: He works বাক্যে ‘s’ আছে verb-এর মাথায়। প্রশ্ন করতে গেলেই DO এসে ওই ‘s’-টিকে টেনে নিয়ে হয়ে যায় DOES! তখন verb শান্ত হয়ে যায়: Does he work?”',
      ],
      boardNotes: [
        'I / You / We / They  →  work  |  don’t work  |  Do ... work?',
        'He / She / It        →  works |  doesn’t work | Does ... work?',
        'MAGNET RULE:  works  →  DOES + work (ONLY ONE -s!)',
      ],
      formulaExplanation: 'Point physically at the letter "s" when transforming affirmative → negative → question so visual learners retain the shift instantly.',
      teacherStudentDialogue: [
        { speaker: 'Teacher', line: 'Rahim wakes up at 6 AM. Now make it a question!', bn: 'রহিম সকাল ৬টায় ওঠে। এখন এটাকে প্রশ্ন করো!' },
        { speaker: 'Student', line: 'Does Rahim wakes up at 6 AM?', bn: 'রহিম কি সকাল ৬টায় ওঠে?' },
        { speaker: 'Teacher', line: 'Almost! Remember the magnet—where did the -s move?', bn: 'প্রায় ঠিক হয়েছে! চুম্বক নিয়ম মনে করো—s টা কোথায় সরে গেল?' },
        { speaker: 'Student', line: 'Oh! Does Rahim wake up at 6 AM?', bn: 'ওহ! Does Rahim wake up at 6 AM?' },
      ],
      classroomActivities: ['Find Someone Who... (Present Simple habit grid)', 'Quick-Fire Error Buzzer (students spot missing/extra -s)'],
      individualWork: 'Learners write 5 true facts about themselves and 1 false habit.',
      pairWork: 'Pairs guess which habit is false by asking follow-up Do/Does questions.',
      groupWork: 'Small groups build a fictional daily schedule and present it in 60 seconds.',
      speakingDrills: ['Pronunciation check of final -s: /s/ (works), /z/ (reads), /ɪz/ (watches)'],
      listeningActivities: ['Play a short routine audio; students tick frequency words (always/usually/never).'],
      errorCorrectionTechniques: ['Point to the board magnet rule silently so learners self-correct.'],
      homeworkInstructions: 'Write a 6-sentence diary about a family member’s weekday using he/she accurately.',
      assessmentRubric: [
        { criterion: '3rd Person -s Accuracy', excellent: '90–100% consistent', developing: '1–2 minor slips', needsWork: 'Frequent missing -s or double-s' },
        { criterion: 'Question Formation', excellent: 'Fluent Do/Does questions', developing: 'Occasional word-order pause', needsWork: 'Omits auxiliary verb' },
      ],
      timeManagement: [
        { phase: 'Context & Real Examples', minutes: 7, focus: 'Daily routine elicitation' },
        { phase: 'Rule & Magnet Trick', minutes: 8, focus: 'Affirmative/Negative/Question board chart' },
        { phase: 'Guided & Pair Practice', minutes: 10, focus: 'Find Someone Who interview' },
        { phase: 'Pronunciation & Exit Quiz', minutes: 5, focus: 'Quick-fire oral check' },
      ],
      studentEvaluation: ['Verify every learner produces at least 2 clean Does/Doesn’t sentences independently.'],
    },
  },
  'l-m-2-1-1-1': {
    student: {
      introductionEn: 'Comparing Present Simple (habits) with Present Continuous (actions happening now) stops the single most common learner confusion in English.',
      introductionBn: 'Present Simple (অভ্যাস) এবং Present Continuous (চলমান কাজ)-এর পার্থক্য পরিষ্কার হলে ইংরেজিতে কথা বলার সবচেয়ে বড় একটি ভুল চিরতরে দূর হয়ে যায়।',
      objectives: [
        'Contrast permanent routines with temporary or right-now actions',
        'Identify stative verbs that refuse -ing forms',
        'Use time markers accurately for both tenses',
      ],
      definitionBn: 'Present Simple অভ্যাস বা স্থায়ী সত্য বোঝায়, আর Present Continuous এই মুহূর্তে বা সাময়িকভাবে চলমান কাজ বোঝায়।',
      detailedExplanationBn: [
        'তুলনা করুন: "I teach English" মানে আমি পেশাগতভাবে ইংরেজি শেখাই (স্থায়ী)। "I am teaching English" মানে আমি ঠিক এখন ইংরেজি শেখাচ্ছি (চলমান)।',
        'Stative Verbs যেমন know, believe, love, understand, need—এগুলো সাধারণত অনুভূতি বা অবস্থা বোঝায় বলে Continuous (am knowing) হয় না।',
      ],
      rules: [
        { rule: 'Present Simple', structure: 'Sub + V1(s/es)', explanationBn: 'স্থায়ী অবস্থা, রুটিন, অভ্যাস ও সত্য।' },
        { rule: 'Present Continuous', structure: 'Sub + am/is/are + V-ing', explanationBn: 'এখন চলছে এমন কাজ বা অস্থায়ী পরিকল্পনা।', exception: 'Stative verbs (know, want, understand) rarely take -ing.' },
      ],
      formulaBreakdown: [
        { part: 'am/is/are', role: 'Be Auxiliary', bn: 'সাহায্যকারী Be ক্রিয়া', sample: 'I am / She is / They are' },
        { part: 'V-ing', role: 'Present Participle', bn: 'চলমান ক্রিয়ার রূপ', sample: 'speaking / reading / preparing' },
      ],
      examples: [
        { level: 'Easy', en: 'She usually walks, but today she is taking the bus.', bn: 'সে সাধারণত হেঁটে যায়, কিন্তু আজ সে বাসে যাচ্ছে।' },
        { level: 'Intermediate', en: 'I understand the rule now, so I am revising my examples.', bn: 'আমি এখন নিয়মটি বুঝতে পারছি, তাই উদাহরণগুলো রিভিশন দিচ্ছি।' },
        { level: 'Advanced', en: 'Although our team operates from Dhaka, we are piloting a hybrid schedule this quarter.', bn: 'আমাদের দল ঢাকা থেকে কাজ করলেও এই প্রান্তিকে আমরা একটি হাইব্রিড সময়সূচি পরীক্ষা করছি।' },
      ],
      realLifeUsage: ['Updating managers on current projects vs permanent roles', 'Describing photos and live scenes'],
      memoryTricks: ['"Usually" = Simple. "Right now / these days" = Continuous.'],
      guidedPractice: ['Fill in: "Listen! Someone ___ (knock) at the door." → is knocking.'],
      independentPractice: ['Write 3 contrasting pairs comparing your usual life with what you are doing this week.'],
      fourSkills: {
        speaking: 'Look around your room and say 3 things happening right now, then 2 things that happen every day.',
        listening: 'Identify time clues (usually vs right now) in a short spoken audio.',
        reading: 'Highlight routine verbs in one color and active temporary verbs in another.',
        writing: 'Write a 6-sentence status update email contrasting normal duties with this week’s task.',
      },
      commonMistakes: [
        { wrong: 'I am knowing the answer.', correct: 'I know the answer.', reasonBn: 'Know একটি Stative Verb; এর Continuous রূপ হয় না।' },
        { wrong: 'Look! It rains outside.', correct: 'Look! It is raining outside.', reasonBn: 'Look! নির্দেশ করছে কাজটি ঠিক এখন চলছে, তাই Present Continuous হবে।' },
      ],
      quiz: [
        { id: 'q-21-1', type: 'mcq', prompt: 'Choose the best fit: "Right now, I ___ a presentation."', options: ['prepare', 'am preparing', 'prepares', 'prepared'], correctAnswer: 'am preparing', reasonEn: '"Right now" signals an ongoing action in Present Continuous.', explanationBn: '"Right now" থাকায় কাজটি এখন চলছে বোঝায়, তাই am preparing সঠিক।' },
        { id: 'q-21-2', type: 'correction', prompt: 'Fix the error: "She is understanding every word."', correctAnswer: 'She understands every word.', reasonEn: 'Understand is a stative verb and takes Present Simple.', explanationBn: 'Understand একটি Stative Verb, তাই Continuous নয়, Simple রূপ বসে।' },
      ],
      homework: ['Draft a 2-column chart: "My Permanent Life (Simple)" vs "My Current Week (Continuous)".'],
      revisionNotes: ['Permanent = Simple | Temporary / Now = Continuous | Stative = Never -ing.'],
    },
    teacher: {
      teachingObjectives: ['Make students feel the visual contrast between a looping habit and a camera snapshot now'],
      lessonPreparation: ['Prepare 6 contrasting picture/scenario flashcards'],
      requiredMaterials: ['Whiteboard two-column chart', 'Action cue cards'],
      howToExplain: ['Mime writing on the board while saying "I am writing right now", then step back and say "I write every day".'],
      bengaliScript: ['“চিন্তা করুন দুটি দৃশ্য: একটি ফটো-ক্যামেরা (এখন কী হচ্ছে), আরেকটি ক্যালেন্ডার (সবসময় কী হয়)। ক্যালেন্ডার = Present Simple, লাইভ ক্যামেরা = Present Continuous!”'],
      boardNotes: ['CALENDAR (Always) → I teach English.', 'LIVE CAMERA (Now) → I am teaching Lesson 2.1.'],
      formulaExplanation: 'Stress that forgetting "am/is/are" turns Present Continuous into broken English.',
      teacherStudentDialogue: [
        { speaker: 'Teacher', line: 'I am knowing him — does that sound right?', bn: 'I am knowing him — এটা কি ঠিক শোনায়?' },
        { speaker: 'Student', line: 'No, it should be I know him!', bn: 'না, এটা হবে I know him!' },
      ],
      classroomActivities: ['Live Reporter Game: describe what classmates are miming right now'],
      individualWork: 'Sort 10 verbs into Dynamic vs Stative lists.',
      pairWork: 'Ask partner 3 "What do you usually...?" and 3 "What are you ... these days?" questions.',
      groupWork: 'Create a 3-scene comic contrasting usual routine vs unusual holiday.',
      speakingDrills: ['Rapid contrast switch drill ("I drive / I am driving")'],
      listeningActivities: ['Spot the tense error in 4 spoken sentences read by the teacher.'],
      errorCorrectionTechniques: ['Ask "Calendar or Live Camera?" as a quick non-verbal cue.'],
      homeworkInstructions: 'Observe your neighborhood for 2 minutes and write 5 live Present Continuous sentences.',
      assessmentRubric: [
        { criterion: 'Tense Selection', excellent: 'Always chooses Simple vs Continuous cleanly', developing: 'Minor slip with stative verbs', needsWork: 'Mixes habit with right-now form' },
      ],
      timeManagement: [
        { phase: 'Demo & Metaphor', minutes: 8, focus: 'Calendar vs Live Camera' },
        { phase: 'Stative Verb Check', minutes: 7, focus: 'Common Bengali interference fixes' },
        { phase: 'Mime & Pair Roleplay', minutes: 10, focus: 'Active speaking' },
        { phase: 'Wrap-up Quiz', minutes: 5, focus: 'Error spotting' },
      ],
      studentEvaluation: ['Ensure zero learners leave using "I am understanding" or "I am knowing".'],
    },
  },
  'l-m-3-1-1-1': {
    student: {
      introductionEn: 'Modal verbs transform flat facts into polite requests, smart advice, clear ability, and nuanced possibility.',
      introductionBn: 'Modal Verbs সাধারণ একটি বাক্যকে ভদ্র অনুরোধ, পরামর্শ, সক্ষমতা ও সম্ভাবনার ভাষায় রূপান্তর করে।',
      objectives: ['Differentiate can/could (ability & polite permission) from may/might (possibility & formal permission)', 'Avoid adding -s or "to" after core modals'],
      definitionBn: 'Modal Verb হলো বিশেষ সাহায্যকারী ক্রিয়া (can, could, may, might, must, should ইত্যাদি) যা মূল Verb-এর আগে বসে বক্তার মনোভাব প্রকাশ করে।',
      detailedExplanationBn: [
        'Can সাধারণত বর্তমান সক্ষমতা ও বন্ধুত্বপূর্ণ অনুরোধ বোঝায়। Could হলো অতীত সক্ষমতা অথবা আরও ভদ্র অনুরোধ।',
        'May আনুষ্ঠানিক অনুমতি ও মাঝারি সম্ভাবনা বোঝায়। Might তুলনামূলক কম সম্ভাবনা বোঝায়।',
        'সবচেয়ে বড় নিয়ম: Modal Verb-এর পর সবসময় মূল Verb-এর Base Form (V1) বসে—কখনো to, -s, -ed বা -ing নয়!',
      ],
      rules: [
        { rule: 'Core Modal Structure', structure: 'Subject + Modal + V1', explanationBn: 'Subject যাই হোক Modal কখনো বদলায় না।' },
        { rule: 'Politeness Ladder', structure: 'Can I... < Could I... < May I...', explanationBn: 'ডানদিকে গেলে ভদ্রতা ও আনুষ্ঠানিকতা বাড়ে।' },
      ],
      formulaBreakdown: [
        { part: 'Modal', role: 'Attitude Marker', bn: 'মনোভাব প্রকাশক', sample: 'can / could / may / might' },
        { part: 'V1', role: 'Bare Infinitive', bn: 'মূল ক্রিয়ার প্রথম রূপ', sample: 'speak / borrow / arrive' },
      ],
      examples: [
        { level: 'Easy', en: 'Can you help me check this sentence?', bn: 'তুমি কি এই বাক্যটি যাচাই করতে সাহায্য করতে পারবে?' },
        { level: 'Intermediate', en: 'Could I borrow your notes for ten minutes? It might rain later.', bn: 'আমি কি দশ মিনিটের জন্য তোমার নোটটা নিতে পারি? পরে বৃষ্টি হতে পারে।' },
        { level: 'Advanced', en: 'May I suggest we postpone the launch? The client might prefer a fuller demo.', bn: 'আমি কি প্রস্তাব করতে পারি আমরা লঞ্চটি পিছিয়ে দিই? ক্লায়েন্ট হয়তো আরও পূর্ণাঙ্গ ডেমো পছন্দ করবেন।' },
      ],
      realLifeUsage: ['Polite workplace requests', 'Expressing cautious estimates without overpromising'],
      memoryTricks: ['Modal + V1 = Best Friends Forever (never put "to" between them!).'],
      guidedPractice: ['Upgrade "Give me the file" to a polite Could request.'],
      independentPractice: ['Write 1 sentence each for ability (can), past ability (could), formal permission (may), and weak possibility (might).'],
      fourSkills: {
        speaking: 'Roleplay a customer asking for help using Could and May.',
        listening: 'Identify speaker certainty level (may vs might) in a weather update.',
        reading: 'Circle all modal verbs inside a polite business email.',
        writing: 'Rewrite 3 blunt commands into diplomatic modal requests.',
      },
      commonMistakes: [
        { wrong: 'She can to drive.', correct: 'She can drive.', reasonBn: 'Core modal-এর পর কখনো "to" বসে না।' },
        { wrong: 'He might comes late.', correct: 'He might come late.', reasonBn: 'Might-এর পর মূল verb-এ -s যুক্ত হয় না।' },
      ],
      quiz: [
        { id: 'q-31-1', type: 'mcq', prompt: 'Which request is the most polite for a formal meeting?', options: ['Can I speak?', 'May I share a brief point?', 'I will speak.', 'Give me time.'], correctAnswer: 'May I share a brief point?', reasonEn: '"May I..." is the highest formal register among core permission modals.', explanationBn: 'আনুষ্ঠানিক মিটিংয়ে "May I..." সবচেয়ে ভদ্র ও মানসম্মত।' },
        { id: 'q-31-2', type: 'correction', prompt: 'Correct: "He can speaks three languages."', correctAnswer: 'He can speak three languages.', reasonEn: 'Modals are always followed by the bare base verb (V1).', explanationBn: 'Can-এর পর speaks নয়, base form "speak" বসে।' },
      ],
      homework: ['Write a 4-question polite email using could and might.'],
      revisionNotes: ['Modal + V1 (no -s, no to).', 'Can < Could < May for politeness.'],
    },
    teacher: {
      teachingObjectives: ['Teach politeness grading so learners stop sounding unintentionally blunt'],
      lessonPreparation: ['Draw a 3-step Politeness Ladder on the whiteboard'],
      requiredMaterials: ['Scenario cards (friend, boss, stranger)'],
      howToExplain: ['Act out asking for water in three tones (command, Can, Could/May) so learners immediately hear the social shift.'],
      bengaliScript: ['“একই জিনিস বন্ধুকে বললে চলে ‘Can I...’, কিন্তু অফিসে বস বা অপরিচিত কাউকে বললে ‘Could I...’ বা ‘May I...’ বললে আপনাকে অনেক বেশি মার্জিত ও দক্ষ মনে হবে।”'],
      boardNotes: ['Friend → Can I...?', 'Colleague/Customer → Could I...?', 'Formal → May I...?'],
      formulaExplanation: 'Drill Modal + V1 until students physically cringe at "can to go".',
      teacherStudentDialogue: [
        { speaker: 'Teacher', line: 'How do you ask your manager to repeat a date?', bn: 'ম্যানেজারকে কোনো তারিখ আবার বলতে কীভাবে বলবেন?' },
        { speaker: 'Student', line: 'Could you please repeat that date?', bn: 'আপনি কি অনুগ্রহ করে তারিখটি আবার বলবেন?' },
      ],
      classroomActivities: ['Politeness Upgrade Station: turn 6 rude requests into diplomatic sentences'],
      individualWork: 'Complete modal gap-fill comparing certainty.',
      pairWork: 'Roleplay a hotel check-in using Could and May.',
      groupWork: 'Forecast tomorrow’s weather and commute using may/might.',
      speakingDrills: ['Fast politeness ladder chant'],
      listeningActivities: ['Judge whether 4 audio requests sound casual or formal.'],
      errorCorrectionTechniques: ['Flash fingers or shake head softly on extra "-s" after modals.'],
      homeworkInstructions: 'Note down 3 modal sentences heard in a podcast or video.',
      assessmentRubric: [
        { criterion: 'Register Appropriacy', excellent: 'Matches modal cleanly to listener', developing: 'Mostly accurate', needsWork: 'Uses blunt imperatives formally' },
      ],
      timeManagement: [
        { phase: 'Social Tone Demo', minutes: 6, focus: 'Why politeness matters' },
        { phase: 'Core Rules & Ladder', minutes: 10, focus: 'Can/Could/May/Might' },
        { phase: 'Upgrade Roleplays', minutes: 10, focus: 'Workplace scenarios' },
        { phase: 'Quick Check', minutes: 4, focus: 'Error fix drill' },
      ],
      studentEvaluation: ['Confirm 100% accuracy on Modal + V1 before advancing.'],
    },
  },
};

function buildGeneratedStudentContent(meta: LessonMeta): RichStudentContent {
  const mod = MODULE_MAP[meta.moduleId];
  const formulaText = meta.formula ?? 'Core Pattern → Context → Natural Expression';
  const focusList = meta.subtopics.length > 0 ? meta.subtopics : [meta.title];

  const formulaBreakdown = formulaText.split(/[|+→]/).map((chunk) => chunk.trim()).filter(Boolean).slice(0, 4).map((token, idx) => ({
    part: token,
    role: idx === 0 ? 'Opening Element' : idx === 1 ? 'Core Structure' : 'Extension / Context',
    bn: `${token} অংশটি বাক্যে অর্থ ও কাঠামো সুস্পষ্ট করে`,
    sample: meta.subtopics[idx] ?? meta.title,
  }));

  return {
    introductionEn: `In ${meta.code} (${meta.title}), you build practical mastery over ${focusList.slice(0, 3).join(', ')} inside ${mod?.title ?? 'the LinguaRise curriculum'}.`,
    introductionBn: `${meta.code} (${meta.titleBn}) পাঠে আপনি সহজ বাংলা ব্যাখ্যা, বাস্তব উদাহরণ ও অনুশীলনের মাধ্যমে ${focusList.slice(0, 3).join(', ')} বিষয়টি স্পষ্টভাবে আয়ত্ত করবেন।`,
    objectives: [
      `Understand the exact purpose and structure of ${meta.title}`,
      `Apply ${focusList[0]} naturally across speaking and writing`,
      `Spot and fix common learner mistakes related to ${meta.focusSkill.toLowerCase()}`,
    ],
    definitionBn: `${meta.titleBn} হলো ইংরেজি ${meta.focusSkill}-এর একটি অপরিহার্য অংশ (${mod?.titleBn ?? ''}), যা আপনার বাক্য গঠন ও বাস্তব যোগাযোগকে আরও নির্ভুল ও সাবলীল করে।`,
    detailedExplanationBn: [
      `কেন শিখবেন: ${mod?.objectiveBn ?? meta.titleBn + ' বাস্তব ইংরেজিতে নিয়মিত ব্যবহৃত হয়।'}`,
      `মূল বিষয়সমূহ: এই পাঠে আমরা পর্যায়ক্রমে শিখব — ${focusList.join(' • ')}। প্রতিটি উপ-বিষয় মুখস্থ না করে নিজের জীবনের উদাহরণ দিয়ে অনুশীলন করুন।`,
      `ব্যবহারিক কৌশল: প্রথমে কাঠামোটি (${formulaText}) বুঝুন, এরপর তিনটি সহজ বাক্য জোরে উচ্চারণ করে বলুন এবং একটি ছোট অনুচ্ছেদে প্রয়োগ করুন।`,
    ],
    rules: focusList.slice(0, 3).map((sub, i) => ({
      rule: `${i + 1}. ${sub}`,
      structure: formulaText,
      explanationBn: `"${sub}" ব্যবহারের সময় প্রসঙ্গ, কাল (Tense) এবং Subject–Verb সামঞ্জস্য যাচাই করুন।`,
      exception: i === 0 ? 'Always compare formal writing vs natural spoken usage before finalizing a sentence.' : undefined,
    })),
    formulaBreakdown,
    examples: [
      {
        level: 'Easy',
        en: `Today I am practicing ${focusList[0]} in short, clear sentences.`,
        bn: `আজ আমি ছোট ও পরিষ্কার বাক্যে ${focusList[0]} অনুশীলন করছি।`,
      },
      {
        level: 'Intermediate',
        en: `When you apply ${meta.title.toLowerCase()} consistently, your message becomes clearer and more natural.`,
        bn: `আপনি যখন নিয়মিত ${meta.titleBn} প্রয়োগ করেন, তখন আপনার বক্তব্য আরও স্পষ্ট ও স্বাভাবিক হয়।`,
      },
      {
        level: 'Advanced',
        en: `Mastery of ${focusList[0]} allows speakers and educators to convey precise nuance without awkward hesitation.`,
        bn: `${focusList[0]}-এর ওপর দক্ষতা বক্তা ও শিক্ষকদের দ্বিধা ছাড়াই সূক্ষ্ম অর্থ প্রকাশে সক্ষম করে।`,
      },
    ],
    realLifeUsage: [
      `Using ${focusList[0]} clearly in everyday conversations and study notes`,
      `Delivering accurate ${meta.focusSkill.toLowerCase()} performance in academic or workplace settings`,
      `Explaining the concept confidently when helping peers or teaching learners`,
    ],
    memoryTricks: [
      `Anchor "${meta.title}" to 1 memorable sentence from your own daily life.`,
      'Use the 3× Rule: Say it once slowly, once naturally, and write it once from memory.',
    ],
    guidedPractice: [
      `Review each subtopic aloud: ${focusList.join(', ')}.`,
      `Adapt the model formula (${formulaText}) to describe something in your home or workplace.`,
    ],
    independentPractice: [
      `Write 3 original sentences applying ${focusList[0]} without checking the examples above.`,
      'Use the Pronunciation Studio to record and listen back to your clearest sentence.',
    ],
    fourSkills: {
      speaking: `Speak for 45 seconds using ${focusList[0]} at least twice naturally.`,
      listening: `Play the example sentences with the Audio button in both UK and US accents and shadow them.`,
      reading: `Scan all three example tiers (Easy → Advanced) and note how sentence complexity expands.`,
      writing: `Write a short 3–4 sentence note summarizing ${meta.title} in your Personal Notes box below.`,
    },
    commonMistakes: [
      {
        wrong: `Memorizing "${focusList[0]}" purely as a rule without speaking aloud.`,
        correct: `Produce 3 original spoken sentences immediately after reading the rule.`,
        reasonBn: 'শুধু নিয়ম মুখস্থ করলে বাস্তব কথোপকথনে দ্রুত প্রয়োগ করা যায় না।',
      },
      {
        wrong: 'Translating word-for-word from Bengali into English structure.',
        correct: `Follow English pattern order: ${formulaText}`,
        reasonBn: 'বাংলা ও ইংরেজির বাক্যক্রম ভিন্ন; তাই সরাসরি ইংরেজি Pattern অনুসরণ করুন।',
      },
    ],
    quiz: [
      {
        id: `q-${meta.id}-1`,
        type: 'mcq',
        prompt: `Which module in LinguaRise contains "${meta.title}"?`,
        options: [
          `Module ${mod?.code ?? '0.1'} — ${mod?.title ?? 'Core'}`,
          'Unrelated External Module',
          'Optional Appendix Only',
          'None of the above',
        ],
        correctAnswer: `Module ${mod?.code ?? '0.1'} — ${mod?.title ?? 'Core'}`,
        reasonEn: `This lesson belongs to Module ${mod?.code ?? ''}: ${mod?.title ?? ''}.`,
        explanationBn: `এই পাঠটি Module ${mod?.code ?? ''} (${mod?.titleBn ?? ''})-এর একটি আবশ্যক অংশ।`,
      },
      {
        id: `q-${meta.id}-2`,
        type: 'mcq',
        prompt: `What is the primary skill focus of Lesson ${meta.code}?`,
        options: [meta.focusSkill, 'Silent Copying', 'Memorizing Random Lists', 'Skipping Audio'],
        correctAnswer: meta.focusSkill,
        reasonEn: `This lesson directly strengthens ${meta.focusSkill}.`,
        explanationBn: `পাঠ ${meta.code}-এর মূল লক্ষ্য হলো ${meta.focusSkill} দক্ষতা উন্নত করা।`,
      },
      {
        id: `q-${meta.id}-3`,
        type: 'mcq',
        prompt: `Which study habit best cements "${focusList[0]}" in long-term memory?`,
        options: [
          'Reading once silently and moving on',
          'Making 3 original spoken and written examples',
          'Skipping the quiz and revision',
          'Memorizing without context',
        ],
        correctAnswer: 'Making 3 original spoken and written examples',
        reasonEn: 'Active production (speaking & writing original sentences) locks patterns into memory.',
        explanationBn: 'নিজে নতুন বাক্য তৈরি করে বলা ও লেখা যেকোনো নিয়ম দীর্ঘস্থায়ীভাবে মনে রাখতে সাহায্য করে।',
      },
    ],
    homework: [
      `Complete 3 original sentences covering: ${focusList.slice(0, 2).join(' & ')}.`,
      'Re-read the Revision Notes tomorrow morning for 3 minutes (spaced repetition).',
    ],
    revisionNotes: [
      `Core Focus: ${meta.title} (${meta.titleBn}).`,
      `Key Formula: ${formulaText}.`,
      `Subtopics Checklist: ${focusList.join(', ')}.`,
    ],
  };
}

function buildGeneratedTeacherContent(meta: LessonMeta): RichTeacherContent {
  const focusList = meta.subtopics.length > 0 ? meta.subtopics : [meta.title];
  return {
    teachingObjectives: [
      `Guide learners comfortably from Bengali concept clarity to active English use of ${meta.title}`,
      `Verify comprehension of all ${focusList.length} subtopic(s) through pair production`,
    ],
    lessonPreparation: [
      `Write the lesson code (${meta.code}) and core formula on the top corner of the board`,
      'Prepare 2 real-life everyday examples familiar to your specific age/career group',
    ],
    requiredMaterials: ['Whiteboard & markers', 'LinguaRise audio playback (UK/US)', 'Student notebooks / quiz sheet'],
    howToExplain: [
      `Begin with a quick real-life hook connecting ${meta.title} to a situation learners already know.`,
      `Break down "${meta.formula ?? focusList[0]}" step by step in simple Bengali before eliciting English examples.`,
      'Move rapidly from controlled choral drill → pair practice → personal sentence creation.',
    ],
    bengaliScript: [
      `“আজকের পাঠে (${meta.titleBn}) আমরা মুখস্থ করা বাদ দিয়ে হাতে-কলমে দেখব কীভাবে এটি বাস্তব ইংরেজি বলা ও লেখায় ব্যবহার করতে হয়।”`,
      `“প্রথমে আমরা মূল কাঠামোটি বুঝব, তারপর আপনারা প্রত্যেকে নিজের জীবন থেকে অন্তত দুটি করে বাক্য তৈরি করবেন।”`,
    ],
    boardNotes: [
      `${meta.code} — ${meta.title}`,
      `Structure: ${meta.formula ?? 'Context → Pattern → Natural Production'}`,
      `Topics: ${focusList.slice(0, 4).join(' | ')}`,
    ],
    formulaExplanation: `Underline each functional slot inside "${meta.formula ?? meta.title}" and invite volunteers to swap words in place.`,
    teacherStudentDialogue: [
      { speaker: 'Teacher', line: `Can someone give me a short real-life example for ${focusList[0]}?`, bn: `কেউ কি ${focusList[0]}-এর একটি ছোট বাস্তব উদাহরণ দিতে পারবেন?` },
      { speaker: 'Student', line: 'Sure! Let me try making a sentence from my own routine.', bn: 'অবশ্যই! আমি আমার নিজের রুটিন থেকে একটি বাক্য চেষ্টা করছি।' },
      { speaker: 'Teacher', line: 'Excellent effort! Now repeat it with slightly smoother rhythm.', bn: 'চমৎকার চেষ্টা! এবার আরেকটু স্বাভাবিক ছন্দে আবার বলুন।' },
    ],
    classroomActivities: [
      `Concept Check Board Race focused on ${focusList[0]}`,
      'Guided sentence transformation relay in teams of 3–4',
    ],
    individualWork: `Each learner drafts 3 personal examples demonstrating ${focusList.join(', ')}.`,
    pairWork: 'Learners exchange examples, listen for accuracy, and ask one follow-up question.',
    groupWork: `Teams compose a short 4-line dialogue incorporating ${meta.title} and perform it aloud.`,
    speakingDrills: ['Slow-to-Natural speed shadowing of the 3 model examples', '60-second pair fluency rotation'],
    listeningActivities: ['Play the lesson example audio once for gist and a second time for exact structure recognition.'],
    errorCorrectionTechniques: [
      'Use delayed gentle correction during fluency drills so learner confidence stays high.',
      'Highlight recurring class errors anonymously on the board and let students fix them together.',
    ],
    homeworkInstructions: `Assign 5 original sentences + a 1-minute audio self-check covering ${meta.title}.`,
    assessmentRubric: [
      { criterion: 'Accuracy', excellent: 'Applies structure cleanly across new contexts', developing: 'Accurate with minor slips', needsWork: 'Requires repeated scaffolding' },
      { criterion: 'Fluency & Delivery', excellent: 'Natural pace and clear pronunciation', developing: 'Slight hesitation between clauses', needsWork: 'Reads word-by-word with long pauses' },
      { criterion: 'Comprehension', excellent: 'Explains rule clearly in own words', developing: 'Recognizes examples correctly', needsWork: 'Struggles to distinguish target pattern' },
    ],
    timeManagement: [
      { phase: 'Hook & Context', minutes: 5, focus: 'Connect topic to real life' },
      { phase: 'Guided Explanation', minutes: 8, focus: 'Bengali clarity + board formula' },
      { phase: 'Active 4-Skill Practice', minutes: 12, focus: 'Pair/group speaking & listening' },
      { phase: 'Quiz & Feedback', minutes: 5, focus: 'Check understanding & assign homework' },
    ],
    studentEvaluation: [
      `Record whether learners can use ${focusList[0]} unprompted by the end of class.`,
      'Flag tricky subtopics inside the Teacher Rubric tab for tomorrow’s warm-up review.',
    ],
  };
}

export function getFullLesson(meta: LessonMeta): FullLessonBundle {
  const curated = FLAGSHIP_LESSONS[meta.id];
  if (curated) {
    return { meta, student: curated.student, teacher: curated.teacher };
  }
  return {
    meta,
    student: buildGeneratedStudentContent(meta),
    teacher: buildGeneratedTeacherContent(meta),
  };
}
