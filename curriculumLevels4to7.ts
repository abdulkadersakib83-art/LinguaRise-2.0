import { LevelMeta } from '../types';
import { buildModules } from './curriculumBuilder';

export const LEVELS_4_TO_7: LevelMeta[] = [
  {
    id: 4,
    code: 'Level 4',
    title: 'Intermediate',
    titleBn: 'ইন্টারমিডিয়েট (প্রাকৃতিক ও প্রাতিষ্ঠানিক ইংরেজি)',
    cefr: 'B2',
    goalEn: 'Master clauses, advanced syntax, natural spoken grammar, extended speaking, academic reading, and essay writing.',
    goalBn: 'Clauses, উন্নত ব্যাকরণ, স্বাভাবিক কথ্য ইংরেজি, একাডেমিক পড়া ও প্রবন্ধ লেখা আয়ত্ত করা।',
    modules: buildModules([
      {
        id: 'm-4-1',
        code: '4.1',
        levelId: 4,
        title: 'Clauses & Phrases',
        titleBn: 'খণ্ডবাক্য (Clauses) ও শব্দগুচ্ছ (Phrases)',
        objective: 'Build sophisticated complex sentences using noun, adjective, adverb, and reduced clauses.',
        objectiveBn: 'Noun, Adjective, Adverb ও Relative Clause দিয়ে জটিল ও সমৃদ্ধ বাক্য তৈরি করা।',
        learningOutcomes: ['Distinguish defining and non-defining relative clauses', 'Reduce clauses smoothly for concise academic prose'],
        units: [
          {
            title: 'Dependent Clause Types',
            titleBn: 'অধীনস্থ খণ্ডবাক্যের প্রকারভেদ',
            lessons: [
              { title: 'Noun Clause & Adverb Clause', titleBn: 'Noun Clause ও Adverb Clause', focusSkill: 'Grammar', subtopics: ['Noun Clause', 'Adverb Clause', 'Subordinators'] },
              { title: 'Adjective Clause, Relative Clause & Pronouns', titleBn: 'Adjective ও Relative Clause', focusSkill: 'Grammar', subtopics: ['Adjective Clause', 'Relative Clause', 'Relative Pronouns (who/which/that/whose)'] },
            ],
          },
          {
            title: 'Reduction & Complex Construction',
            titleBn: 'Clause Reduction ও জটিল বাক্য',
            lessons: [
              { title: 'Phrase Types & Clause Reduction', titleBn: 'Phrase-এর ধরন ও Clause Reduction', focusSkill: 'Grammar', subtopics: ['Phrase Types', 'Clause Reduction'] },
              { title: 'Sentence Combining & Complex Construction', titleBn: 'বাক্য সংযোজন ও জটিল বাক্য নির্মাণ', focusSkill: 'Writing', subtopics: ['Sentence Combining', 'Complex Sentence Construction'] },
            ],
          },
        ],
      },
      {
        id: 'm-4-2',
        code: '4.2',
        levelId: 4,
        title: 'Advanced Grammar',
        titleBn: 'উন্নত ব্যাকরণ (Advanced Grammar)',
        objective: 'Eliminate subtle errors and command inversion, emphasis, cleft sentences, ellipsis, and punctuation.',
        objectiveBn: 'Subject–Verb Agreement, Inversion, Cleft Sentences, Ellipsis এবং উন্নত যতিচিহ্ন।',
        learningOutcomes: ['Apply subject–verb agreement across complex subjects', 'Use inversion, cleft sentences, and emphatic do accurately'],
        units: [
          {
            title: 'Agreement, Determiners & Quantifiers',
            titleBn: 'Agreement ও উন্নত Determiners',
            lessons: [
              { title: 'Subject–Verb Agreement Mastery', titleBn: 'Subject–Verb Agreement (বিস্তারিত নিয়ম)', focusSkill: 'Grammar', subtopics: ['Subject–Verb Agreement', 'Collective/Compound Subjects', 'Neither–Nor Rules'], isFlagship: true },
              { title: 'Advanced Determiners & Quantifiers', titleBn: 'উন্নত Determiners ও Quantifiers', focusSkill: 'Grammar', subtopics: ['Advanced Determiners', 'Advanced Quantifiers'] },
            ],
          },
          {
            title: 'Emphasis, Ellipsis & Editing',
            titleBn: 'জোর প্রদান, সংক্ষেপণ ও সংশোধন',
            lessons: [
              { title: 'Inversion, Emphasis, Cleft & Emphatic Do', titleBn: 'Inversion, Cleft Sentence ও জোরালো বাক্য', focusSkill: 'Grammar', subtopics: ['Inversion', 'Emphasis', 'Cleft Sentences', 'Emphatic Do'] },
              { title: 'Ellipsis, Substitution & Advanced Punctuation', titleBn: 'Ellipsis, Substitution ও উন্নত যতিচিহ্ন', focusSkill: 'Grammar', subtopics: ['Ellipsis', 'Substitution', 'Advanced Punctuation'] },
              { title: 'Common Grammar Errors & Correction Lab', titleBn: 'সাধারণ ভুল ও Error Correction অনুশীলন', focusSkill: 'Grammar', subtopics: ['Common Grammar Errors', 'Error Correction'] },
            ],
          },
        ],
      },
      {
        id: 'm-4-3',
        code: '4.3',
        levelId: 4,
        title: 'Natural English & Spoken Grammar',
        titleBn: 'স্বাভাবিক ইংরেজি ও কথ্য ব্যাকরণ',
        objective: 'Sound authentic rather than textbook-stiff using contractions, hedging, discourse markers, and idioms.',
        objectiveBn: 'Contractions, Discourse Markers, Fillers, Hedging ও স্বাভাবিক কথ্য অভিব্যক্তি শেখা।',
        learningOutcomes: ['Deploy discourse markers and hedging to soften arguments naturally', 'Recognize reduced speech forms in everyday conversations'],
        units: [
          {
            title: 'Spoken Flow & Hedging',
            titleBn: 'কথার প্রবাহ ও ভদ্র প্রকাশভঙ্গি',
            lessons: [
              { title: 'Contractions, Discourse Markers, Fillers & Hedging', titleBn: 'Contractions, Discourse Markers ও Hedging', focusSkill: 'Speaking', subtopics: ['Contractions', 'Discourse Markers', 'Fillers', 'Hedging'], isFlagship: true },
              { title: 'Reduced Speech & Natural Sentence Linking', titleBn: 'Reduced Speech ও স্বাভাবিক বাক্য সংযোগ', focusSkill: 'Pronunciation', subtopics: ['Reduced Speech', 'Sentence Linking', 'Natural Response Patterns'] },
            ],
          },
          {
            title: 'Advanced Idiomatic Fluency',
            titleBn: 'উন্নত বাগধারা ও Collocation',
            lessons: [
              { title: 'Advanced Phrasal Verbs, Collocations & Idioms', titleBn: 'উন্নত Phrasal Verbs, Collocations ও Idioms', focusSkill: 'Vocabulary', subtopics: ['Advanced Phrasal Verbs', 'Advanced Collocations', 'Idioms', 'Natural Spoken Expressions'] },
            ],
          },
        ],
      },
      {
        id: 'm-4-4',
        code: '4.4',
        levelId: 4,
        title: 'Intermediate Speaking',
        titleBn: 'ইন্টারমিডিয়েট স্পিকিং',
        objective: 'Sustain extended arguments, workplace/interview roleplays, and impromptu speeches.',
        objectiveBn: 'দীর্ঘ বক্তব্য, যুক্তি-তর্ক, সাক্ষাৎকার রোলপ্লে ও তাৎক্ষণিক বক্তব্য দেওয়া।',
        learningOutcomes: ['Speak coherently for 3+ minutes on abstract or workplace topics', 'Participate effectively in structured debates and discussions'],
        units: [
          {
            title: 'Extended & Analytical Speaking',
            titleBn: 'বিস্তারিত ও বিশ্লেষণাত্মক বক্তব্য',
            lessons: [
              { title: 'Extended Speaking, Pictures & Comparing', titleBn: 'দীর্ঘ বক্তব্য, ছবি বর্ণনা ও তুলনা', focusSkill: 'Speaking', subtopics: ['Extended Speaking', 'Picture Description', 'Comparing & Contrasting'] },
              { title: 'Opinion, Argument & Problem-Solving', titleBn: 'মতামত, যুক্তি ও সমস্যা সমাধান আলোচনা', focusSkill: 'Speaking', subtopics: ['Opinion & Argument', 'Problem-Solving Discussion'] },
            ],
          },
          {
            title: 'Workplace, Debate & Impromptu',
            titleBn: 'কর্মক্ষেত্র, বিতর্ক ও তাৎক্ষণিক বক্তৃতা',
            lessons: [
              { title: 'Workplace & Interview Roleplays', titleBn: 'কর্মক্ষেত্র ও ইন্টারভিউ রোলপ্লে', focusSkill: 'Speaking', subtopics: ['Workplace Roleplay', 'Interview Roleplay'] },
              { title: 'Group Discussion, Structured Debate & Impromptu', titleBn: 'দলীয় আলোচনা, বিতর্ক ও তাৎক্ষণিক বক্তব্য', focusSkill: 'Speaking', subtopics: ['Group Discussion', 'Structured Debate', 'Impromptu Speaking'] },
            ],
          },
        ],
      },
      {
        id: 'm-4-5',
        code: '4.5',
        levelId: 4,
        title: 'Intermediate Listening',
        titleBn: 'ইন্টারমিডিয়েট লিসেনিং',
        objective: 'Decode natural speed talks, news, lectures, clips, and British/American accents.',
        objectiveBn: 'TED Talk, সংবাদ, লেকচার, ব্রিটিশ ও আমেরিকান উচ্চারণ এবং দ্রুত ইংরেজি শোনা।',
        learningOutcomes: ['Follow fast unscripted talks and distinguish key viewpoints'],
        units: [
          {
            title: 'Authentic Talks & Media',
            titleBn: 'প্রকৃত বক্তৃতা ও মিডিয়া শ্রবণ',
            lessons: [
              { title: 'TED Talk, News & Lecture Listening', titleBn: 'TED Talk, সংবাদ ও লেকচার শ্রবণ', focusSkill: 'Listening', subtopics: ['TED Talk Listening', 'News Listening', 'Lecture Listening'] },
              { title: 'Movie Clips, UK/US Accents & Fast Speech', titleBn: 'চলচ্চিত্রের ক্লিপ, অ্যাকসেন্ট ও দ্রুত কথা', focusSkill: 'Listening', subtopics: ['Movie Clip Listening', 'British & American Accent Comprehension', 'Fast Speech'] },
            ],
          },
          {
            title: 'Critical Listening Assessment',
            titleBn: 'সমালোচনামূলক শ্রবণ মূল্যায়ন',
            lessons: [
              { title: 'Critical Listening & Full Listening Test', titleBn: 'Critical Listening ও পূর্ণাঙ্গ শ্রবণ পরীক্ষা', focusSkill: 'Assessment', subtopics: ['Critical Listening', 'Full Listening Test'] },
            ],
          },
        ],
      },
      {
        id: 'm-4-6',
        code: '4.6',
        levelId: 4,
        title: 'Intermediate Reading',
        titleBn: 'ইন্টারমিডিয়েট রিডিং',
        objective: 'Analyze academic passages, editorials, and literary excerpts with speed and critical insight.',
        objectiveBn: 'একাডেমিক পাঠ, সম্পাদকীয়, সাহিত্য অংশ ও লেখকের উদ্দেশ্য বিশ্লেষণ।',
        learningOutcomes: ['Identify author tone, bias, purpose, and implicit claims'],
        units: [
          {
            title: 'Genre Reading & Critical Insight',
            titleBn: 'বিভিন্ন ঘরানার পাঠ ও সমালোচনা',
            lessons: [
              { title: 'Academic Texts, Editorials & Literature', titleBn: 'একাডেমিক পাঠ, সম্পাদকীয় ও সাহিত্য', focusSkill: 'Reading', subtopics: ['Academic Text', 'Editorial', 'Literature Excerpts'] },
              { title: "Critical Reading, Author's Tone & Speed Reading", titleBn: 'Critical Reading, লেখকের ভঙ্গি ও দ্রুত পাঠ', focusSkill: 'Reading', subtopics: ['Critical Reading', "Author's Purpose & Tone", 'Advanced Context Vocabulary', 'Speed Reading', 'Reading Comprehension'] },
            ],
          },
        ],
      },
      {
        id: 'm-4-7',
        code: '4.7',
        levelId: 4,
        title: 'Intermediate Writing',
        titleBn: 'ইন্টারমিডিয়েট রাইটিং',
        objective: 'Compose well-structured essays, reports, summaries, paraphrases, and formal applications.',
        objectiveBn: 'মতামত ও যুক্তিমূলক প্রবন্ধ, রিপোর্ট, সারসংক্ষেপ, প্যারাফ্রেজিং ও আনুষ্ঠানিক আবেদন।',
        learningOutcomes: ['Plan, draft, and edit cohesive multi-paragraph essays and reports'],
        units: [
          {
            title: 'Essay Mastery',
            titleBn: 'প্রবন্ধ লিখন দক্ষতা',
            lessons: [
              { title: 'Opinion & Argumentative Essays', titleBn: 'মতামত ও যুক্তিমূলক প্রবন্ধ', focusSkill: 'Writing', subtopics: ['Opinion Essay', 'Argumentative Essay'] },
              { title: 'Descriptive, Narrative & Story Writing', titleBn: 'বর্ণনামূলক, আখ্যানমূলক ও গল্প লেখা', focusSkill: 'Writing', subtopics: ['Descriptive Essay', 'Narrative Essay', 'Story Writing'] },
            ],
          },
          {
            title: 'Reports, Summaries & Editing',
            titleBn: 'রিপোর্ট, সারসংক্ষেপ ও সম্পাদনা',
            lessons: [
              { title: 'Report, Summary & Paraphrasing', titleBn: 'রিপোর্ট, সারসংক্ষেপ ও প্যারাফ্রেজিং', focusSkill: 'Writing', subtopics: ['Report Writing', 'Summary Writing', 'Paraphrasing'] },
              { title: 'Formal Applications & Advanced Editing', titleBn: 'আনুষ্ঠানিক আবেদনপত্র ও উন্নত সম্পাদনা', focusSkill: 'Writing', subtopics: ['Formal Applications', 'Advanced Editing'] },
            ],
          },
        ],
      },
    ]),
  },
  {
    id: 5,
    code: 'Level 5',
    title: 'Upper-Intermediate',
    titleBn: 'আপার-ইন্টারমিডিয়েট (পেশাদার ও বিজনেস ইংরেজি)',
    cefr: 'B2+',
    goalEn: 'Achieve professional precision through advanced grammar mastery, business communication, public speaking, and academic research writing.',
    goalBn: 'পেশাদার ইংরেজি, জটিল কাঠামো, Business Communication এবং উচ্চতর সাবলীলতা অর্জন।',
    modules: buildModules([
      {
        id: 'm-5-1',
        code: '5.1',
        levelId: 5,
        title: 'Advanced Grammar Mastery',
        titleBn: 'উচ্চতর ব্যাকরণ দক্ষতা',
        objective: 'Command subjunctive mood, nominalization, advanced passive/narration, cohesion, and sentence variety.',
        objectiveBn: 'Subjunctive, Nominalization, Cohesion ও Coherence এবং উচ্চতর বাক্য বৈচিত্র্য।',
        learningOutcomes: ['Write with crisp nominalization, cohesion, and varied clause rhythm'],
        units: [
          {
            title: 'Complex Mood & Transformation',
            titleBn: 'জটিল ভাব ও রূপান্তর',
            lessons: [
              { title: 'Advanced Conditionals & Subjunctive Mood', titleBn: 'উন্নত Conditionals ও Subjunctive Mood', focusSkill: 'Grammar', subtopics: ['Advanced Conditionals', 'Subjunctive Mood'] },
              { title: 'Advanced Passive & Advanced Narration', titleBn: 'উন্নত Passive ও Narration', focusSkill: 'Grammar', subtopics: ['Advanced Passive', 'Advanced Narration'] },
            ],
          },
          {
            title: 'Academic Style & Cohesion',
            titleBn: 'একাডেমিক শৈলী ও সংহতি',
            lessons: [
              { title: 'Nominalization, Cohesion & Coherence', titleBn: 'Nominalization, Cohesion ও Coherence', focusSkill: 'Writing', subtopics: ['Nominalization', 'Cohesion & Coherence', 'Advanced Sentence Variety'] },
              { title: 'Grammar Mastery Assessment', titleBn: 'ব্যাকরণ দক্ষতা মূল্যায়ন', focusSkill: 'Assessment', subtopics: ['Grammar Mastery Assessment'] },
            ],
          },
        ],
      },
      {
        id: 'm-5-2',
        code: '5.2',
        levelId: 5,
        title: 'Professional Vocabulary',
        titleBn: 'পেশাদার ও একাডেমিক শব্দভান্ডার',
        objective: 'Master Business Vocabulary, Academic Word List (AWL), register control, euphemisms, and cross-cultural terms.',
        objectiveBn: 'ব্যবসায়িক শব্দভান্ডার, AWL, Formal/Informal পার্থক্য এবং পেশাদার Idioms।',
        learningOutcomes: ['Shift smoothly between formal, neutral, and informal registers'],
        units: [
          {
            title: 'Business & Academic Lexicon',
            titleBn: 'ব্যবসা ও একাডেমিক শব্দতালিকা',
            lessons: [
              { title: 'Business Vocabulary & Academic Word List', titleBn: 'ব্যবসায়িক শব্দভান্ডার ও AWL', focusSkill: 'Vocabulary', subtopics: ['Business Vocabulary', 'Academic Word List', 'Technical Vocabulary'] },
              { title: 'Register: Formal, Informal, Euphemism & Figurative', titleBn: 'শৈলীগত পার্থক্য, Euphemism ও আলংকারিক ভাষা', focusSkill: 'Vocabulary', subtopics: ['Formal & Informal English', 'Euphemism', 'Figurative Language'] },
            ],
          },
          {
            title: 'Global Professional Fluency',
            titleBn: 'আন্তর্জাতিক পেশাদার অভিব্যক্তি',
            lessons: [
              { title: 'Cross-Cultural Expressions, Idioms & Collocations', titleBn: 'আন্তঃসাংস্কৃতিক অভিব্যক্তি ও পেশাদার Idioms', focusSkill: 'Vocabulary', subtopics: ['Cross-Cultural Expressions', 'Professional Idioms', 'Advanced Collocations'] },
            ],
          },
        ],
      },
      {
        id: 'm-5-3',
        code: '5.3',
        levelId: 5,
        title: 'Business English',
        titleBn: 'বিজনেস ও কর্পোরেট ইংরেজি',
        objective: 'Excel in workplace emails, meetings, presentations, negotiations, CVs, interviews, and business reports.',
        objectiveBn: 'অফিশিয়াল ইমেইল, মিটিং, উপস্থাপনা, সমঝোতা, CV, কভার লেটার এবং জব ইন্টারভিউ প্রস্তুতি।',
        learningOutcomes: ['Write polished business emails, cover letters, and executive summaries', 'Lead meetings and negotiate professionally'],
        units: [
          {
            title: 'Corporate Correspondence & Career',
            titleBn: 'অফিশিয়াল যোগাযোগ ও ক্যারিয়ার',
            lessons: [
              { title: 'Business Emails, Cover Letters & CV/Resume', titleBn: 'বিজনেস ইমেইল, কভার লেটার ও সিভি', focusSkill: 'Writing', subtopics: ['Business Emails', 'CV & Resume', 'Cover Letter'], isFlagship: true },
              { title: 'Job Interviews & Business Reports', titleBn: 'চাকরির সাক্ষাৎকার ও বিজনেস রিপোর্ট', focusSkill: 'Speaking', subtopics: ['Job Interviews', 'Business Reports', 'Workplace Conversation'] },
            ],
          },
          {
            title: 'Meetings, Calls & Negotiation',
            titleBn: 'মিটিং, কল ও সমঝোতা',
            lessons: [
              { title: 'Meeting Language, Presentations & Negotiation', titleBn: 'মিটিং, প্রেজেন্টেশন ও নেগোসিয়েশন', focusSkill: 'Speaking', subtopics: ['Meeting Language', 'Presentation Skills', 'Negotiation'] },
              { title: 'Customer Service, Telephone & Video Calls', titleBn: 'গ্রাহক সেবা ও ভিডিও কল যোগাযোগ', focusSkill: 'Speaking', subtopics: ['Customer Service', 'Telephone & Video Calls'] },
            ],
          },
        ],
      },
      {
        id: 'm-5-4',
        code: '5.4',
        levelId: 5,
        title: 'Advanced Speaking',
        titleBn: 'উচ্চতর স্পিকিং ও পাবলিক স্পিকিং',
        objective: 'Deliver persuasive talks, lead panels/debates, and transition to direct thinking in English.',
        objectiveBn: 'পাবলিক স্পিকিং, প্ররোচিত বক্তব্য, প্যানেল আলোচনা ও অনুবাদ ছাড়াই ইংরেজিতে চিন্তা করা।',
        learningOutcomes: ['Deliver structured persuasive presentations', 'Respond spontaneously without mental translation'],
        units: [
          {
            title: 'Public & Persuasive Delivery',
            titleBn: 'জনসম্মুখে ও যুক্তিপূর্ণ বক্তৃতা',
            lessons: [
              { title: 'Public Speaking, Delivery & Persuasion', titleBn: 'পাবলিক স্পিকিং ও প্ররোচিত বক্তব্য', focusSkill: 'Speaking', subtopics: ['Public Speaking', 'Presentation Delivery', 'Persuasive Speaking'] },
              { title: 'Advanced Storytelling, Panels & Formal Debate', titleBn: 'উন্নত গল্প বলা, প্যানেল ও আনুষ্ঠানিক বিতর্ক', focusSkill: 'Speaking', subtopics: ['Advanced Storytelling', 'Panel Discussion', 'Formal Debate'] },
            ],
          },
          {
            title: 'Thinking Directly in English',
            titleBn: 'সরাসরি ইংরেজিতে চিন্তা করা',
            lessons: [
              { title: 'Interviews, Spontaneity & Thinking in English', titleBn: 'অনুবাদ ছাড়া সরাসরি ইংরেজিতে ভাবা ও বলা', focusSkill: 'Speaking', subtopics: ['Interview Speaking', 'Spontaneous Speaking', 'Thinking in English', 'Speaking Without Translation'] },
            ],
          },
        ],
      },
      {
        id: 'm-5-5',
        code: '5.5',
        levelId: 5,
        title: 'Advanced Listening & Pronunciation',
        titleBn: 'উচ্চতর শ্রবণ ও উচ্চারণ',
        objective: 'Master English rhythm, connected speech, IPA transcription, accent decoding, and self-assessment.',
        objectiveBn: 'Connected Speech, ছন্দ ও স্বরভঙ্গি, IPA, অ্যাকসেন্ট বোঝা এবং উন্নত নোট নেওয়া।',
        learningOutcomes: ['Decode weak forms, assimilation, and elision in fast audio'],
        units: [
          {
            title: 'Rhythm, IPA & Connected Speech',
            titleBn: 'ছন্দ, IPA ও Connected Speech',
            lessons: [
              { title: 'Connected Speech Mastery, Rhythm & IPA', titleBn: 'Connected Speech, ছন্দ ও IPA দক্ষতা', focusSkill: 'Pronunciation', subtopics: ['Connected Speech Mastery', 'Rhythm & Intonation', 'IPA'] },
            ],
          },
          {
            title: 'High-Speed Comprehension',
            titleBn: 'দ্রুতগতির শ্রবণ অনুধাবন',
            lessons: [
              { title: 'Podcasts, Lectures, Note-Taking & Accents', titleBn: 'পডকাস্ট, লেকচার ও অ্যাকসেন্ট বোঝা', focusSkill: 'Listening', subtopics: ['Natural Speech Comprehension', 'Podcast & Lecture Listening', 'Advanced Note-taking', 'Accent Comprehension', 'Recording & Self-Assessment'] },
            ],
          },
        ],
      },
      {
        id: 'm-5-6',
        code: '5.6',
        levelId: 5,
        title: 'Advanced Reading & Writing',
        titleBn: 'উচ্চতর একাডেমিক পাঠ ও লিখন',
        objective: 'Read research articles critically and compose academic essays with proper citation and referencing.',
        objectiveBn: 'গবেষণা প্রবন্ধ পাঠ, একাডেমিক রাইটিং, সাইটেশন ও রেফারেন্সিং এবং সৃজনশীল লেখা।',
        learningOutcomes: ['Evaluate research claims critically', 'Apply basic APA/MLA citation conventions accurately'],
        units: [
          {
            title: 'Research & Critical Reading',
            titleBn: 'গবেষণা ও সমালোচনামূলক পাঠ',
            lessons: [
              { title: 'Academic & Research Article Reading', titleBn: 'একাডেমিক ও গবেষণা প্রবন্ধ পাঠ', focusSkill: 'Reading', subtopics: ['Academic Reading', 'Research Article Reading', 'Critical Analysis', 'Reading Assessment'] },
            ],
          },
          {
            title: 'Academic & Creative Writing',
            titleBn: 'একাডেমিক ও সৃজনশীল লিখন',
            lessons: [
              { title: 'Research Basics, Citation & Referencing', titleBn: 'গবেষণাপত্রের ভিত্তি ও Citation/Referencing', focusSkill: 'Writing', subtopics: ['Academic Writing', 'Research Paper Basics', 'Citation & Referencing'] },
              { title: 'Professional & Creative Writing Assessment', titleBn: 'পেশাদার ও সৃজনশীল লিখন মূল্যায়ন', focusSkill: 'Writing', subtopics: ['Professional Writing', 'Creative Writing', 'Writing Assessment'] },
            ],
          },
        ],
      },
    ]),
  },
  {
    id: 6,
    code: 'Level 6',
    title: 'Advanced',
    titleBn: 'অ্যাডভান্সড (একাডেমিক ও আন্তর্জাতিক দক্ষতা)',
    cefr: 'C1',
    goalEn: 'Build exam literacy, academic excellence, executive communication, polished advanced writing, and real-world mastery.',
    goalBn: 'Academic, Business, Professional Communication, Public Speaking এবং উচ্চতর ভাষাগত দক্ষতা।',
    modules: buildModules([
      {
        id: 'm-6-1',
        code: '6.1',
        levelId: 6,
        title: 'English Examination Foundation',
        titleBn: 'আন্তর্জাতিক পরীক্ষার ভিত্তি (IELTS/TOEFL/PTE)',
        objective: 'Provide structured orientation and foundational strategy practice for IELTS, TOEFL, PTE, and Cambridge exams.',
        objectiveBn: 'IELTS, TOEFL, PTE ও Cambridge পরীক্ষার কাঠামো ও প্রাথমিক কৌশল অনুশীলন।',
        note: 'This module serves as a specialized foundation within the main LinguaRise course and is not marketed as a standalone complete exam-prep package.',
        learningOutcomes: ['Navigate all four modules of IELTS and understand TOEFL/PTE/Cambridge task formats'],
        units: [
          {
            title: 'IELTS Foundation Skills',
            titleBn: 'IELTS ফাউন্ডেশন',
            lessons: [
              { title: 'IELTS Overview, Reading & Listening', titleBn: 'IELTS পরিচিতি, Reading ও Listening', focusSkill: 'Assessment', subtopics: ['IELTS Overview', 'IELTS Reading', 'IELTS Listening'], isFlagship: true },
              { title: 'IELTS Writing Task 1, Task 2 & Speaking', titleBn: 'IELTS Writing Task 1, 2 ও Speaking', focusSkill: 'Writing', subtopics: ['IELTS Writing Task 1', 'IELTS Writing Task 2', 'IELTS Speaking'] },
            ],
          },
          {
            title: 'TOEFL, PTE, Cambridge & Practice',
            titleBn: 'TOEFL, PTE, Cambridge ও অনুশীলন',
            lessons: [
              { title: 'TOEFL, PTE & Cambridge Foundations', titleBn: 'TOEFL, PTE ও Cambridge পরিচিতি', focusSkill: 'Assessment', subtopics: ['TOEFL Overview', 'TOEFL Strategies', 'PTE Foundation', 'Cambridge English Foundation'] },
              { title: 'Foundation Practice & Mock Feedback', titleBn: 'প্র্যাকটিস টেস্ট ও ফিডব্যাক', focusSkill: 'Assessment', subtopics: ['Practice Tests', 'Mock Tests & Feedback'] },
            ],
          },
        ],
      },
      {
        id: 'm-6-2',
        code: '6.2',
        levelId: 6,
        title: 'Academic English',
        titleBn: 'একাডেমিক ইংরেজি',
        objective: 'Master seminar discussions, lecture note-taking, argumentation, research summaries, and critical thinking.',
        objectiveBn: 'সেমিনার আলোচনা, লেকচার নোট নেওয়া, একাডেমিক উপস্থাপনা ও যুক্তিশীল বিশ্লেষণ।',
        learningOutcomes: ['Synthesize academic sources into balanced argumentative papers'],
        units: [
          {
            title: 'Academic Reading, Vocabulary & Listening',
            titleBn: 'একাডেমিক শব্দভান্ডার, পাঠ ও শ্রবণ',
            lessons: [
              { title: 'Academic Vocabulary, Reading & Lecture Notes', titleBn: 'একাডেমিক শব্দ, পাঠ ও লেকচার নোট', focusSkill: 'Reading', subtopics: ['Academic Vocabulary', 'Academic Reading', 'Lecture Note-taking'] },
            ],
          },
          {
            title: 'Seminars, Argumentation & Writing',
            titleBn: 'সেমিনার, যুক্তিবাদ ও গবেষণা সারসংক্ষেপ',
            lessons: [
              { title: 'Seminar Discussions & Academic Presentations', titleBn: 'সেমিনার আলোচনা ও একাডেমিক প্রেজেন্টেশন', focusSkill: 'Speaking', subtopics: ['Seminar Discussion', 'Academic Presentation', 'Critical Thinking', 'Argumentation'] },
              { title: 'Academic Writing, Research Summary & Assessment', titleBn: 'একাডেমিক লিখন, গবেষণা সারসংক্ষেপ ও মূল্যায়ন', focusSkill: 'Writing', subtopics: ['Academic Writing', 'Research Summary', 'Academic Assessment'] },
            ],
          },
        ],
      },
      {
        id: 'm-6-3',
        code: '6.3',
        levelId: 6,
        title: 'Advanced Communication',
        titleBn: 'উচ্চতর যোগাযোগ দক্ষতা',
        objective: 'Navigate leadership communication, mediation, conflict resolution, media interviews, and diplomacy.',
        objectiveBn: 'নেতৃত্বের ভাষা, মধ্যস্থতা, দ্বন্দ্ব নিরসন, আন্তঃসাংস্কৃতিক যোগাযোগ ও মিডিয়া ইন্টারভিউ।',
        learningOutcomes: ['Handle high-stakes negotiations, mediation, and press interviews tactfully'],
        units: [
          {
            title: 'Debate, Negotiation & Mediation',
            titleBn: 'বিতর্ক, সমঝোতা ও মধ্যস্থতা',
            lessons: [
              { title: 'Advanced Public Speaking & Debate', titleBn: 'উচ্চতর পাবলিক স্পিকিং ও বিতর্ক', focusSkill: 'Speaking', subtopics: ['Advanced Public Speaking', 'Advanced Debate'] },
              { title: 'Negotiation, Mediation & Conflict Resolution', titleBn: 'নেগোসিয়েশন, মধ্যস্থতা ও দ্বন্দ্ব নিরসন', focusSkill: 'Speaking', subtopics: ['Negotiation', 'Mediation', 'Conflict Resolution'] },
            ],
          },
          {
            title: 'Leadership & Cross-Cultural Fluency',
            titleBn: 'নেতৃত্ব ও আন্তঃসাংস্কৃতিক দক্ষতা',
            lessons: [
              { title: 'Leadership, Cross-Cultural & Media Interviews', titleBn: 'নেতৃত্বের যোগাযোগ ও মিডিয়া সাক্ষাৎকার', focusSkill: 'Speaking', subtopics: ['Cross-Cultural Communication', 'Leadership Communication', 'Media & Interview', 'Storytelling Mastery', 'Impromptu Speaking'] },
            ],
          },
        ],
      },
      {
        id: 'm-6-4',
        code: '6.4',
        levelId: 6,
        title: 'Advanced Writing',
        titleBn: 'উচ্চতর লিখন শৈলী',
        objective: 'Produce publication-grade essays, proposals, research papers, translations, and a writing portfolio.',
        objectiveBn: 'প্রবন্ধ, প্রজেক্ট প্রপোজাল, গবেষণাপত্র, অনুবাদ, প্যারাফ্রেজিং এবং পেশাদার পোর্টফোলিও।',
        learningOutcomes: ['Refine tone, conciseness, and precision through rigorous self-editing'],
        units: [
          {
            title: 'Long-Form Genres',
            titleBn: 'দীর্ঘ রচনার ধারা',
            lessons: [
              { title: 'Essay Mastery, Reports, Proposals & Research', titleBn: 'প্রবন্ধ, রিপোর্ট, প্রপোজাল ও গবেষণাপত্র', focusSkill: 'Writing', subtopics: ['Essay Mastery', 'Reports & Proposals', 'Research Papers', 'Creative Writing'] },
            ],
          },
          {
            title: 'Style, Translation & Portfolio',
            titleBn: 'শৈলী, অনুবাদ ও পোর্টফোলিও',
            lessons: [
              { title: 'Editing, Style, Proofreading & Translation', titleBn: 'সম্পাদনা, শৈলী, প্রুফরিডিং ও অনুবাদ', focusSkill: 'Writing', subtopics: ['Editing & Style', 'Proofreading', 'Translation', 'Paraphrasing'] },
              { title: 'Professional Portfolio & Final Writing Project', titleBn: 'পেশাদার পোর্টফোলিও ও চূড়ান্ত লিখন প্রজেক্ট', focusSkill: 'Assessment', subtopics: ['Professional Portfolio', 'Final Writing Project'] },
            ],
          },
        ],
      },
      {
        id: 'm-6-5',
        code: '6.5',
        levelId: 6,
        title: 'Advanced Listening & Reading',
        titleBn: 'উচ্চতর শ্রবণ ও পাঠ',
        objective: 'Comprehend multiple global accents, dense academic lectures, literature, and poetry.',
        objectiveBn: 'দ্রুত স্বাভাবিক ইংরেজি, বহুবিধ অ্যাকসেন্ট, একাডেমিক লেকচার, সাহিত্য ও কবিতা পাঠ।',
        learningOutcomes: ['Critically evaluate complex texts and high-speed multi-accent audio'],
        units: [
          {
            title: 'Complex Listening',
            titleBn: 'জটিল শ্রবণ দক্ষতা',
            lessons: [
              { title: 'Fast Speech, Multiple Accents & Lectures', titleBn: 'দ্রুত কথা, বহুবিধ অ্যাকসেন্ট ও লেকচার', focusSkill: 'Listening', subtopics: ['Fast Natural Speech', 'Multiple Accents', 'Academic Lectures', 'Critical Listening', 'Full Listening Tests'] },
            ],
          },
          {
            title: 'Complex & Literary Reading',
            titleBn: 'জটিল পাঠ ও সাহিত্য বিশ্লেষণ',
            lessons: [
              { title: 'Complex Texts, Literature, Poetry & Speed Reading', titleBn: 'জটিল পাঠ, সাহিত্য, কবিতা ও দ্রুত পাঠ', focusSkill: 'Reading', subtopics: ['Complex Text Reading', 'Literature & Poetry', 'Critical Reading', 'Speed Reading', 'Reading Assessment'] },
            ],
          },
        ],
      },
      {
        id: 'm-6-6',
        code: '6.6',
        levelId: 6,
        title: 'Real-Life & Professional Mastery',
        titleBn: 'বাস্তব জীবন ও পেশাদার দক্ষতা',
        objective: 'Apply advanced English seamlessly across travel, emergency care, classrooms, business, and interviews.',
        objectiveBn: 'ভ্রমণ, জরুরি চিকিৎসা, শিক্ষাপ্রতিষ্ঠান, কর্মক্ষেত্র ও গ্রাহক সেবায় পরিপূর্ণ ইংরেজি দক্ষতা।',
        learningOutcomes: ['Communicate calmly and accurately in specialized real-world situations'],
        units: [
          {
            title: 'Specialized Life Contexts',
            titleBn: 'বিশেষায়িত বাস্তব ক্ষেত্রসমূহ',
            lessons: [
              { title: 'Social, Travel, Emergency & Classroom English', titleBn: 'সামাজিক, ভ্রমণ, হাসপাতাল ও ক্লাসরুম ইংরেজি', focusSkill: 'Speaking', subtopics: ['Social Communication', 'Travel & Tourism English', 'Hospital & Emergency English', 'Education & Classroom English'] },
            ],
          },
          {
            title: 'Workplace & Comprehensive Mastery',
            titleBn: 'কর্মক্ষেত্র ও চূড়ান্ত সমন্বিত মূল্যায়ন',
            lessons: [
              { title: 'Workplace, Business, Interviews & Customer Service', titleBn: 'কর্মক্ষেত্র, ব্যবসা ও ইন্টারভিউ দক্ষতা', focusSkill: 'Speaking', subtopics: ['Workplace English', 'Business English', 'Job Interview Mastery', 'Customer Service', 'Cross-Cultural Communication'] },
              { title: 'Level 6 Final Comprehensive Assessment', titleBn: 'লেভেল ৬ চূড়ান্ত সমন্বিত মূল্যায়ন', focusSkill: 'Assessment', subtopics: ['Final Comprehensive Assessment'] },
            ],
          },
        ],
      },
    ]),
  },
  {
    id: 7,
    code: 'Level 7',
    title: 'Mastery & Teaching',
    titleBn: 'মাস্টারি ও শিক্ষণ দক্ষতা',
    cefr: 'C1+ / Educator',
    goalEn: 'Equip graduates to speak with effortless mastery and confidently teach English using modern communicative methodology.',
    goalBn: 'দক্ষ ইংরেজি ব্যবহারকারী এবং ভবিষ্যৎ English Teacher হিসেবে নিজেকে গড়ে তোলা।',
    modules: buildModules([
      {
        id: 'm-7-1',
        code: '7.1',
        levelId: 7,
        title: 'English Teaching Methodology',
        titleBn: 'ইংরেজি শিক্ষণ পদ্ধতি (ELT Methodology)',
        objective: 'Master communicative methods for teaching grammar, all four skills, pronunciation, lesson planning, and feedback.',
        objectiveBn: 'Grammar, Speaking, Listening, Reading, Writing এবং Pronunciation কীভাবে শেখাতে হয়।',
        learningOutcomes: ['Design PPP/TBLT lesson plans and deliver clear bilingual explanations'],
        units: [
          {
            title: 'Teaching Core Language Systems',
            titleBn: 'ব্যাকরণ ও চার দক্ষতা শেখানোর কৌশল',
            lessons: [
              { title: 'Intro to ELT & How to Teach Grammar', titleBn: 'ইংরেজি শিক্ষণ পরিচিতি ও Grammar শেখানোর পদ্ধতি', focusSkill: 'Teaching', subtopics: ['Introduction to English Teaching', 'How to Teach Grammar'], isFlagship: true },
              { title: 'How to Teach Speaking & Listening', titleBn: 'Speaking ও Listening শেখানোর কৌশল', focusSkill: 'Teaching', subtopics: ['How to Teach Speaking', 'How to Teach Listening'] },
              { title: 'How to Teach Reading, Writing & Pronunciation', titleBn: 'Reading, Writing ও Pronunciation শেখানো', focusSkill: 'Teaching', subtopics: ['How to Teach Reading', 'How to Teach Writing', 'How to Teach Pronunciation'] },
            ],
          },
          {
            title: 'Planning, Classroom & Assessment',
            titleBn: 'পাঠ পরিকল্পনা, শ্রেণি পরিচালনা ও মূল্যায়ন',
            lessons: [
              { title: 'Lesson Planning, Classroom Management & Feedback', titleBn: 'পাঠ পরিকল্পনা, ক্লাস ম্যানেজমেন্ট ও ফিডব্যাক', focusSkill: 'Teaching', subtopics: ['Lesson Planning', 'Classroom Management', 'Assessment & Feedback'] },
            ],
          },
        ],
      },
      {
        id: 'm-7-2',
        code: '7.2',
        levelId: 7,
        title: 'Teacher Development',
        titleBn: 'শিক্ষক উন্নয়ন ও প্রশিক্ষণ',
        objective: 'Build real classroom leadership: error correction, drills, mixed-level management, rubrics, and time control.',
        objectiveBn: 'শিক্ষক-শিক্ষার্থী যোগাযোগ, ভুল সংশোধন, পেয়ার/গ্রুপ ওয়ার্ক ও Rubric তৈরি শেখা।',
        learningOutcomes: ['Manage mixed-level classrooms effectively and design objective grading rubrics'],
        units: [
          {
            title: 'Interaction & Correction Techniques',
            titleBn: 'মিথস্ক্রিয়া ও ভুল সংশোধন কৌশল',
            lessons: [
              { title: 'Teacher–Student Communication & Error Correction', titleBn: 'শিক্ষক-শিক্ষার্থী যোগাযোগ ও ভুল সংশোধন', focusSkill: 'Teaching', subtopics: ['Teacher–Student Communication', 'Error Correction'] },
              { title: 'Pair/Group Work, Speaking Drills & Teaching Aids', titleBn: 'দলগত কাজ, ড্রিল ও শিক্ষণ উপকরণ', focusSkill: 'Teaching', subtopics: ['Pair Work & Group Work', 'Speaking Drills', 'Audio & Visual Teaching Aids'] },
            ],
          },
          {
            title: 'Classroom Leadership & Rubrics',
            titleBn: 'শ্রেণি নেতৃত্ব ও মূল্যায়ন Rubric',
            lessons: [
              { title: 'Mixed-Level Classes, Motivation & Time Management', titleBn: 'মিশ্র স্তরের শ্রেণি, প্রেরণা ও সময় ব্যবস্থাপনা', focusSkill: 'Teaching', subtopics: ['Mixed-Level Classes', 'Motivational Techniques', 'Class Time Management'] },
              { title: 'Assessment Rubric Design & Teaching Practice', titleBn: 'মূল্যায়ন Rubric তৈরি ও ডেমো ক্লাস', focusSkill: 'Teaching', subtopics: ['Assessment Rubric Design', 'Teaching Practice'] },
            ],
          },
        ],
      },
      {
        id: 'm-7-3',
        code: '7.3',
        levelId: 7,
        title: 'Advanced Fluency & English Thinking',
        titleBn: 'উচ্চতর সাবলীলতা ও ইংরেজিতে চিন্তা',
        objective: 'Sustain translation-free thinking, spontaneous response, journaling, and a 30-day speaking challenge.',
        objectiveBn: 'অনুবাদ ছাড়া চিন্তা, তাৎক্ষণিক উত্তর, ইংরেজি জার্নাল এবং ৩০ দিনের স্পিকিং চ্যালেঞ্জ।',
        learningOutcomes: ['Maintain daily English thinking habits and spontaneous dialogue fluency'],
        units: [
          {
            title: 'Mental Fluency & Spoken Mastery',
            titleBn: 'মানসিক সাবলীলতা ও কথ্য দক্ষতা',
            lessons: [
              { title: 'Thinking in English & Spontaneous Structures', titleBn: 'ইংরেজিতে চিন্তা ও জটিল কথ্য বাক্য', focusSkill: 'Speaking', subtopics: ['Thinking in English', 'Speaking Without Translation', 'Spontaneous Response', 'Advanced Spoken Structures', 'Complex Spoken Sentences'] },
            ],
          },
          {
            title: 'Immersion Challenges',
            titleBn: 'নিবিড় অনুশীলন চ্যালেঞ্জ',
            lessons: [
              { title: 'English Journal, 30-Day Challenge & Video Diary', titleBn: 'ইংরেজি জার্নাল, ৩০ দিনের চ্যালেঞ্জ ও ভিডিও ডায়েরি', focusSkill: 'Speaking', subtopics: ['English Journal', '30-Day Speaking Challenge', 'Video Diary', 'Peer Conversation', 'Final Fluency Assessment'] },
            ],
          },
        ],
      },
      {
        id: 'm-7-4',
        code: '7.4',
        levelId: 7,
        title: 'Real-World Projects',
        titleBn: 'বাস্তব জীবনের প্রজেক্ট পোর্টফোলিও',
        objective: 'Complete showcase projects spanning video introduction, storytelling, debate, emails, essays, and listening logs.',
        objectiveBn: 'ভিডিও পরিচয়, গল্প বলা, বিতর্ক, ইমেইল ও প্রবন্ধ পোর্টফোলিও এবং চূড়ান্ত প্রজেক্ট।',
        learningOutcomes: ['Assemble an end-to-end English proficiency and teaching portfolio'],
        units: [
          {
            title: 'Spoken Performance Projects',
            titleBn: 'কথ্য উপস্থাপনা প্রজেক্ট',
            lessons: [
              { title: 'Video Intro, Storytelling, Debate & Presentation', titleBn: 'ভিডিও পরিচয়, গল্প, বিতর্ক ও উপস্থাপনা', focusSkill: 'Speaking', subtopics: ['Self Introduction Video', 'Storytelling Performance', 'Debate', 'Presentation', 'Interview Simulation'] },
            ],
          },
          {
            title: 'Written & Analytical Portfolios',
            titleBn: 'লিখিত ও বিশ্লেষণাত্মক পোর্টফোলিও',
            lessons: [
              { title: 'Email/Essay Portfolios, Listening Log & Capstone', titleBn: 'ইমেইল/প্রবন্ধ পোর্টফোলিও ও চূড়ান্ত প্রজেক্ট', focusSkill: 'Writing', subtopics: ['Business Email Portfolio', 'Essay Portfolio', 'Reading & Analysis', 'Listening Log', 'Final Comprehensive Project'] },
            ],
          },
        ],
      },
      {
        id: 'm-7-5',
        code: '7.5',
        levelId: 7,
        title: 'Certification & Graduation',
        titleBn: 'সার্টিফিকেশন ও সমাবর্তন পরীক্ষা',
        objective: 'Complete full revisions across all five core domains and pass the final LinguaRise graduation examination.',
        objectiveBn: 'সব দক্ষতার পূর্ণ রিভিশন এবং চূড়ান্ত গ্র্যাজুয়েশন পরীক্ষায় উত্তীর্ণ হয়ে সার্টিফিকেট অর্জন।',
        learningOutcomes: ['Verify mastery across grammar, speaking, listening, reading, and writing to unlock the official one-page certificate'],
        units: [
          {
            title: 'Complete Mastery Revision',
            titleBn: 'পূর্ণাঙ্গ দক্ষতা পুনর্পাঠ',
            lessons: [
              { title: 'Grammar & Speaking Mastery Revision', titleBn: 'ব্যাকরণ ও স্পিকিং পূর্ণাঙ্গ রিভিশন', focusSkill: 'Grammar', subtopics: ['Grammar Mastery Revision', 'Speaking Mastery Revision'] },
              { title: 'Listening, Reading & Writing Revision', titleBn: 'শ্রবণ, পাঠ ও লিখন পূর্ণাঙ্গ রিভিশন', focusSkill: 'Reading', subtopics: ['Listening Mastery Revision', 'Reading Mastery Revision', 'Writing Mastery Revision'] },
            ],
          },
          {
            title: 'Final Examinations',
            titleBn: 'চূড়ান্ত পরীক্ষাসমূহ',
            lessons: [
              { title: 'Final Grammar, Speaking & Listening Tests', titleBn: 'চূড়ান্ত ব্যাকরণ, স্পিকিং ও লিসেনিং পরীক্ষা', focusSkill: 'Assessment', subtopics: ['Final Grammar Test', 'Final Speaking Test', 'Final Listening Test'] },
              { title: 'Final Reading/Writing & Course Assessment', titleBn: 'চূড়ান্ত রিডিং/রাইটিং ও কোর্স মূল্যায়ন', focusSkill: 'Assessment', subtopics: ['Final Reading & Writing Test', 'Final Course Assessment'] },
            ],
          },
        ],
      },
    ]),
  },
];
