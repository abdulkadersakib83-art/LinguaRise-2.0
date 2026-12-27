import { LevelMeta } from '../types';
import { buildModules } from './curriculumBuilder';

export const LEVELS_0_TO_3: LevelMeta[] = [
  {
    id: 0,
    code: 'Level 0',
    title: 'Pre-Foundation',
    titleBn: 'প্রি-ফাউন্ডেশন (একেবারে শূন্য থেকে)',
    cefr: 'Pre-A1',
    goalEn: 'Guide absolute beginners from the English alphabet and phonics to forming their first accurate 2–5 word sentences.',
    goalBn: 'একেবারে নতুন শিক্ষার্থীকে Alphabet ও ধ্বনি থেকে প্রথম ইংরেজি বাক্য তৈরি পর্যন্ত নিয়ে যাওয়া।',
    modules: buildModules([
      {
        id: 'm-0-1',
        code: '0.1',
        levelId: 0,
        title: 'Alphabet & Sound System',
        titleBn: 'বর্ণমালা ও ধ্বনি পদ্ধতি',
        objective: 'Master all 26 letters, vowel/consonant sounds, phonics blending, and beginner spelling.',
        objectiveBn: '২৬টি বর্ণ, স্বরবর্ণ ও ব্যঞ্জনবর্ণের ধ্বনি, ফনিক্স এবং প্রাথমিক বানান আয়ত্ত করা।',
        learningOutcomes: [
          'Read and write capital and small letters fluently',
          'Distinguish short vowels, long vowels, voiced and voiceless consonants',
          'Blend phonics sounds to read and spell simple CVC words',
        ],
        units: [
          {
            title: 'Letters & Case Recognition',
            titleBn: 'বর্ণ ও বড়/ছোট হাতের অক্ষর',
            lessons: [
              { title: 'English Alphabet A–Z & Letter Names', titleBn: 'ইংরেজি বর্ণমালা A–Z ও বর্ণের নাম', focusSkill: 'Reading', subtopics: ['English Alphabet A–Z', 'Capital & Small Letters', 'Letter Names & Sounds'], isFlagship: true },
              { title: 'Capital vs Small Letters in Writing', titleBn: 'বড় ও ছোট হাতের অক্ষরের লেখার নিয়ম', focusSkill: 'Writing', subtopics: ['Capital & Small Letters', 'Word Writing', 'Sentence-Start Capitalization'] },
            ],
          },
          {
            title: 'Vowels, Consonants & Phonics',
            titleBn: 'স্বরবর্ণ, ব্যঞ্জনবর্ণ ও ফনিক্স',
            lessons: [
              { title: 'Vowels & Consonants: Short & Long Vowels', titleBn: 'স্বরবর্ণ ও ব্যঞ্জনবর্ণ: হ্রস্ব ও দীর্ঘ ধ্বনি', focusSkill: 'Pronunciation', subtopics: ['Vowels & Consonants', 'Short & Long Vowels', 'A-E-I-O-U Sound Patterns'], formula: 'CVC = Short Vowel | CVCe = Long Vowel' },
              { title: 'Consonant Sounds, Voiced & Voiceless', titleBn: 'ব্যঞ্জনধ্বনি: ঘোষ ও অঘোষ ধ্বনি', focusSkill: 'Pronunciation', subtopics: ['Consonant Sounds', 'Voiced & Voiceless Sounds', 'Throat-Vibration Test'] },
              { title: 'Phonics Blending for First Words', titleBn: 'ফনিক্স দিয়ে প্রথম শব্দ পড়া', focusSkill: 'Reading', subtopics: ['Phonics', 'Simple Word Reading', 'CVC Blending'] },
            ],
          },
          {
            title: 'Basic Spelling & Word Writing',
            titleBn: 'প্রাথমিক বানান ও শব্দ লেখা',
            lessons: [
              { title: 'Basic Spelling Patterns & Dictation', titleBn: 'প্রাথমিক বানানের নিয়ম ও শ্রুতলিপি', focusSkill: 'Writing', subtopics: ['Basic Spelling', 'Word Writing', 'Sound-to-Letter Mapping'] },
              { title: 'Module 0.1 Listening Sound Check', titleBn: 'মডিউল ০.১ ধ্বনি শ্রবণ যাচাই', focusSkill: 'Listening', subtopics: ['Letter Sound Recognition', 'Minimal Pairs Drill', 'Module Assessment'] },
            ],
          },
        ],
      },
      {
        id: 'm-0-2',
        code: '0.2',
        levelId: 0,
        title: 'Basic Vocabulary',
        titleBn: 'প্রাথমিক শব্দভান্ডার',
        objective: 'Build an essential everyday English vocabulary bank through visual themes.',
        objectiveBn: 'দৈনন্দিন জীবনের প্রয়োজনীয় শব্দসমূহ ছবিসহ ও বাস্তব প্রসঙ্গে শেখা।',
        learningOutcomes: ['Name numbers, colors, days, months, and weather accurately', 'Identify family members, body parts, food, clothes, and home objects'],
        units: [
          {
            title: 'Numbers, Colors & Time Words',
            titleBn: 'সংখ্যা, রং ও সময়ের শব্দ',
            lessons: [
              { title: 'Numbers & Colors in Everyday Life', titleBn: 'সংখ্যা ও রঙের দৈনন্দিন ব্যবহার', focusSkill: 'Vocabulary', subtopics: ['Numbers', 'Colors', 'Counting Practice'] },
              { title: 'Days, Months & Weather Vocabulary', titleBn: 'বার, মাস ও আবহাওয়ার শব্দ', focusSkill: 'Vocabulary', subtopics: ['Days & Months', 'Weather', 'Talking About Today'] },
            ],
          },
          {
            title: 'People, Body & Home',
            titleBn: 'পরিবার, শরীর ও বাড়ি',
            lessons: [
              { title: 'Family Members & Body Parts', titleBn: 'পরিবারের সদস্য ও শরীরের অঙ্গপ্রত্যঙ্গ', focusSkill: 'Vocabulary', subtopics: ['Family', 'Body Parts', 'Picture-Based Vocabulary'] },
              { title: 'Food, Clothes & House Items', titleBn: 'খাবার, পোশাক ও ঘরের জিনিসপত্র', focusSkill: 'Vocabulary', subtopics: ['Food', 'Clothes', 'House'] },
            ],
          },
          {
            title: 'Nature, Animals & Everyday Objects',
            titleBn: 'প্রকৃতি, প্রাণী ও দৈনন্দিন শব্দ',
            lessons: [
              { title: 'Animals & Nature Vocabulary', titleBn: 'প্রাণী ও প্রকৃতির শব্দভান্ডার', focusSkill: 'Vocabulary', subtopics: ['Animals', 'Nature', 'Picture-Based Vocabulary'] },
              { title: 'Everyday Vocabulary Consolidation', titleBn: 'দৈনন্দিন শব্দভান্ডার অনুশীলন', focusSkill: 'Vocabulary', subtopics: ['Everyday Vocabulary', 'Memory Games', 'Flashcard Review'] },
            ],
          },
        ],
      },
      {
        id: 'm-0-3',
        code: '0.3',
        levelId: 0,
        title: 'First Words & Communication',
        titleBn: 'প্রথম শব্দ ও যোগাযোগ',
        objective: 'Communicate politely with basic greetings, answers, and short self-introductions.',
        objectiveBn: 'সম্ভাষণ, ভদ্রতাসূচক শব্দ, হ্যাঁ/না উত্তর এবং সহজ আত্মপরিচয় দিতে শেখা।',
        learningOutcomes: ['Greet others politely in morning, afternoon, and evening contexts', 'Introduce name, origin, and answer simple yes/no questions'],
        units: [
          {
            title: 'Greetings & Polite Expressions',
            titleBn: 'সম্ভাষণ ও ভদ্রতাসূচক বাক্য',
            lessons: [
              { title: 'Greetings & Polite Words', titleBn: 'সম্ভাষণ ও ভদ্রতাসূচক শব্দ', focusSkill: 'Speaking', subtopics: ['Greetings', 'Polite Words', 'Thank You / Excuse Me / Please'] },
              { title: 'Yes/No Responses & Basic Questions', titleBn: 'হ্যাঁ/না উত্তর ও সাধারণ প্রশ্ন', focusSkill: 'Speaking', subtopics: ['Yes/No Responses', 'Basic Questions', 'Short Polite Replies'] },
            ],
          },
          {
            title: 'Self Introduction & Repeat Practice',
            titleBn: 'আত্মপরিচয় ও পুনরাবৃত্তি অনুশীলন',
            lessons: [
              { title: 'First Self Introduction', titleBn: 'প্রথম আত্মপরিচয়', focusSkill: 'Speaking', subtopics: ['Self Introduction', 'My Name Is...', 'I Am From...'], formula: 'Hello, I am + [Name]. I am from + [Place].', isFlagship: true },
              { title: 'Short Listening & Repeat-Speak Drills', titleBn: 'সংক্ষিপ্ত শ্রবণ ও শুনে বলার অনুশীলন', focusSkill: 'Listening', subtopics: ['Short Listening', 'Repeat & Speak', 'Simple Pronunciation'] },
            ],
          },
        ],
      },
      {
        id: 'm-0-4',
        code: '0.4',
        levelId: 0,
        title: 'First Sentences',
        titleBn: 'প্রথম বাক্য গঠন',
        objective: 'Construct accurate 2–5 word English sentences using basic word order and core verbs.',
        objectiveBn: 'সঠিক শব্দক্রম ও মূল ক্রিয়া ব্যবহার করে ২–৫ শব্দের সহজ ইংরেজি বাক্য গঠন করা।',
        learningOutcomes: ['Use This Is / That Is, I Am / You Are / He Is, and I Have / I Like', 'Write and read simple 2–5 word present-time sentences'],
        units: [
          {
            title: 'Pointing & Be-Verb Sentences',
            titleBn: 'নির্দেশক ও Be-Verb বাক্য',
            lessons: [
              { title: 'This Is / That Is Sentences', titleBn: 'This Is / That Is দিয়ে বাক্য তৈরি', focusSkill: 'Grammar', subtopics: ['This Is / That Is', 'Near vs Far Objects', 'Question Formation'], formula: 'This/That + is + a/an + Noun' },
              { title: 'I Am / You Are / He Is', titleBn: 'I Am / You Are / He Is ব্যবহার', focusSkill: 'Grammar', subtopics: ['I Am / You Are / He Is', 'Basic Subject & Verb', 'Pronoun Matching'], formula: 'Subject + am/is/are + Complement' },
            ],
          },
          {
            title: 'Possession, Likes & Word Order',
            titleBn: 'মালিকানা, পছন্দ ও শব্দক্রম',
            lessons: [
              { title: 'I Have / I Like & Simple Present Intro', titleBn: 'I Have / I Like ও সাধারণ বর্তমান পরিচয়', focusSkill: 'Grammar', subtopics: ['I Have / I Like', 'Simple Present Introduction', 'Positive & Negative Basics'], formula: 'I + have/like + Noun' },
              { title: 'Basic Word Order & 2–5 Word Sentences', titleBn: 'মৌলিক শব্দক্রম ও ২–৫ শব্দের বাক্য', focusSkill: 'Writing', subtopics: ['Basic Word Order', '2–5 Word Sentences', 'Basic Reading & Writing'], formula: 'Subject + Verb + Object' },
            ],
          },
          {
            title: 'Pre-Foundation Integration',
            titleBn: 'প্রি-ফাউন্ডেশন সমন্বয় ও মূল্যায়ন',
            lessons: [
              { title: 'Level 0 Reading & Writing Practice', titleBn: 'লেভেল ০ পড়া ও লেখার অনুশীলন', focusSkill: 'Reading', subtopics: ['Short Story Reading', 'Copying & Forming Sentences', 'Level 0 Revision'] },
              { title: 'Level 0 Final Assessment', titleBn: 'লেভেল ০ চূড়ান্ত মূল্যায়ন', focusSkill: 'Assessment', subtopics: ['Alphabet & Sound Check', 'Vocabulary Quiz', 'First Sentence Test'] },
            ],
          },
        ],
      },
    ]),
  },
  {
    id: 1,
    code: 'Level 1',
    title: 'Foundation',
    titleBn: 'ফাউন্ডেশন (ভিত্তি নির্মাণ)',
    cefr: 'A1',
    goalEn: 'Establish a rock-solid foundation in core English grammar, articles, basic tenses, speaking grammar, and beginner pronunciation.',
    goalBn: 'সম্পূর্ণ Basic Grammar, Basic Sentence Formation এবং প্রাথমিক Speaking-এর মজবুত ভিত্তি তৈরি করা।',
    modules: buildModules([
      {
        id: 'm-1-1',
        code: '1.1',
        levelId: 1,
        title: 'Grammar Fundamentals',
        titleBn: 'ব্যাকরণের মূল ভিত্তি',
        objective: 'Understand how words combine into phrases, clauses, and structured English sentences.',
        objectiveBn: 'শব্দ থেকে কীভাবে Phrase, Clause ও পূর্ণাঙ্গ ইংরেজি বাক্য তৈরি হয় তা বোঝা।',
        learningOutcomes: ['Identify Subject, Predicate, Object, Complement, and Modifier', 'Transform basic sentences across core patterns'],
        units: [
          {
            title: 'Word to Sentence Architecture',
            titleBn: 'শব্দ থেকে বাক্য গঠন',
            lessons: [
              { title: 'Word, Phrase, Clause & Sentence', titleBn: 'Word, Phrase, Clause ও Sentence পরিচিতি', focusSkill: 'Grammar', subtopics: ['Word', 'Phrase', 'Clause', 'Sentence'], isFlagship: true },
              { title: 'Subject, Predicate, Object & Complement', titleBn: 'Subject, Predicate, Object ও Complement', focusSkill: 'Grammar', subtopics: ['Subject', 'Predicate', 'Object', 'Complement', 'Modifier'], formula: 'Subject + Predicate (Verb + Object/Complement)' },
            ],
          },
          {
            title: 'Patterns, Types & Transformation',
            titleBn: 'বাক্যের ধরন ও রূপান্তর',
            lessons: [
              { title: 'Word Order & 5 Core Sentence Patterns', titleBn: 'শব্দক্রম ও ৫টি মূল বাক্য কাঠামো', focusSkill: 'Grammar', subtopics: ['Word Order', 'Sentence Patterns', 'Sentence Formation'], formula: 'SV | SVO | SVC | SVOO | SVOC' },
              { title: 'Sentence Types & Basic Transformation', titleBn: 'বাক্যের প্রকারভেদ ও সহজ রূপান্তর', focusSkill: 'Grammar', subtopics: ['Sentence Types', 'Assertive, Interrogative, Imperative, Exclamatory', 'Basic Sentence Transformation'] },
            ],
          },
        ],
      },
      {
        id: 'm-1-2',
        code: '1.2',
        levelId: 1,
        title: 'Noun & Pronoun',
        titleBn: 'বিশেষ্য ও সর্বনাম',
        objective: 'Master all classifications, plurals, cases, and uses of nouns and pronouns.',
        objectiveBn: 'সকল প্রকার Noun ও Pronoun, একবচন-বহুবচন, লিঙ্গ ও কারকের ব্যবহার আয়ত্ত করা।',
        learningOutcomes: ['Classify all 5 noun types and countable/uncountable nouns', 'Select accurate personal, possessive, reflexive, demonstrative, and relative pronouns'],
        units: [
          {
            title: 'Noun Classifications & Countability',
            titleBn: 'Noun-এর প্রকারভেদ ও গণনযোগ্যতা',
            lessons: [
              { title: '5 Types of Nouns', titleBn: 'Noun-এর ৫টি প্রকারভেদ', focusSkill: 'Grammar', subtopics: ['Proper', 'Common', 'Collective', 'Material', 'Abstract'], isFlagship: true },
              { title: 'Countable & Uncountable Nouns', titleBn: 'গণনযোগ্য ও অগণনযোগ্য বিশেষ্য', focusSkill: 'Grammar', subtopics: ['Countable & Uncountable', 'Singular & Plural', 'Regular & Irregular Plural'] },
              { title: 'Gender, Case & Possessive Nouns', titleBn: 'লিঙ্গ, কারক ও Possessive Noun', focusSkill: 'Grammar', subtopics: ['Gender', 'Case', 'Possessive Nouns', "Apostrophe 's vs s'"] },
            ],
          },
          {
            title: 'Complete Pronoun System',
            titleBn: 'সম্পূর্ণ Pronoun পদ্ধতি',
            lessons: [
              { title: 'Personal, Subject, Object & Possessive Pronouns', titleBn: 'ব্যক্তিবাচক ও অধিকারসূচক সর্বনাম', focusSkill: 'Grammar', subtopics: ['Personal', 'Subject & Object', 'Possessive'], formula: 'I → me → my/mine' },
              { title: 'Reflexive, Emphatic & Demonstrative Pronouns', titleBn: 'আত্মবাচক, জোরালো ও নির্দেশক সর্বনাম', focusSkill: 'Grammar', subtopics: ['Reflexive', 'Emphatic', 'Demonstrative'] },
              { title: 'Relative, Interrogative, Indefinite & Reciprocal', titleBn: 'সম্বন্ধবাচক, প্রশ্নবোধক ও অনির্দিষ্ট সর্বনাম', focusSkill: 'Grammar', subtopics: ['Relative', 'Interrogative', 'Indefinite', 'Reciprocal'] },
            ],
          },
        ],
      },
      {
        id: 'm-1-3',
        code: '1.3',
        levelId: 1,
        title: 'Article & Determiners',
        titleBn: 'আর্টিকেল ও নির্ধারক শব্দ',
        objective: 'Apply a, an, the, zero article, and essential quantifiers accurately with exceptions.',
        objectiveBn: 'a, an, the, Zero Article এবং প্রয়োজনীয় Determiners ও Quantifiers-এর সঠিক ব্যবহার।',
        learningOutcomes: ['Choose a/an by sound, not letter spelling', 'Apply quantifiers (some/any, much/many, few/little) accurately'],
        units: [
          {
            title: 'Articles: A, An, The & Zero Article',
            titleBn: 'A, An, The ও Zero Article',
            lessons: [
              { title: 'Sound-Based A / An & Exceptions', titleBn: 'উচ্চারণভিত্তিক A / An ও ব্যতিক্রম', focusSkill: 'Grammar', subtopics: ['A, An, The', 'Definite & Indefinite Articles', 'Sound-Based A/An', 'Article Exceptions'], isFlagship: true },
              { title: 'Uses of The & Zero Article', titleBn: 'The-এর ব্যবহার ও Zero Article', focusSkill: 'Grammar', subtopics: ['Definite Article The', 'Zero Article', 'Proper Noun Article Rules'] },
            ],
          },
          {
            title: 'Core Determiners & Quantifiers',
            titleBn: 'Determiners ও পরিমাণবাচক শব্দ',
            lessons: [
              { title: 'Demonstratives, Possessives, Some & Any', titleBn: 'নির্দেশক, অধিকারসূচক ও Some/Any', focusSkill: 'Grammar', subtopics: ['Demonstratives', 'Possessives', 'Some & Any'] },
              { title: 'Much, Many, Few, A Few, Little & A Little', titleBn: 'Much/Many এবং Few/Little-এর পার্থক্য', focusSkill: 'Grammar', subtopics: ['Much & Many', 'Few & A Few', 'Little & A Little'] },
              { title: 'Each, Every, Either, Neither, Both, All, Enough & Several', titleBn: 'Each, Every, Both, All ও অন্যান্য Determiners', focusSkill: 'Grammar', subtopics: ['Each & Every', 'Either & Neither', 'Both & All', 'Enough & Several'] },
            ],
          },
        ],
      },
      {
        id: 'm-1-4',
        code: '1.4',
        levelId: 1,
        title: 'Basic Tense',
        titleBn: 'প্রাথমিক কাল (Basic Tense)',
        objective: 'Build accuracy across the 5 essential everyday tenses in affirmative, negative, and question forms.',
        objectiveBn: 'দৈনন্দিন ব্যবহারের ৫টি মৌলিক Tense-এর গঠন ও প্রয়োগ আয়ত্ত করা।',
        learningOutcomes: ['Distinguish Present Simple, Continuous, Past Simple, Future Simple, and Present Perfect Intro'],
        units: [
          {
            title: 'Time & Present Tenses',
            titleBn: 'কালের ধারণা ও বর্তমান কাল',
            lessons: [
              { title: 'What Is Tense? & Present Simple', titleBn: 'Tense কী? এবং Present Simple', focusSkill: 'Grammar', subtopics: ['What Is Tense?', 'Present Simple', 'Affirmative', 'Negative', 'Interrogative'], formula: 'Sub + V1(s/es) + Obj', isFlagship: true },
              { title: 'Present Continuous Tense', titleBn: 'Present Continuous (চলমান বর্তমান)', focusSkill: 'Grammar', subtopics: ['Present Continuous', 'Basic Tense Structures', 'Spelling -ing Rules'], formula: 'Sub + am/is/are + V-ing + Obj' },
            ],
          },
          {
            title: 'Past, Future & Comparison',
            titleBn: 'অতীত, ভবিষ্যৎ ও তুলনামূলক অনুশীলন',
            lessons: [
              { title: 'Past Simple & Future Simple', titleBn: 'Past Simple ও Future Simple', focusSkill: 'Grammar', subtopics: ['Past Simple', 'Future Simple', 'Affirmative / Negative / Question'], formula: 'Sub + V2 + Obj | Sub + will + V1 + Obj' },
              { title: 'Present Perfect Intro & Tense Comparison', titleBn: 'Present Perfect পরিচিতি ও Tense তুলনা', focusSkill: 'Grammar', subtopics: ['Present Perfect Introduction', 'Tense Comparison', 'Basic Tense Practice'], formula: 'Sub + have/has + V3 + Obj' },
            ],
          },
        ],
      },
      {
        id: 'm-1-5',
        code: '1.5',
        levelId: 1,
        title: 'Basic Speaking Grammar',
        titleBn: 'কথ্য ইংরেজির প্রাথমিক ব্যাকরণ',
        objective: 'Turn grammar into quick spoken responses using SVO patterns, auxiliaries, WH questions, and short answers.',
        objectiveBn: 'ব্যাকরণকে দ্রুত কথা বলার অভ্যাসে রূপান্তর করা: প্রশ্ন, সংক্ষিপ্ত উত্তর ও নিজস্ব বাক্য তৈরি।',
        learningOutcomes: ['Use am/is/are, was/were, have/has, do/does effortlessly in speech', 'Ask and answer WH questions fluently'],
        units: [
          {
            title: 'Core Spoken Verb Patterns',
            titleBn: 'কথ্য ইংরেজির মূল ক্রিয়া কাঠামো',
            lessons: [
              { title: 'SV, SVO & SVC in Daily Speech', titleBn: 'দৈনন্দিন কথায় SV, SVO ও SVC', focusSkill: 'Speaking', subtopics: ['Subject + Verb', 'Subject + Verb + Object', 'Subject + Verb + Complement'] },
              { title: 'Am/Is/Are, Was/Were, Have/Has & Do/Does', titleBn: 'সাহায্যকারী ক্রিয়া দিয়ে দ্রুত কথা বলা', focusSkill: 'Speaking', subtopics: ['Am, Is, Are', 'Was, Were', 'Have, Has', 'Do, Does'] },
            ],
          },
          {
            title: 'Questions & Quick Responses',
            titleBn: 'প্রশ্ন করা ও দ্রুত উত্তর দেওয়া',
            lessons: [
              { title: 'Basic Affirmative, Negative & Yes/No Questions', titleBn: 'হ্যাঁ-বাচক, না-বাচক ও হ্যাঁ/না প্রশ্ন', focusSkill: 'Speaking', subtopics: ['Basic Affirmative', 'Basic Negative', 'Basic Questions'] },
              { title: 'WH Questions, Short Answers & Own Sentences', titleBn: 'WH প্রশ্ন, সংক্ষিপ্ত উত্তর ও নিজস্ব বাক্য তৈরি', focusSkill: 'Speaking', subtopics: ['WH Questions', 'Short Answers', 'Quick Responses', 'Creating Own Sentences'], formula: 'WH + Aux + Sub + Main Verb?' },
            ],
          },
        ],
      },
      {
        id: 'm-1-6',
        code: '1.6',
        levelId: 1,
        title: 'Basic Speaking',
        titleBn: 'প্রাথমিক কথোপকথন',
        objective: 'Hold simple, confident everyday conversations about self, routine, family, and hobbies.',
        objectiveBn: 'নিজের পরিচয়, দৈনন্দিন রুটিন, পরিবার ও শখ নিয়ে আত্মবিশ্বাসের সাথে কথা বলা।',
        learningOutcomes: ['Deliver a clear 1-minute self-introduction', 'Roleplay greetings, questions, and daily routines naturally'],
        units: [
          {
            title: 'Talking About Yourself',
            titleBn: 'নিজের সম্পর্কে কথা বলা',
            lessons: [
              { title: 'Self Introduction & Family Life', titleBn: 'আত্মপরিচয় ও পারিবারিক জীবন', focusSkill: 'Speaking', subtopics: ['Self Introduction', 'Family & Personal Life'] },
              { title: 'Daily Routine, Likes, Dislikes & Hobbies', titleBn: 'দৈনন্দিন রুটিন, পছন্দ-অপছন্দ ও শখ', focusSkill: 'Speaking', subtopics: ['Daily Routine', 'Likes & Dislikes', 'Hobbies'] },
            ],
          },
          {
            title: 'Simple Daily Conversations',
            titleBn: 'দৈনন্দিন সহজ কথোপকথন',
            lessons: [
              { title: 'Asking & Answering Personal Questions', titleBn: 'ব্যক্তিগত প্রশ্ন জিজ্ঞাসা ও উত্তর', focusSkill: 'Speaking', subtopics: ['Asking Questions', 'Answering Questions'] },
              { title: 'Greetings & Introduction Roleplay', titleBn: 'সম্ভাষণ ও পরিচিতির রোলপ্লে', focusSkill: 'Speaking', subtopics: ['Greetings & Introduction Roleplay', 'Simple Daily Conversations'] },
            ],
          },
        ],
      },
      {
        id: 'm-1-7',
        code: '1.7',
        levelId: 1,
        title: 'Basic Listening & Pronunciation',
        titleBn: 'প্রাথমিক শ্রবণ ও উচ্চারণ',
        objective: 'Develop ear training for English vowel/consonant sounds, word stress, and shadowing.',
        objectiveBn: 'ইংরেজি ধ্বনি শনাক্তকরণ, শব্দের জোর (Word Stress) এবং শ্যাডোয়িং অনুশীলন।',
        learningOutcomes: ['Recognize basic British & American pronunciation differences', 'Record and review short spoken dialogues'],
        units: [
          {
            title: 'Sounds & Word Stress',
            titleBn: 'ধ্বনি ও শব্দে জোর',
            lessons: [
              { title: 'Sound Recognition: Vowels & Consonants', titleBn: 'স্বর ও ব্যঞ্জনধ্বনি শনাক্তকরণ', focusSkill: 'Listening', subtopics: ['Sound Recognition', 'Vowels & Consonants'] },
              { title: 'Word Stress & British vs American Intro', titleBn: 'Word Stress ও ব্রিটিশ-আমেরিকান উচ্চারণ', focusSkill: 'Pronunciation', subtopics: ['Word Stress', 'British & American English Introduction'] },
            ],
          },
          {
            title: 'Dialogues & Shadowing',
            titleBn: 'সংলাপ শ্রবণ ও শ্যাডোয়িং',
            lessons: [
              { title: 'Short Dialogues & Basic Comprehension', titleBn: 'সংক্ষিপ্ত সংলাপ ও শ্রবণ অনুধাবন', focusSkill: 'Listening', subtopics: ['Short Dialogues', 'Basic Listening Comprehension'] },
              { title: 'Repeat, Shadowing & Recording Practice', titleBn: 'শ্যাডোয়িং ও নিজস্ব কণ্ঠ রেকর্ড অনুশীলন', focusSkill: 'Pronunciation', subtopics: ['Repeat & Shadowing', 'Recording & Pronunciation Practice'] },
            ],
          },
        ],
      },
    ]),
  },
  {
    id: 2,
    code: 'Level 2',
    title: 'Elementary',
    titleBn: 'এলিমেন্টারি (প্রাথমিক দক্ষতা)',
    cefr: 'A2',
    goalEn: 'Master all 12 English tenses, the complete verb/auxiliary system, adjectives/adverbs, prepositions, sentence building, and everyday situations.',
    goalBn: 'সম্পূর্ণ ১২টি Tense, Verb System, বাক্য গঠন এবং দৈনন্দিন ইংরেজি যোগাযোগ আয়ত্ত করা।',
    modules: buildModules([
      {
        id: 'm-2-1',
        code: '2.1',
        levelId: 2,
        title: 'Complete 12 Tenses',
        titleBn: 'সম্পূর্ণ ১২টি Tense',
        objective: 'Master definitions, structures, affirmative/negative/WH forms, Bengali meanings, time expressions, and common errors for all 12 tenses.',
        objectiveBn: '১২টি Tense-এর সংজ্ঞা, গঠন, হ্যাঁ/না/প্রশ্ন, বাংলা অনুবাদ, সময়ের শব্দ ও সাধারণ ভুল সম্পূর্ণ আয়ত্ত করা।',
        learningOutcomes: ['Use all 4 Present, 4 Past, and 4 Future tenses accurately in speech and writing'],
        units: [
          {
            title: 'The 4 Present Tenses',
            titleBn: '৪টি বর্তমান কাল (Present Tenses)',
            lessons: [
              { title: 'Present Simple & Present Continuous (Full Mastery)', titleBn: 'Present Simple ও Present Continuous (বিস্তারিত)', focusSkill: 'Grammar', subtopics: ['Definition & Uses', 'Affirmative/Negative/WH', 'Time Expressions', 'Common Errors'], formula: 'Sub + V1(s/es) | Sub + am/is/are + V-ing', isFlagship: true },
              { title: 'Present Perfect Tense (Full Mastery)', titleBn: 'Present Perfect Tense (বিস্তারিত)', focusSkill: 'Grammar', subtopics: ['Present Perfect', 'Since vs For', 'Ever/Never/Already/Yet', 'Bengali Translation'], formula: 'Sub + have/has + V3 + Obj' },
              { title: 'Present Perfect Continuous Tense', titleBn: 'Present Perfect Continuous Tense', focusSkill: 'Grammar', subtopics: ['Present Perfect Continuous', 'Duration vs Result', 'Speaking & Writing Practice'], formula: 'Sub + have/has been + V-ing + since/for' },
            ],
          },
          {
            title: 'The 4 Past Tenses',
            titleBn: '৪টি অতীত কাল (Past Tenses)',
            lessons: [
              { title: 'Past Simple & Past Continuous', titleBn: 'Past Simple ও Past Continuous', focusSkill: 'Grammar', subtopics: ['Past Simple', 'Past Continuous', 'Interrupted Actions (when/while)'], formula: 'Sub + V2 | Sub + was/were + V-ing' },
              { title: 'Past Perfect Tense', titleBn: 'Past Perfect Tense (পূর্বাগত অতীত)', focusSkill: 'Grammar', subtopics: ['Past Perfect', 'Before & After Clauses', 'Common Errors'], formula: 'Sub + had + V3 + Obj' },
              { title: 'Past Perfect Continuous Tense', titleBn: 'Past Perfect Continuous Tense', focusSkill: 'Grammar', subtopics: ['Past Perfect Continuous', 'Timeline Contrast', 'Exercises & Tests'], formula: 'Sub + had been + V-ing + since/for' },
            ],
          },
          {
            title: 'The 4 Future Tenses',
            titleBn: '৪টি ভবিষ্যৎ কাল (Future Tenses)',
            lessons: [
              { title: 'Future Simple & Future Continuous', titleBn: 'Future Simple ও Future Continuous', focusSkill: 'Grammar', subtopics: ['Future Simple', 'Will vs Going To', 'Future Continuous'], formula: 'Sub + will + V1 | Sub + will be + V-ing' },
              { title: 'Future Perfect & Future Perfect Continuous', titleBn: 'Future Perfect ও Future Perfect Continuous', focusSkill: 'Grammar', subtopics: ['Future Perfect', 'Future Perfect Continuous', 'By + Future Time'], formula: 'Sub + will have + V3 | Sub + will have been + V-ing' },
            ],
          },
          {
            title: '12-Tense Master Review',
            titleBn: '১২টি Tense সমন্বিত পর্যালোচনা',
            lessons: [
              { title: 'All 12 Tenses Comparison Matrix & Test', titleBn: '১২টি Tense তুলনামূলক ছক ও পরীক্ষা', focusSkill: 'Assessment', subtopics: ['Subject–Verb Changes', 'Time Expressions Chart', '12-Tense Translation Quiz'] },
            ],
          },
        ],
      },
      {
        id: 'm-2-2',
        code: '2.2',
        levelId: 2,
        title: 'Complete Verb & Auxiliary System',
        titleBn: 'সম্পূর্ণ Verb ও Auxiliary পদ্ধতি',
        objective: 'Understand verb types, forms V1–V5, auxiliaries, linking verbs, and complementation patterns.',
        objectiveBn: 'Main Verb, Helping Verb, Linking Verb, V1–V5 এবং Transitive/Intransitive ক্রিয়ার বিস্তারিত ব্যবহার।',
        learningOutcomes: ['Conjugate regular and irregular verbs accurately across V1–V5', 'Distinguish transitive, intransitive, linking, and auxiliary verbs'],
        units: [
          {
            title: 'Verb Types & Auxiliaries',
            titleBn: 'ক্রিয়ার ধরন ও সাহায্যকারী ক্রিয়া',
            lessons: [
              { title: 'Main, Helping, Auxiliary & Linking Verbs', titleBn: 'মূল, সাহায্যকারী ও সংযোগকারী ক্রিয়া', focusSkill: 'Grammar', subtopics: ['Main Verb', 'Helping Verb', 'Auxiliary Verb', 'Linking Verb'] },
              { title: 'Be, Have & Do Systems', titleBn: 'Be, Have ও Do ক্রিয়ার পূর্ণাঙ্গ ব্যবহার', focusSkill: 'Grammar', subtopics: ['Am, Is, Are', 'Was, Were', 'Has, Have, Had', 'Do, Does, Did'] },
            ],
          },
          {
            title: 'Verb Forms & Patterns',
            titleBn: 'ক্রিয়ার রূপ (V1–V5) ও বিন্যাস',
            lessons: [
              { title: 'V1–V5, Regular & Irregular Verbs', titleBn: 'V1–V5 এবং নিয়মিত-অনিয়মিত ক্রিয়া', focusSkill: 'Grammar', subtopics: ['V1–V5', 'Regular & Irregular Verbs', 'Essential Irregular List'] },
              { title: 'Transitive, Intransitive & Verb Complementation', titleBn: 'সকর্মক-অকর্মক ক্রিয়া ও Verb Patterns', focusSkill: 'Grammar', subtopics: ['Transitive & Intransitive Verbs', 'Verb Patterns', 'Verb Complementation'] },
            ],
          },
        ],
      },
      {
        id: 'm-2-3',
        code: '2.3',
        levelId: 2,
        title: 'Adjective & Adverb',
        titleBn: 'বিশেষণ ও ক্রিয়াবিশেষণ',
        objective: 'Use adjectives, degrees of comparison, OSASCOMP order, and adverbs accurately.',
        objectiveBn: 'Adjective ও Adverb-এর প্রকারভেদ, তুলনামূলক রূপ, সঠিক অবস্থান এবং পার্থক্য শেখা।',
        learningOutcomes: ['Form positive, comparative, and superlative degrees cleanly', 'Place multiple adjectives and adverbs in natural order'],
        units: [
          {
            title: 'Adjectives & Comparison',
            titleBn: 'Adjective ও তুলনার মাত্রা',
            lessons: [
              { title: 'Types of Adjectives', titleBn: 'Adjective-এর প্রকারভেদ', focusSkill: 'Grammar', subtopics: ['Descriptive & Quantitative', 'Demonstrative & Possessive', 'Interrogative & Distributive'] },
              { title: 'Degrees of Comparison & Adjective Order', titleBn: 'Degrees of Comparison ও Adjective-এর ক্রম', focusSkill: 'Grammar', subtopics: ['Positive/Comparative/Superlative', 'Adjective Order (OSASCOMP)'], formula: 'Opinion → Size → Age → Shape → Color → Origin → Material → Purpose' },
            ],
          },
          {
            title: 'Adverbs & Word Contrast',
            titleBn: 'Adverb ও পার্থক্য বিশ্লেষণ',
            lessons: [
              { title: 'Types & Positions of Adverbs', titleBn: 'Adverb-এর ধরন ও বাক্যে অবস্থান', focusSkill: 'Grammar', subtopics: ['Manner, Time, Place, Frequency & Degree', 'Position of Adverbs'] },
              { title: 'Adjective vs Adverb Mastery', titleBn: 'Adjective বনাম Adverb-এর সঠিক ব্যবহার', focusSkill: 'Grammar', subtopics: ['Adjective vs Adverb', 'Good vs Well / Fast / Hard'] },
            ],
          },
        ],
      },
      {
        id: 'm-2-4',
        code: '2.4',
        levelId: 2,
        title: 'Preposition & Conjunction',
        titleBn: 'পদান্বয়ী ও সংযোজক অব্যয়',
        objective: 'Master prepositions of time/place/movement and all three conjunction families.',
        objectiveBn: 'সময়, স্থান ও দিকনির্দেশক Preposition এবং সকল Conjunction-এর সঠিক ব্যবহার।',
        learningOutcomes: ['Use in/on/at, to/from/for/since, between/among without confusion', 'Join ideas accurately using coordinating, subordinating, and correlative conjunctions'],
        units: [
          {
            title: 'Prepositions of Time, Place & Movement',
            titleBn: 'সময়, স্থান ও গতির Preposition',
            lessons: [
              { title: 'In, On, At & Time/Place Prepositions', titleBn: 'In, On, At ও সময়-স্থানের ব্যবহার', focusSkill: 'Grammar', subtopics: ['Preposition Definition & Types', 'Time, Place, Direction & Movement', 'In, On, At'] },
              { title: 'To/From/For/Since & Spatial Pairs', titleBn: 'To/From/For/Since ও স্থানবাচক জোড়া', focusSkill: 'Grammar', subtopics: ['To, From, For, Since', 'By, With, About, Of', 'Between & Among', 'Above/Over/Under/Below', 'Across/Through/Along'] },
            ],
          },
          {
            title: 'Phrases, Errors & Conjunctions',
            titleBn: 'Prepositional Phrase ও Conjunction',
            lessons: [
              { title: 'Prepositional Phrases & Common Errors', titleBn: 'Prepositional Phrase ও সাধারণ ভুল', focusSkill: 'Grammar', subtopics: ['Prepositional Phrases', 'Common Preposition Errors'] },
              { title: 'Coordinating, Subordinating & Correlative Conjunctions', titleBn: 'তিন ধরনের Conjunction-এর ব্যবহার', focusSkill: 'Grammar', subtopics: ['Coordinating Conjunctions (FANBOYS)', 'Subordinating Conjunctions', 'Correlative Conjunctions'] },
            ],
          },
        ],
      },
      {
        id: 'm-2-5',
        code: '2.5',
        levelId: 2,
        title: 'Sentence Building',
        titleBn: 'বাক্য নির্মাণ দক্ষতা',
        objective: 'Construct, combine, expand, and transform simple, compound, and complex sentences.',
        objectiveBn: 'Simple, Compound ও Complex বাক্য তৈরি, সম্প্রসারণ, সংক্ষেপণ ও Question Tags শেখা।',
        learningOutcomes: ['Combine short clauses into compound and complex sentences', 'Form accurate Question Tags, WH questions, imperatives, and exclamations'],
        units: [
          {
            title: 'Simple, Compound & Complex',
            titleBn: 'সরল, যৌগিক ও জটিল বাক্য',
            lessons: [
              { title: 'Simple, Compound & Complex Sentences', titleBn: 'Simple, Compound ও Complex বাক্য', focusSkill: 'Grammar', subtopics: ['Simple Sentence', 'Compound Sentence', 'Complex Sentence'] },
              { title: 'Combining, Expanding & Reducing Sentences', titleBn: 'বাক্য সংযোজন, সম্প্রসারণ ও সংক্ষেপণ', focusSkill: 'Writing', subtopics: ['Sentence Combining', 'Sentence Expansion', 'Sentence Reduction'] },
            ],
          },
          {
            title: 'Question Forms & Special Sentences',
            titleBn: 'প্রশ্ন গঠন ও বিশেষ বাক্য',
            lessons: [
              { title: 'WH, Yes/No, Negative & Question Tags', titleBn: 'WH, হ্যাঁ/না, না-বাচক ও Question Tags', focusSkill: 'Grammar', subtopics: ['WH Questions', 'Yes/No Questions', 'Negative Sentence Formation', 'Question Tags'] },
              { title: 'Imperative, Exclamatory & Word Order', titleBn: 'অনুজ্ঞা, বিস্ময়সূচক ও শব্দক্রম', focusSkill: 'Grammar', subtopics: ['Imperative & Exclamatory Sentences', 'Word Order'] },
            ],
          },
        ],
      },
      {
        id: 'm-2-6',
        code: '2.6',
        levelId: 2,
        title: 'Everyday Speaking',
        titleBn: 'দৈনন্দিন ব্যবহারিক কথোপকথন',
        objective: 'Handle real-world errands, calls, travel, medical visits, and picture descriptions confidently.',
        objectiveBn: 'বাজার, রেস্তোরাঁ, ঠিকানা, ফোন কল, ডাক্তার, ভ্রমণ ও ব্যাংকে ইংরেজিতে কথা বলা।',
        learningOutcomes: ['Perform practical dialogues across 8 everyday scenarios', 'Describe people, objects, and pictures systematically'],
        units: [
          {
            title: 'Services & Daily Errands',
            titleBn: 'দৈনন্দিন সেবা ও যোগাযোগ',
            lessons: [
              { title: 'Shopping, Restaurant & Directions', titleBn: 'কেনাকাটা, রেস্তোরাঁ ও দিকনির্দেশনা', focusSkill: 'Speaking', subtopics: ['Shopping', 'Restaurant', 'Directions'] },
              { title: 'Telephone, Doctor & Hospital English', titleBn: 'ফোন কল, ডাক্তার ও হাসপাতালের ইংরেজি', focusSkill: 'Speaking', subtopics: ['Telephone', 'Doctor & Hospital'] },
              { title: 'Travel, Transport, Bank & Post Office', titleBn: 'ভ্রমণ, যাতায়াত, ব্যাংক ও পোস্ট অফিস', focusSkill: 'Speaking', subtopics: ['Travel & Transport', 'Bank & Post Office'] },
            ],
          },
          {
            title: 'Description & Roleplay',
            titleBn: 'বর্ণনা ও রোলপ্লে অনুশীলন',
            lessons: [
              { title: 'Describing Pictures, People & Objects', titleBn: 'ছবি, মানুষ ও বস্তু বর্ণনা করা', focusSkill: 'Speaking', subtopics: ['Describing Pictures', 'Describing People & Objects'] },
              { title: 'Real-Life Roleplay Simulation', titleBn: 'বাস্তব জীবনের রোলপ্লে অনুশীলন', focusSkill: 'Speaking', subtopics: ['Roleplay', 'Real-Life Situation Practice'] },
            ],
          },
        ],
      },
      {
        id: 'm-2-7',
        code: '2.7',
        levelId: 2,
        title: 'Reading, Listening & Writing',
        titleBn: 'পড়া, শোনা ও লেখার সমন্বয়',
        objective: 'Integrate skimming, scanning, announcement listening, note-taking, and paragraph/dialogue writing.',
        objectiveBn: 'গল্প পড়া, স্কিমিং-স্ক্যানিং, দৈনন্দিন শ্রবণ, নোট নেওয়া এবং অনুচ্ছেদ ও সংলাপ লেখা।',
        learningOutcomes: ['Extract key facts via skimming and scanning', 'Write cohesive paragraphs and natural dialogues'],
        units: [
          {
            title: 'Reading & Comprehension Skills',
            titleBn: 'পাঠাভ্যাস ও অনুধাবন দক্ষতা',
            lessons: [
              { title: 'Short Stories, Paragraphs & Context Clues', titleBn: 'ছোট গল্প, অনুচ্ছেদ ও প্রসঙ্গ থেকে শব্দার্থ', focusSkill: 'Reading', subtopics: ['Short Story Reading', 'Paragraph Reading', 'Reading Comprehension', 'Vocabulary in Context'] },
              { title: 'Skimming & Scanning Techniques', titleBn: 'Skimming ও Scanning কৌশল', focusSkill: 'Reading', subtopics: ['Skimming & Scanning', 'Rapid Detail Location'] },
            ],
          },
          {
            title: 'Listening & Writing Practice',
            titleBn: 'শ্রবণ ও লিখন অনুশীলন',
            lessons: [
              { title: 'Conversations, Announcements & Note-Taking', titleBn: 'কথোপকথন, ঘোষণা শোনা ও নোট নেওয়া', focusSkill: 'Listening', subtopics: ['Daily Conversation Listening', 'Announcement Listening', 'Note-taking Basics'] },
              { title: 'Sentence, Paragraph & Dialogue Writing', titleBn: 'বাক্য, অনুচ্ছেদ ও সংলাপ লিখন', focusSkill: 'Writing', subtopics: ['Sentence Writing', 'Paragraph Writing', 'Dialogue Writing'] },
            ],
          },
        ],
      },
    ]),
  },
  {
    id: 3,
    code: 'Level 3',
    title: 'Pre-Intermediate',
    titleBn: 'প্রি-ইন্টারমিডিয়েট (গভীরতা ও সাবলীলতা)',
    cefr: 'B1',
    goalEn: 'Deepen grammatical control with modals, voice, narration, conditionals, verbals, IPA, and fluent storytelling/writing.',
    goalBn: 'Modal Verbs, Voice, Narration, Conditionals এবং Speaking Fluency তৈরি করা।',
    modules: buildModules([
      {
        id: 'm-3-1',
        code: '3.1',
        levelId: 3,
        title: 'Modal Verbs',
        titleBn: 'মোডাল ভার্ব (Modal Verbs)',
        objective: 'Master all modal verbs for ability, permission, possibility, obligation, advice, and polite requests.',
        objectiveBn: 'সক্ষমতা, অনুমতি, সম্ভাবনা, বাধ্যবাধকতা ও পরামর্শ প্রকাশে Modal Verbs-এর ব্যবহার।',
        learningOutcomes: ['Select accurate modals based on politeness and certainty levels'],
        units: [
          {
            title: 'Core Modals & Meanings',
            titleBn: 'প্রধান Modal Verbs ও অর্থ',
            lessons: [
              { title: 'Can, Could, May & Might', titleBn: 'Can, Could, May ও Might-এর সূক্ষ্ম পার্থক্য', focusSkill: 'Grammar', subtopics: ['Can & Could', 'May & Might', 'Permission', 'Ability', 'Possibility'], formula: 'Sub + Modal + V1 (Base Form)', isFlagship: true },
              { title: 'Must, Should, Will, Would & Shall', titleBn: 'Must, Should, Will, Would ও Shall', focusSkill: 'Grammar', subtopics: ['Must & Should', 'Will, Would & Shall', 'Obligation', 'Advice'] },
            ],
          },
          {
            title: 'Semi-Modals & Spoken Usage',
            titleBn: 'সেমি-মোডাল ও কথ্য ব্যবহার',
            lessons: [
              { title: 'Need, Dare & Ought To', titleBn: 'Need, Dare ও Ought To', focusSkill: 'Grammar', subtopics: ['Need, Dare & Ought to', 'Semi-Modal Negatives'] },
              { title: 'Modal Verbs in Speaking & Error Correction', titleBn: 'কথায় Modal Verbs ও ভুল সংশোধন', focusSkill: 'Speaking', subtopics: ['Modal Verbs in Speaking', 'Practice & Error Correction'] },
            ],
          },
        ],
      },
      {
        id: 'm-3-2',
        code: '3.2',
        levelId: 3,
        title: 'Voice & Narration',
        titleBn: 'বাচ্য (Voice) ও উক্তি (Narration)',
        objective: 'Transform sentences cleanly between Active/Passive Voice and Direct/Indirect Speech.',
        objectiveBn: 'Active-Passive Voice এবং Direct-Indirect Speech-এ নিখুঁত রূপান্তর শেখা।',
        learningOutcomes: ['Form passive voice across tenses and know when to avoid it', 'Report statements, questions, and commands accurately'],
        units: [
          {
            title: 'Active & Passive Voice',
            titleBn: 'Active ও Passive Voice',
            lessons: [
              { title: 'Active vs Passive Across Tenses', titleBn: 'বিভিন্ন Tense-এ Active ও Passive Voice', focusSkill: 'Grammar', subtopics: ['Active Voice', 'Passive Voice', 'Passive in Different Tenses'], formula: 'Object + be (tense) + V3 + (by Subject)', isFlagship: true },
              { title: 'Passive Transformation, Usage & Limitations', titleBn: 'Passive রূপান্তর, ব্যবহার ও সীমাবদ্ধতা', focusSkill: 'Grammar', subtopics: ['Passive Transformation', 'Passive Usage & Limitations'] },
            ],
          },
          {
            title: 'Direct & Indirect Speech',
            titleBn: 'Direct ও Indirect Speech',
            lessons: [
              { title: 'Direct to Indirect: Tense & Pronoun Shifts', titleBn: 'উক্তি পরিবর্তন: কাল ও সর্বনাম পরিবর্তন', focusSkill: 'Grammar', subtopics: ['Direct Speech', 'Indirect Speech', 'Tense & Pronoun Changes'] },
              { title: 'Reporting Verbs & Narration Practice', titleBn: 'Reporting Verbs ও Narration অনুশীলন', focusSkill: 'Grammar', subtopics: ['Reporting Verbs', 'Narration Practice'] },
            ],
          },
        ],
      },
      {
        id: 'm-3-3',
        code: '3.3',
        levelId: 3,
        title: 'Advanced Sentence Structures',
        titleBn: 'উন্নত বাক্য কাঠামো',
        objective: 'Use conditionals, wishes, causatives, gerunds, infinitives, and participles naturally.',
        objectiveBn: 'শর্তসাপেক্ষ বাক্য, ইচ্ছা, Causative, Gerund, Infinitive ও Participle-এর ব্যবহার।',
        learningOutcomes: ['Form Zero, First, Second, Third, and Mixed Conditionals accurately', 'Choose between gerunds and infinitives after key verbs'],
        units: [
          {
            title: 'Conditionals & Wishes',
            titleBn: 'Conditionals ও ইচ্ছাসূচক বাক্য',
            lessons: [
              { title: 'Zero, First & Second Conditionals', titleBn: 'Zero, First ও Second Conditional', focusSkill: 'Grammar', subtopics: ['Zero Conditional', 'First Conditional', 'Second Conditional'], formula: 'If + Present/Past, will/would + V1', isFlagship: true },
              { title: 'Third, Mixed Conditionals & Wish/If Only', titleBn: 'Third, Mixed Conditional ও I Wish / If Only', focusSkill: 'Grammar', subtopics: ['Third Conditional', 'Mixed Conditional', 'I Wish & If Only'] },
            ],
          },
          {
            title: 'Causatives & Verbals',
            titleBn: 'Causative ও Verbals',
            lessons: [
              { title: 'Causative Structures (Have/Get/Make/Let)', titleBn: 'Causative কাঠামো (Have/Get/Make/Let)', focusSkill: 'Grammar', subtopics: ['Causative Structures', 'Active vs Passive Causative'], formula: 'Sub + have/get + obj + V3' },
              { title: 'Gerund, Infinitive, Participle & Verb Patterns', titleBn: 'Gerund, Infinitive ও Participle', focusSkill: 'Grammar', subtopics: ['Gerund', 'Infinitive', 'Participle', 'Verb Patterns'] },
            ],
          },
        ],
      },
      {
        id: 'm-3-4',
        code: '3.4',
        levelId: 3,
        title: 'Vocabulary Building',
        titleBn: 'শব্দভান্ডার সম্প্রসারণ',
        objective: 'Expand word power using morphology, collocations, phrasal verbs, and idioms.',
        objectiveBn: 'সমার্থক-বিপরীত শব্দ, Prefix-Suffix, Roots, Collocations ও Phrasal Verbs শেখা।',
        learningOutcomes: ['Decode unfamiliar words via prefixes, suffixes, and roots', 'Apply common phrasal verbs and idioms in natural speech'],
        units: [
          {
            title: 'Word Relationships & Sound-Alikes',
            titleBn: 'শব্দের সম্পর্ক ও সমোচ্চারিত শব্দ',
            lessons: [
              { title: 'Synonyms, Antonyms & Confusing Word Pairs', titleBn: 'সমার্থক, বিপরীতার্থক ও বিভ্রান্তিকর শব্দ', focusSkill: 'Vocabulary', subtopics: ['Synonyms & Antonyms', 'Homophones', 'Homonyms', 'Homographs'] },
              { title: 'Prefixes, Suffixes, Roots & Word Families', titleBn: 'উপসর্গ, প্রত্যয়, মূল শব্দ ও Word Families', focusSkill: 'Vocabulary', subtopics: ['Prefixes & Suffixes', 'Word Families', 'Roots', 'Compound Words'] },
            ],
          },
          {
            title: 'Multi-Word Expressions',
            titleBn: 'যৌগিক অভিব্যক্তি ও বাগধারা',
            lessons: [
              { title: 'Collocations & Essential Phrasal Verbs', titleBn: 'Collocations ও প্রয়োজনীয় Phrasal Verbs', focusSkill: 'Vocabulary', subtopics: ['Collocations', 'Phrasal Verbs'] },
              { title: 'Idioms, Phrases & Intermediate Bank', titleBn: 'বাগধারা ও মধ্যম স্তরের শব্দভান্ডার', focusSkill: 'Vocabulary', subtopics: ['Idioms & Phrases', 'Intermediate Vocabulary'] },
            ],
          },
        ],
      },
      {
        id: 'm-3-5',
        code: '3.5',
        levelId: 3,
        title: 'Speaking Fluency',
        titleBn: 'কথোপকথনে সাবলীলতা',
        objective: 'Narrate stories, express reasoned opinions, debate, and present structured ideas.',
        objectiveBn: 'গল্প বলা, মতামত দেওয়া, বিতর্ক ও উপস্থাপনার মাধ্যমে সাবলীলতা বাড়ানো।',
        learningOutcomes: ['Tell a structured 2-minute story using past tenses', 'Agree, disagree politely, and deliver short presentations'],
        units: [
          {
            title: 'Storytelling & Sharing Opinions',
            titleBn: 'গল্প বলা ও মতামত প্রকাশ',
            lessons: [
              { title: 'Storytelling, Experience & Past Narration', titleBn: 'গল্প বলা ও অতীত অভিজ্ঞতা বর্ণনা', focusSkill: 'Speaking', subtopics: ['Storytelling', 'Experience Sharing', 'Narrating Past Events'] },
              { title: 'Opinions, Agree/Disagree & Processes', titleBn: 'মতামত দেওয়া, সম্মতি-অসম্মতি ও প্রক্রিয়া বর্ণনা', focusSkill: 'Speaking', subtopics: ['Opinion Giving', 'Agree & Disagree', 'Describing Processes'] },
            ],
          },
          {
            title: 'Planning, Debate & Presentations',
            titleBn: 'পরিকল্পনা, বিতর্ক ও উপস্থাপনা',
            lessons: [
              { title: 'Making Plans & Predictions', titleBn: 'পরিকল্পনা ও ভবিষ্যদ্বাণী করা', focusSkill: 'Speaking', subtopics: ['Making Plans', 'Predictions'] },
              { title: 'Group Discussion, Debate & Presentation Basics', titleBn: 'দলীয় আলোচনা, বিতর্ক ও উপস্থাপনার ভিত্তি', focusSkill: 'Speaking', subtopics: ['Group Discussion', 'Debate Basics', 'Presentation Basics'] },
            ],
          },
        ],
      },
      {
        id: 'm-3-6',
        code: '3.6',
        levelId: 3,
        title: 'Listening & Pronunciation',
        titleBn: 'শ্রবণ ও উচ্চারণ (IPA)',
        objective: 'Introduce IPA, sentence stress, intonation, linking, and authentic podcast/interview listening.',
        objectiveBn: 'IPA পরিচয়, বাক্যে জোর, স্বরভঙ্গি (Intonation), Connected Speech ও পডকাস্ট শোনা।',
        learningOutcomes: ['Read core IPA vowel and consonant symbols', 'Identify linking and sentence stress in natural audio'],
        units: [
          {
            title: 'IPA, Stress & Intonation',
            titleBn: 'IPA, জোর ও স্বরভঙ্গি',
            lessons: [
              { title: 'IPA Introduction: Vowels & Consonants', titleBn: 'IPA পরিচিতি: স্বর ও ব্যঞ্জন ধ্বনি', focusSkill: 'Pronunciation', subtopics: ['IPA Introduction', 'Vowel Sounds', 'Consonant Sounds'] },
              { title: 'Word Stress, Sentence Stress & Intonation', titleBn: 'শব্দ-বাক্যের জোর ও Intonation', focusSkill: 'Pronunciation', subtopics: ['Word Stress', 'Sentence Stress', 'Intonation'] },
            ],
          },
          {
            title: 'Connected Speech & Media Listening',
            titleBn: 'Connected Speech ও মিডিয়া শ্রবণ',
            lessons: [
              { title: 'Connected Speech & Linking Sounds', titleBn: 'Connected Speech ও ধ্বনি সংযোগ (Linking)', focusSkill: 'Pronunciation', subtopics: ['Connected Speech', 'Linking'] },
              { title: 'Podcast & Interview Listening Comprehension', titleBn: 'পডকাস্ট ও সাক্ষাৎকার শ্রবণ অনুধাবন', focusSkill: 'Listening', subtopics: ['Podcast Listening', 'Interview Listening', 'Listening Comprehension'] },
            ],
          },
        ],
      },
      {
        id: 'm-3-7',
        code: '3.7',
        levelId: 3,
        title: 'Reading & Writing',
        titleBn: 'নিবন্ধ পাঠ ও লিখন দক্ষতা',
        objective: 'Analyze articles/news for inference and write formal/informal emails, letters, narratives, and descriptions.',
        objectiveBn: 'নিবন্ধ ও সংবাদ পড়া এবং ইমেইল, চিঠি, বর্ণনামূলক ও আখ্যানমূলক লেখা তৈরি।',
        learningOutcomes: ['Infer implied meaning from news articles', 'Write and proofread formal and informal emails'],
        units: [
          {
            title: 'Analytical Reading',
            titleBn: 'বিশ্লেষণাত্মক পাঠ',
            lessons: [
              { title: 'Article & News Reading: Main Idea & Details', titleBn: 'নিবন্ধ ও সংবাদ পাঠ: মূলভাব ও তথ্য', focusSkill: 'Reading', subtopics: ['Article Reading', 'News Reading', 'Main Idea & Details', 'Inference'] },
            ],
          },
          {
            title: 'Structured Email & Essay Prep',
            titleBn: 'ইমেইল, চিঠি ও বর্ণনামূলক লেখা',
            lessons: [
              { title: 'Formal & Informal Emails and Letters', titleBn: 'আনুষ্ঠানিক ও অনানুষ্ঠানিক ইমেইল ও চিঠি', focusSkill: 'Writing', subtopics: ['Formal & Informal Email', 'Letter Writing'] },
              { title: 'Narrative, Descriptive & Proofreading', titleBn: 'আখ্যান, বর্ণনা ও সম্পাদনা অনুশীলন', focusSkill: 'Writing', subtopics: ['Narrative Writing', 'Descriptive Writing', 'Editing & Proofreading'] },
            ],
          },
        ],
      },
    ]),
  },
];
