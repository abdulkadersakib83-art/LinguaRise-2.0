import { VocabItem } from '../types';

export const VOCABULARY_ITEMS: VocabItem[] = [
  { id: 'v-1', word: 'Grateful', pos: 'adjective', ipa: '/ˈɡreɪt.fəl/', bn: 'কৃতজ্ঞ', category: 'Everyday', level: 'Level 1', exampleEn: 'I am grateful for your patient guidance.', exampleBn: 'আপনার ধৈর্যশীল নির্দেশনার জন্য আমি কৃতজ্ঞ।', synonym: 'thankful', antonym: 'ungrateful' },
  { id: 'v-2', word: 'Routine', pos: 'noun', ipa: '/ruːˈtiːn/', bn: 'দৈনন্দিন অভ্যাস', category: 'Everyday', level: 'Level 1', exampleEn: 'A morning study routine keeps progress steady.', exampleBn: 'সকালের পড়াশোনার রুটিন অগ্রগতি স্থির রাখে।', synonym: 'schedule' },
  { id: 'v-3', word: 'Sibling', pos: 'noun', ipa: '/ˈsɪb.lɪŋ/', bn: 'ভাই বা বোন', category: 'Family', level: 'Level 1', exampleEn: 'I have two siblings who also study English.', exampleBn: 'আমার দুজন ভাইবোন আছে যারা ইংরেজি শেখে।', synonym: 'brother/sister' },
  { id: 'v-4', word: 'Nutritious', pos: 'adjective', ipa: '/njuːˈtrɪʃ.əs/', bn: 'পুষ্টিকর', category: 'Food', level: 'Level 2', exampleEn: 'A nutritious breakfast helps you focus in class.', exampleBn: 'পুষ্টিকর নাস্তা ক্লাসে মনোযোগ ধরে রাখতে সাহায্য করে।', synonym: 'healthy', antonym: 'unhealthy' },
  { id: 'v-5', word: 'Itinerary', pos: 'noun', ipa: '/aɪˈtɪn.ər.ər.i/', bn: 'ভ্রমণসূচি', category: 'Travel', level: 'Level 4', exampleEn: 'Please send the updated travel itinerary before Monday.', exampleBn: 'সোমবারের আগে হালনাগাদ ভ্রমণসূচি পাঠিয়ে দিন।', synonym: 'travel plan' },
  { id: 'v-6', word: 'Sustainable', pos: 'adjective', ipa: '/səˈsteɪ.nə.bəl/', bn: 'টেকসই', category: 'Nature', level: 'Level 4', exampleEn: 'Consistent daily effort is the most sustainable habit.', exampleBn: 'প্রতিদিনের ধারাবাহিক প্রচেষ্টা সবচেয়ে টেকসই অভ্যাস।', synonym: 'renewable', antonym: 'unsustainable' },
  { id: 'v-7', word: 'Bandwidth', pos: 'noun', ipa: '/ˈbænd.wɪdθ/', bn: 'তথ্য পরিবহন ক্ষমতা / সময়-সামর্থ্য', category: 'Technology', level: 'Level 5', exampleEn: 'Do you have the bandwidth to review this draft today?', exampleBn: 'আজ কি আপনার এই খসড়াটি দেখার মতো সময় আছে?', synonym: 'capacity' },
  { id: 'v-8', word: 'Negotiate', pos: 'verb', ipa: '/nɪˈɡəʊ.ʃi.eɪt/', bn: 'সমঝোতা বা দর-কষাকষি করা', category: 'Business', level: 'Level 5', exampleEn: 'They will negotiate the final contract terms tomorrow.', exampleBn: 'তারা আগামীকাল চূড়ান্ত চুক্তির শর্তাবলি নিয়ে আলোচনা করবেন।', synonym: 'bargain' },
  { id: 'v-9', word: 'Articulate', pos: 'adjective', ipa: '/ɑːˈtɪk.jʊ.lət/', bn: 'স্পষ্ট ও সাবলীলভাষী', category: 'Academic', level: 'Level 5', exampleEn: 'An articulate speaker organizes ideas with clarity.', exampleBn: 'একজন স্পষ্টভাষী বক্তা তার ধারণাগুলো পরিষ্কারভাবে সাজান।', synonym: 'eloquent', antonym: 'inarticulate' },
  { id: 'v-10', word: 'Coherent', pos: 'adjective', ipa: '/kəʊˈhɪə.rənt/', bn: 'সুসংগত ও যুক্তিপূর্ণ', category: 'Academic', level: 'Level 5', exampleEn: 'Her essay presented a coherent argument from start to finish.', exampleBn: 'তার প্রবন্ধে শুরু থেকে শেষ পর্যন্ত সুসংগত যুক্তি ছিল।', synonym: 'logical', antonym: 'incoherent' },
  { id: 'v-11', word: 'Break down', pos: 'phrasal verb', ipa: '/breɪk daʊn/', bn: 'সহজভাবে ভেঙে বোঝানো', category: 'Phrasal Verbs', level: 'Level 3', exampleEn: 'Good teachers break down complex grammar into simple steps.', exampleBn: 'ভালো শিক্ষকরা জটিল ব্যাকরণকে সহজ ধাপে ভেঙে বোঝান।', synonym: 'simplify' },
  { id: 'v-12', word: 'Figure out', pos: 'phrasal verb', ipa: '/ˈfɪɡ.ər aʊt/', bn: 'বুঝে ফেলা / সমাধান করা', category: 'Phrasal Verbs', level: 'Level 3', exampleEn: 'It took ten minutes to figure out the difference between who and whom.', exampleBn: 'who এবং whom-এর পার্থক্য বুঝতে দশ মিনিট সময় লেগেছিল।', synonym: 'solve' },
  { id: 'v-13', word: 'Bring up', pos: 'phrasal verb', ipa: '/brɪŋ ʌp/', bn: 'বিষয়টি উত্থাপন করা', category: 'Phrasal Verbs', level: 'Level 4', exampleEn: 'Please bring up that question during the Q&A session.', exampleBn: 'অনুগ্রহ করে প্রশ্নোত্তর পর্বে ওই প্রশ্নটি উত্থাপন করুন।', synonym: 'raise' },
  { id: 'v-14', word: 'Once in a blue moon', pos: 'idiom', ipa: '/wʌns ɪn ə bluː muːn/', bn: 'কদাচিৎ / খুব কমই', category: 'Idioms', level: 'Level 3', exampleEn: 'He visits his hometown once in a blue moon.', exampleBn: 'সে খুব কমই তার গ্রামের বাড়িতে যায়।', synonym: 'rarely' },
  { id: 'v-15', word: 'Hit the nail on the head', pos: 'idiom', ipa: '/hɪt ðə neɪl ɒn ðə hed/', bn: 'একেবারে সঠিক কথা বলা', category: 'Idioms', level: 'Level 4', exampleEn: 'Your diagnosis of the tense error hit the nail on the head.', exampleBn: 'Tense ভুলটি নিয়ে তোমার বিশ্লেষণ একেবারে সঠিক হয়েছে।' },
  { id: 'v-16', word: 'Take responsibility', pos: 'collocation', ipa: '/teɪk rɪˌspɒn.sɪˈbɪl.ə.ti/', bn: 'দায়িত্ব নেওয়া', category: 'Collocations', level: 'Level 4', exampleEn: 'Confident learners take responsibility for their daily practice.', exampleBn: 'আত্মবিশ্বাসী শিক্ষার্থীরা তাদের দৈনন্দিন অনুশীলনের দায়িত্ব নেয়।' },
  { id: 'v-17', word: 'Make progress', pos: 'collocation', ipa: '/meɪk ˈprəʊ.ɡres/', bn: 'অগ্রগতি করা', category: 'Collocations', level: 'Level 2', exampleEn: 'You make progress every time you speak aloud.', exampleBn: 'প্রতিবার জোরে কথা বলার সাথে সাথে আপনার অগ্রগতি হয়।' },
  { id: 'v-18', word: 'Their / There / They’re', pos: 'homophone', ipa: '/ðeə(r)/', bn: 'তাদের / সেখানে / তারা হয়', category: 'Homophones', level: 'Level 3', exampleEn: 'They’re placing their notebooks over there.', exampleBn: 'তারা তাদের খাতাগুলো ওখানে রাখছে।' },
  { id: 'v-19', word: 'Pedagogy', pos: 'noun', ipa: '/ˈped.ə.ɡɒdʒ.i/', bn: 'শিক্ষণবিজ্ঞান / পাঠদান পদ্ধতি', category: 'Academic', level: 'Level 7', exampleEn: 'Effective pedagogy adapts explanations to the learner’s pace.', exampleBn: 'কার্যকর শিক্ষণপদ্ধতি শিক্ষার্থীর গতির সাথে ব্যাখ্যা মানিয়ে নেয়।', synonym: 'teaching method' },
  { id: 'v-20', word: 'Scaffolding', pos: 'noun', ipa: '/ˈskæf.əl.dɪŋ/', bn: 'ধাপে ধাপে সহায়তা প্রদান', category: 'Academic', level: 'Level 7', exampleEn: 'Teachers use scaffolding so students gain independence gradually.', exampleBn: 'শিক্ষকরা ধাপে ধাপে সহায়তা দেন যাতে শিক্ষার্থীরা ধীরে ধীরে স্বনির্ভর হয়।' },
  { id: 'v-21', word: 'Stakeholder', pos: 'noun', ipa: '/ˈsteɪkˌhəʊl.dər/', bn: 'সংশ্লিষ্ট অংশীজন', category: 'Business', level: 'Level 5', exampleEn: 'Every stakeholder received the quarterly summary.', exampleBn: 'প্রতিটি সংশ্লিষ্ট অংশীজন ত্রৈমাসিক সারসংক্ষেপ পেয়েছেন।' },
  { id: 'v-22', word: 'Resilient', pos: 'adjective', ipa: '/rɪˈzɪl.jənt/', bn: 'প্রতিকূলতায় টিকে থাকার ক্ষমতা সম্পন্ন', category: 'Academic', level: 'Level 5', exampleEn: 'Resilient learners treat mistakes as data, not failure.', exampleBn: 'দৃঢ়চেতা শিক্ষার্থীরা ভুলকে ব্যর্থতা নয়, শেখার তথ্য হিসেবে দেখে।', synonym: 'adaptable' },
  { id: 'v-23', word: 'Punctual', pos: 'adjective', ipa: '/ˈpʌŋk.tʃu.əl/', bn: 'সময়নিষ্ঠ', category: 'Everyday', level: 'Level 2', exampleEn: 'Being punctual shows respect in any workplace.', exampleBn: 'সময়নিষ্ঠ হওয়া যেকোনো কর্মক্ষেত্রে সম্মানের প্রকাশ।', synonym: 'prompt', antonym: 'late' },
  { id: 'v-24', word: 'Elaborate', pos: 'verb', ipa: '/ɪˈlæb.ə.reɪt/', bn: 'বিস্তারিত ব্যাখ্যা করা', category: 'Business', level: 'Level 5', exampleEn: 'Could you elaborate on your proposal during the meeting?', exampleBn: 'মিটিংয়ে আপনি কি আপনার প্রস্তাবটি বিস্তারিত ব্যাখ্যা করতে পারবেন?', synonym: 'expand' },
];

export interface ListeningTrack {
  id: string;
  title: string;
  titleBn: string;
  level: string;
  durationLabel: string;
  category: string;
  script: string;
  translationBn: string;
  keyVocab: string[];
  question: {
    prompt: string;
    options: string[];
    correctAnswer: string;
    explanationBn: string;
  };
}

export const LISTENING_TRACKS: ListeningTrack[] = [
  {
    id: 'lt-1',
    title: 'First Meeting at the Campus Café',
    titleBn: 'ক্যাম্পাস ক্যাফেতে প্রথম পরিচয়',
    level: 'Level 0–1',
    durationLabel: '0:25',
    category: 'Daily Dialogue',
    script: 'Hello! My name is Tariq. I am from Chattogram, and I am studying software engineering here. What about you? Nice to meet you! I usually come to this café before my morning class to review my vocabulary notes.',
    translationBn: 'হ্যালো! আমার নাম তারিক। আমি চট্টগ্রাম থেকে এসেছি এবং এখানে সফটওয়্যার ইঞ্জিনিয়ারিং পড়ছি। তোমার পরিচয় কী? দেখা হয়ে ভালো লাগল! আমি সাধারণত সকালের ক্লাসের আগে শব্দভান্ডার রিভিশন দিতে এই ক্যাফেতে আসি।',
    keyVocab: ['usually', 'review', 'vocabulary', 'nice to meet you'],
    question: {
      prompt: 'Why does Tariq usually visit the café before class?',
      options: ['To meet his brother', 'To review his vocabulary notes', 'To buy lunch', 'To watch sports'],
      correctAnswer: 'To review his vocabulary notes',
      explanationBn: 'সংলাপে তারিক স্পষ্টভাবে বলেছেন: "to review my vocabulary notes"।',
    },
  },
  {
    id: 'lt-2',
    title: 'Airport Gate Announcement',
    titleBn: 'বিমানবন্দরের গেট ঘোষণা',
    level: 'Level 2–3',
    durationLabel: '0:30',
    category: 'Announcement',
    script: 'May I have your attention please. Flight LR two-zero-four to Kuala Lumpur has been moved from Gate 12 to Gate 18. Boarding will begin in twenty minutes. Please have your passport and boarding pass ready.',
    translationBn: 'দয়া করে মনোযোগ দিন। কুয়ালালামপুরগামী ফ্লাইট LR ২০৪-এর গেট ১২ থেকে পরিবর্তন করে গেট ১৮-এ নেওয়া হয়েছে। বিশ মিনিটের মধ্যে বোর্ডিং শুরু হবে। আপনার পাসপোর্ট ও বোর্ডিং পাস প্রস্তুত রাখুন।',
    keyVocab: ['attention', 'boarding', 'passport', 'moved from'],
    question: {
      prompt: 'Which gate should passengers go to now?',
      options: ['Gate 12', 'Gate 18', 'Gate 20', 'Gate 4'],
      correctAnswer: 'Gate 18',
      explanationBn: 'ঘোষণায় বলা হয়েছে ফ্লাইটটি Gate 12 থেকে Gate 18-এ সরানো হয়েছে।',
    },
  },
  {
    id: 'lt-3',
    title: 'Workplace Update & Polite Follow-up',
    titleBn: 'কর্মক্ষেত্রে আপডেট ও ভদ্র ফলো-আপ',
    level: 'Level 4–5',
    durationLabel: '0:35',
    category: 'Business Call',
    script: 'Thanks for joining the call today. As far as I know, the design team has completed the client deck, and they are waiting for your final approval. I would appreciate it if you could share any feedback by Thursday afternoon so we stay on schedule.',
    translationBn: 'আজকের কলে যোগ দেওয়ার জন্য ধন্যবাদ। আমার জানা মতে ডিজাইন টিম ক্লায়েন্ট প্রেজেন্টেশনটি শেষ করেছে এবং আপনার চূড়ান্ত অনুমোদনের অপেক্ষায় আছে। বৃহস্পতিবার বিকেলের মধ্যে মতামত জানালে কৃতজ্ঞ থাকব, যাতে আমরা সময়মতো এগোতে পারি।',
    keyVocab: ['as far as I know', 'final approval', 'appreciate', 'on schedule'],
    question: {
      prompt: 'When does the speaker request feedback?',
      options: ['Monday morning', 'Thursday afternoon', 'Friday evening', 'Next week'],
      correctAnswer: 'Thursday afternoon',
      explanationBn: 'বক্তা বলেছেন: "share any feedback by Thursday afternoon"।',
    },
  },
  {
    id: 'lt-4',
    title: 'Academic Lecture: Why Thinking Beats Translating',
    titleBn: 'একাডেমিক লেকচার: অনুবাদের চেয়ে চিন্তা কেন দ্রুত',
    level: 'Level 6–7',
    durationLabel: '0:45',
    category: 'Academic Lecture',
    script: 'When learners constantly translate every clause from their first language into English, working memory becomes overloaded. Notice what changes when you anchor meaning directly to imagery, rhythm, and sentence patterns: response latency drops sharply, and intonation sounds far more natural. Teachers can accelerate this shift through short, timed speaking drills rather than long silent worksheets.',
    translationBn: 'শিক্ষার্থীরা যখন প্রতিটি বাক্য মাতৃভাষা থেকে ইংরেজিতে অনুবাদ করে, তখন মস্তিষ্কের কাজের গতি ধীর হয়ে যায়। কিন্তু সরাসরি ছবি, ছন্দ ও বাক্য কাঠামোর সাথে অর্থ যুক্ত করলে উত্তর দেওয়ার গতি দ্রুত হয় এবং স্বরভঙ্গি অনেক স্বাভাবিক শোনায়।',
    keyVocab: ['working memory', 'overloaded', 'latency', 'accelerate'],
    question: {
      prompt: 'What helps teachers accelerate direct thinking in English?',
      options: ['Long silent worksheets', 'Short, timed speaking drills', 'Memorizing dictionaries', 'Skipping pronunciation'],
      correctAnswer: 'Short, timed speaking drills',
      explanationBn: 'লেকচারে বলা হয়েছে: "through short, timed speaking drills rather than long silent worksheets"।',
    },
  },
];

export const IPA_CHART = [
  { group: 'Short Vowels', items: [{ symbol: '/ɪ/', word: 'sit', bn: 'সিট' }, { symbol: '/e/', word: 'bed', bn: 'বেড' }, { symbol: '/æ/', word: 'cat', bn: 'ক্যাট' }, { symbol: '/ʊ/', word: 'book', bn: 'বুক' }, { symbol: '/ə/', word: 'about', bn: 'অ্যাবাউট' }, { symbol: '/ʌ/', word: 'cup', bn: 'কাপ' }] },
  { group: 'Long Vowels', items: [{ symbol: '/iː/', word: 'see', bn: 'সি' }, { symbol: '/ɑː/', word: 'car', bn: 'কার' }, { symbol: '/ɔː/', word: 'door', bn: 'ডোর' }, { symbol: '/uː/', word: 'blue', bn: 'ব্লু' }, { symbol: '/ɜː/', word: 'bird', bn: 'বার্ড' }] },
  { group: 'Diphthongs', items: [{ symbol: '/eɪ/', word: 'day', bn: 'ডে' }, { symbol: '/aɪ/', word: 'time', bn: 'টাইম' }, { symbol: '/ɔɪ/', word: 'boy', bn: 'বয়' }, { symbol: '/əʊ/', word: 'go', bn: 'গো' }, { symbol: '/aʊ/', word: 'now', bn: 'নাউ' }] },
  { group: 'Key Consonants', items: [{ symbol: '/θ/', word: 'think', bn: 'থিংক (অঘোষ)' }, { symbol: '/ð/', word: 'this', bn: 'দিস (ঘোষ)' }, { symbol: '/ʃ/', word: 'she', bn: 'শি' }, { symbol: '/ʒ/', word: 'vision', bn: 'ভিশন' }, { symbol: '/tʃ/', word: 'chair', bn: 'চেয়ার' }, { symbol: '/dʒ/', word: 'job', bn: 'জব' }] },
];
