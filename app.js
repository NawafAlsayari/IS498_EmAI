(function () {
  'use strict';

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  const STORE = {
    lang: 'wajd.lang',
    friendly: 'wajd.friendly',
    consent: 'wajd.consent',
    style: 'wajd.style',
    voice: 'wajd.voice',
    messages: 'wajd.messages'
  };

  const I18N = {
    en: {
      'app.title': 'Wajd — An emotionally intelligent assistant',
      'nav.home': 'Home',
      'nav.chat': 'Chat',
      'nav.dashboard': 'Dashboard',
      'nav.settings': 'Settings',
      'common.prototype': 'Prototype',
      'common.close': 'Close',
      'common.skip': 'Skip to content',
      'common.language': 'Language',
      'brand.home': 'Wajd, home',
      'nav.label': 'Primary',
      'home.eyebrow': 'IS498 · Graduation project',
      'home.title': 'A calmer way to be heard.',
      'home.lede': 'A bilingual assistant that reads the feeling behind your words and answers in a way that meets you there — in English or Arabic.',
      'home.cta': 'Start a conversation',
      'home.secondary': 'Operator dashboard',
      'home.note': 'Interactive prototype · sample data · no account required',
      'home.cardStatus': 'Ready',
      'home.cardCaption': 'The face reflects the emotion detected in your message, while the voice and mouth move with the reply.',
      'home.v1t': 'Reads the feeling',
      'home.v1d': 'Classifies text into six emotional states and shows the result in plain language, not model class numbers.',
      'home.v2t': 'Answers in your language',
      'home.v2d': 'Replies in Arabic or English, flips the layout direction automatically, and keeps the conversation in context.',
      'home.v3t': 'Speaks and moves with you',
      'home.v3d': 'Turns the reply into speech and synchronises the face and mouth with what is being said.',
      'chat.eyebrow': 'Conversation',
      'chat.title': 'A quiet space to talk.',
      'chat.panelLabel': 'Conversation',
      'chat.avatarLabel': 'Avatar',
      'chat.new': 'New conversation',
      'chat.you': 'You',
      'chat.assistant': 'Wajd',
      'chat.placeholder': 'Type what you are feeling…',
      'chat.send': 'Send',
      'chat.mic': 'Voice input',
      'chat.stop': 'Stop speech',
      'chat.voice': 'Voice reply',
      'chat.voiceHint': 'Read the reply aloud.',
      'chat.friendly': 'Friendly support',
      'chat.friendlyHint': 'A gentler, reassuring register.',
      'chat.detected': 'Detected emotion',
      'chat.ready': 'Ready',
      'chat.thinking': 'Thinking…',
      'chat.listening': 'Listening…',
      'chat.speaking': 'Speaking…',
      'chat.errorEmpty': 'Type a message before sending.',
      'chat.hint': 'Press Enter to send, Shift + Enter for a new line.',
      'chat.suggestLabel': 'Try one of these',
      'chat.suggest1': 'I am anxious about my final exams.',
      'chat.suggest2': 'I had a good day today.',
      'chat.suggest3': 'I feel alone this week.',
      'chat.greeting': 'Hello — I am Wajd. How are you feeling today?',
      'dash.eyebrow': 'For operators',
      'dash.title': 'Operator dashboard',
      'dash.today': 'Today',
      'dash.7': '7 days',
      'dash.30': '30 days',
      'dash.kpiConv': 'Conversations',
      'dash.kpiPos': 'Positive share',
      'dash.kpiAnx': 'Anxious share',
      'dash.inRange': 'In the selected range',
      'dash.distTitle': 'Emotion distribution',
      'dash.distNote': 'One conversation per bar',
      'dash.recentTitle': 'Recent conversations',
      'dash.sampleNote': 'Sample data for demonstration only.',
      'dash.empty': 'No conversations in this range.',
      'dash.lang': 'Language',
      'dash.turns': 'Turns',
      'dash.emotion': 'Emotion',
      'dash.time': 'When',
      'log.eyebrow': 'Conversation log',
      'log.subtitle': 'Anonymous session',
      'log.timeline': 'Emotion timeline',
      'log.transcript': 'Full transcript',
      'set.eyebrow': 'Preferences',
      'set.title': 'Settings',
      'set.langTitle': 'Language and region',
      'set.langDesc': 'The language drives the layout direction, the labels and the voice together.',
      'set.consentTitle': 'Save conversations',
      'set.consentDesc': 'When this is off, conversations are not kept after the session ends.',
      'set.consentOn': 'Saved',
      'set.consentOff': 'Not saved',
      'set.friendlyTitle': 'Friendly support',
      'set.friendlyDesc': 'A gentler, reassuring register for health-awareness and support programmes.',
      'set.friendlyOn': 'On',
      'set.friendlyOff': 'Off',
      'set.avatarTitle': 'Avatar appearance',
      'set.avatarDesc': 'The preview updates before you save.',
      'set.styleSage': 'Sage',
      'set.styleClay': 'Clay',
      'set.styleInk': 'Ink',
      'set.voiceTitle': 'Voice',
      'set.voiceDesc': 'Used to read Wajd’s replies aloud.',
      'set.voiceSoft': 'Soft',
      'set.voiceWarm': 'Warm',
      'set.voiceOff': 'Silent',
      'set.dataTitle': 'Data and privacy',
      'set.dataDesc': 'Deleting the conversation removes the messages stored in this browser.',
      'set.delete': 'Delete conversation data',
      'set.deleteHint': 'Confirmation is required before deletion.',
      'set.save': 'Save changes',
      'set.saved': 'Saved',
      'set.preview': 'Live preview',
      'set.previewNote': 'The preview changes before you save.',
      'dialog.title': 'Delete conversation data?',
      'dialog.body': 'The messages stored in this browser will be removed. This cannot be undone.',
      'dialog.cancel': 'Cancel',
      'dialog.confirm': 'Delete',
      'toast.saved': 'Settings saved.',
      'toast.deleted': 'Conversation data deleted.',
      'footer.project': 'Prototype for IS498 · An emotionally intelligent chatbot with an animated avatar',
      'footer.note': 'Sample data · no account required',
      'lang.en': 'English',
      'lang.ar': 'Arabic',
      'emotion.joy': 'Joy',
      'emotion.sadness': 'Sadness',
      'emotion.anxiety': 'Anxiety',
      'emotion.anger': 'Anger',
      'emotion.stress': 'Stress',
      'emotion.neutral': 'Neutral'
    },
    ar: {
      'app.title': 'وجد — مساعد عاطفي ذكي',
      'nav.home': 'الرئيسية',
      'nav.chat': 'المحادثة',
      'nav.dashboard': 'لوحة التحكم',
      'nav.settings': 'الإعدادات',
      'common.prototype': 'نموذج أولي',
      'common.close': 'إغلاق',
      'common.skip': 'انتقل إلى المحتوى',
      'common.language': 'اللغة',
      'brand.home': 'وجد، الصفحة الرئيسية',
      'nav.label': 'التنقل الرئيسي',
      'home.eyebrow': 'مشروع التخرج IS498',
      'home.title': 'طريقة أهدأ ليُسمع صوتك.',
      'home.lede': 'مساعد ثنائي اللغة يقرأ الشعور الكامن وراء كلماتك، ويجيب بطريقة تلقاك فيها — بالعربية أو الإنجليزية.',
      'home.cta': 'ابدأ محادثة',
      'home.secondary': 'لوحة المشغّل',
      'home.note': 'نموذج أولي تفاعلي · بيانات تجريبية · دون تسجيل',
      'home.cardStatus': 'جاهز',
      'home.cardCaption': 'يعكس الوجه الشعور المكتشف في رسالتك، بينما يتحرك الصوت والفم مع الرد.',
      'home.v1t': 'يقرأ الشعور',
      'home.v1d': 'يصنّف النص إلى ست حالات شعورية، ويعرض النتيجة بلغة واضحة بدل أرقام النموذج.',
      'home.v2t': 'يجيب بلغتك',
      'home.v2d': 'يرد بالعربية أو الإنجليزية، ويقلب اتجاه الصفحة تلقائياً، ويحافظ على سياق المحادثة.',
      'home.v3t': 'يتحدث ويتحرك معك',
      'home.v3d': 'يحوّل الرد إلى صوت، ويزامن تعبير الوجه والفم مع الكلام.',
      'chat.eyebrow': 'المحادثة',
      'chat.title': 'مساحة هادئة للحديث.',
      'chat.panelLabel': 'المحادثة',
      'chat.avatarLabel': 'الصورة الرمزية',
      'chat.new': 'محادثة جديدة',
      'chat.you': 'أنت',
      'chat.assistant': 'وجد',
      'chat.placeholder': 'اكتب ما تشعر به…',
      'chat.send': 'إرسال',
      'chat.mic': 'إدخال صوتي',
      'chat.stop': 'إيقاف الصوت',
      'chat.voice': 'الرد الصوتي',
      'chat.voiceHint': 'قراءة الرد بصوت مسموع.',
      'chat.friendly': 'دعم لطيف',
      'chat.friendlyHint': 'نبرة أهدأ وأكثر طمأنينة.',
      'chat.detected': 'الشعور المكتشف',
      'chat.ready': 'جاهز',
      'chat.thinking': 'يفكّر…',
      'chat.listening': 'يستمع…',
      'chat.speaking': 'يتحدث…',
      'chat.errorEmpty': 'اكتب رسالة قبل الإرسال.',
      'chat.hint': 'اضغط Enter للإرسال، وShift+Enter لسطر جديد.',
      'chat.suggestLabel': 'جرّب واحدة من هذه',
      'chat.suggest1': 'أنا قلق بشأن اختباراتي النهائية.',
      'chat.suggest2': 'كان يومي جيداً اليوم.',
      'chat.suggest3': 'أشعر بالوحدة هذا الأسبوع.',
      'chat.greeting': 'مرحباً، أنا وجد. كيف تشعر اليوم؟',
      'dash.eyebrow': 'للمشغّلين',
      'dash.title': 'لوحة المشغّل',
      'dash.today': 'اليوم',
      'dash.7': '٧ أيام',
      'dash.30': '٣٠ يوماً',
      'dash.kpiConv': 'المحادثات',
      'dash.kpiPos': 'نسبة الإيجابية',
      'dash.kpiAnx': 'نسبة القلق',
      'dash.inRange': 'ضمن النطاق المحدد',
      'dash.distTitle': 'توزيع المشاعر',
      'dash.distNote': 'محادثة واحدة لكل شريط.',
      'dash.recentTitle': 'أحدث المحادثات',
      'dash.sampleNote': 'بيانات تجريبية للعرض فقط.',
      'dash.empty': 'لا توجد محادثات في هذا النطاق.',
      'dash.lang': 'اللغة',
      'dash.turns': 'الأدوار',
      'dash.emotion': 'الشعور',
      'dash.time': 'الوقت',
      'log.eyebrow': 'سجل المحادثة',
      'log.subtitle': 'جلسة مجهولة الهوية',
      'log.timeline': 'الخط الزمني للمشاعر',
      'log.transcript': 'النص الكامل',
      'set.eyebrow': 'التفضيلات',
      'set.title': 'الإعدادات',
      'set.langTitle': 'اللغة والمنطقة',
      'set.langDesc': 'تغيّر اللغة اتجاه الصفحة والنصوص والصوت معاً.',
      'set.consentTitle': 'حفظ المحادثات',
      'set.consentDesc': 'عند الإيقاف، لا تُحفظ المحادثات بعد انتهاء الجلسة.',
      'set.consentOn': 'محفوظة',
      'set.consentOff': 'غير محفوظة',
      'set.friendlyTitle': 'وضع الدعم اللطيف',
      'set.friendlyDesc': 'نبرة أهدأ وأكثر طمأنينة، مناسبة لبرامج التوعية الصحية.',
      'set.friendlyOn': 'مفعّل',
      'set.friendlyOff': 'متوقف',
      'set.avatarTitle': 'مظهر الصورة الرمزية',
      'set.avatarDesc': 'يظهر التأثير مباشرة في المعاينة.',
      'set.styleSage': 'أخضر هادئ',
      'set.styleClay': 'طيني دافئ',
      'set.styleInk': 'حبري',
      'set.voiceTitle': 'الصوت',
      'set.voiceDesc': 'يُستخدم لقراءة ردود وجد.',
      'set.voiceSoft': 'ناعم',
      'set.voiceWarm': 'دافئ',
      'set.voiceOff': 'صامت',
      'set.dataTitle': 'البيانات والخصوصية',
      'set.dataDesc': 'حذف المحادثة يزيل الرسائل المحفوظة في هذا المتصفح.',
      'set.delete': 'حذف بيانات المحادثة',
      'set.deleteHint': 'يُطلب التأكيد قبل الحذف.',
      'set.save': 'حفظ التغييرات',
      'set.saved': 'محفوظ',
      'set.preview': 'معاينة مباشرة',
      'set.previewNote': 'تتغير المعاينة قبل الحفظ.',
      'dialog.title': 'حذف بيانات المحادثة؟',
      'dialog.body': 'ستُحذف الرسائل المحفوظة في هذا المتصفح. لا يمكن التراجع عن هذا الإجراء.',
      'dialog.cancel': 'إلغاء',
      'dialog.confirm': 'حذف',
      'toast.saved': 'تم حفظ الإعدادات.',
      'toast.deleted': 'تم حذف بيانات المحادثة.',
      'footer.project': 'نموذج أولي لمقرر IS498 · روبوت محادثة عاطفي بصورة رمزية متحركة',
      'footer.note': 'بيانات تجريبية · دون تسجيل',
      'lang.en': 'الإنجليزية',
      'lang.ar': 'العربية',
      'emotion.joy': 'فرح',
      'emotion.sadness': 'حزن',
      'emotion.anxiety': 'قلق',
      'emotion.anger': 'غضب',
      'emotion.stress': 'ضغط',
      'emotion.neutral': 'محايد'
    }
  };

  const EMOTIONS = ['joy', 'sadness', 'anxiety', 'anger', 'stress', 'neutral'];

  const EMOTION_COLORS = {
    joy: '#B07A1E',
    sadness: '#3F5E7A',
    anxiety: '#6F5A86',
    anger: '#A34A34',
    stress: '#8A6A3A',
    neutral: '#6E695D'
  };

  const LEXICON = {
    joy: {
      en: ['happy', 'glad', 'great', 'good', 'love', 'excited', 'wonderful', 'amazing', 'thank', 'thanks', 'relieved', 'proud', 'hopeful', 'enjoy', 'passed', 'better', 'calm', 'safe'],
      ar: ['سعيد', 'مبسوط', 'فرح', 'رائع', 'ممتاز', 'شكرا', 'شكراً', 'الحمد', 'مرتاح', 'فخور', 'أمل', 'أحب', 'تحسن', 'بخير', 'آمن']
    },
    sadness: {
      en: ['sad', 'down', 'depressed', 'lonely', 'cry', 'crying', 'unhappy', 'hopeless', 'miss', 'empty', 'hurt', 'broken', 'low', 'grief', 'lost', 'alone'],
      ar: ['حزين', 'حزينة', 'زعلان', 'تعبان', 'وحيد', 'وحيدة', 'أبكي', 'بكاء', 'مكتئب', 'فقدت', 'ضايق', 'منخفض']
    },
    anxiety: {
      en: ['anxious', 'worried', 'nervous', 'scared', 'afraid', 'panic', 'uneasy', 'fear', 'overwhelmed', 'dread', 'exam', 'deadline'],
      ar: ['قلق', 'قلقة', 'خايف', 'خائف', 'متوتر', 'متوترة', 'توتر', 'خوف', 'رعب', 'مضطرب', 'اختبار', 'اختبارات']
    },
    anger: {
      en: ['angry', 'mad', 'furious', 'annoyed', 'hate', 'frustrated', 'unfair', 'rage', 'irritated', 'upset'],
      ar: ['غاضب', 'غاضبة', 'معصب', 'كره', 'ظلم', 'جنون', 'غضب', 'مضايق', 'محبط']
    },
    stress: {
      en: ['stressed', 'stress', 'pressure', 'busy', 'exhausted', 'burnout', 'workload', 'tired', 'overworked', 'deadlines'],
      ar: ['ضغط', 'مضغوط', 'متعب', 'مرهق', 'ضغوط', 'دراسة', 'عمل', 'إرهاق', 'مشغول']
    }
  };

  const REPLIES = {
    en: {
      joy: [
        'That is worth staying with for a moment. What made today feel that way?',
        'Good to hear. Tell me what is behind it — I would like to hear the whole story.',
        'I am glad something went well. Which part of it mattered most to you?'
      ],
      sadness: [
        'I am sorry you are carrying that. You do not have to explain it all at once — what would be easiest to say first?',
        'That sounds heavy. Take your time; I am listening.',
        'Thank you for telling me. What has this week been like for you?'
      ],
      anxiety: [
        'That sounds like a lot to hold. Let us take it one piece at a time — what is worrying you most right now?',
        'Anxiety makes everything feel louder than it is. What is the part we can start with together?',
        'I hear the worry. Is there one thing you can control today, even a small one?'
      ],
      anger: [
        'It makes sense that you are frustrated. I am listening — what happened?',
        'That sounds unfair. Tell me what set it off.',
        'Anger usually points at something that matters. What matters most here?'
      ],
      stress: [
        'That sounds exhausting. Let us slow it down: what is the one thing due soonest?',
        'Pressure builds when everything arrives at once. What could wait until tomorrow?',
        'You are carrying a lot. Which task would make the week lighter if it were done?'
      ],
      neutral: [
        'I am here. What would you like to talk through?',
        'Take your time. What is on your mind right now?',
        'Tell me a little more, and we will take it from there.'
      ]
    },
    ar: {
      joy: [
        'هذا يستحق التوقف عنده. ما الذي جعل يومك بهذا الشكل؟',
        'يسعدني سماع ذلك. أخبرني بالمزيد عمّا حدث.',
        'كم هو جميل. أي جزء من هذا اليوم كان الأهم بالنسبة لك؟'
      ],
      sadness: [
        'آسف لأنك تحمل هذا. لا يجب أن تشرح كل شيء دفعة واحدة — ما أسهل شيء يمكن أن تبدأ به؟',
        'أسمعك. خذ وقتك، وأخبرني بما يثقل صدرك.',
        'شكراً لثقتك. كيف كان هذا الأسبوع بالنسبة لك؟'
      ],
      anxiety: [
        'يبدو أن هذا كثير لتحمله. لنأخذها خطوة بخطوة — ما أكثر ما يقلقك الآن؟',
        'القلق يجعل كل شيء يبدو أعظم مما هو عليه. ما الجزء الذي يمكن أن نبدأ به معاً؟',
        'أسمع القلق في كلامك. هل هناك شيء واحد يمكنك التحكم فيه اليوم؟'
      ],
      anger: [
        'من الطبيعي أن تشعر بالغضب. أنا أسمعك — ماذا حدث؟',
        'هذا يبدو غير عادل. أخبرني بما أزعجك.',
        'الغضب يشير عادة إلى شيء مهم. ما الأهم بالنسبة لك هنا؟'
      ],
      stress: [
        'يبدو أن هذا مرهق. لنبطئ قليلاً: ما أول شيء موعد تسليمه؟',
        'الضغط يتراكم عندما نحمل كل شيء معاً. ما الشيء الذي يمكن تأجيله قليلاً؟',
        'أنت تحمل الكثير. أي مهمة ستجعل أسبوعك أخف إن أنجزتها؟'
      ],
      neutral: [
        'أنا هنا. ما الذي تود أن نتحدث عنه؟',
        'خذ وقتك. بماذا تفكر الآن؟',
        'أخبرني بالمزيد، وسنأخذها من هناك.'
      ]
    }
  };

  const FRIENDLY_PREFIX = {
    en: 'I am right here with you. ',
    ar: 'أنا معك هنا. '
  };

  const DEMO_PHRASES = {
    en: ['I am anxious about my final exams.', 'I had a really good day today.', 'I feel alone this week.'],
    ar: ['أنا قلق بشأن اختباراتي النهائية.', 'كان يومي جيداً اليوم.', 'أشعر بالوحدة هذا الأسبوع.']
  };

  const MOUTH = {
    neutral: 'M100 150 C110 156 130 156 140 150',
    joy: 'M98 148 C108 168 132 168 142 148',
    sadness: 'M100 158 C110 148 130 148 140 158',
    anxiety: 'M106 152 C112 156 128 156 134 152',
    anger: 'M102 154 L138 154',
    stress: 'M100 154 C106 148 112 154 118 154 C124 154 130 148 136 154'
  };

  const SNIPPETS = {
    joy: {
      en: 'I passed the quiz I was worried about.',
      ar: 'نجحت في الاختبار الذي كنت أقلق منه.'
    },
    sadness: {
      en: 'I have been feeling low since the weekend.',
      ar: 'أشعر بانخفاض منذ نهاية الأسبوع.'
    },
    anxiety: {
      en: 'My thesis deadline is getting close.',
      ar: 'موعد تسليم البحث يقترب.'
    },
    anger: {
      en: 'The group never answers my messages.',
      ar: 'المجموعة لا ترد على رسائلي أبداً.'
    },
    stress: {
      en: 'Three assignments are due on Sunday.',
      ar: 'لدي ثلاثة واجبات يوم الأحد.'
    },
    neutral: {
      en: 'How do I book an advising appointment?',
      ar: 'كيف أحجز موعداً مع المرشد؟'
    }
  };

  const AVATAR_SVG = `
<svg class="avatar mood-neutral" viewBox="0 0 240 240" role="img" aria-label="Animated avatar">
  <g class="avatar-breathe">
    <circle class="halo" cx="120" cy="120" r="106"/>
    <circle class="halo-dash" cx="120" cy="120" r="96"/>
    <path class="shoulders" d="M34 232c4-42 42-62 86-62s82 20 86 62Z"/>
    <path class="neck" d="M104 150h32v28h-32z"/>
    <ellipse class="head" cx="120" cy="108" rx="66" ry="72"/>
    <path class="hair" d="M54 102c0-40 30-64 66-64s66 24 66 64c-8-16-18-26-30-30-10 10-24 14-36 14s-26-4-36-14c-12 4-22 14-30 30Z"/>
    <g class="brow"><path d="M78 90c8-6 18-6 26 0"/></g>
    <g class="brow"><path d="M136 90c8-6 18-6 26 0"/></g>
    <g class="eye"><ellipse cx="92" cy="106" rx="13" ry="11"/><circle class="pupil" cx="92" cy="106" r="5"/></g>
    <g class="eye"><ellipse cx="148" cy="106" rx="13" ry="11"/><circle class="pupil" cx="148" cy="106" r="5"/></g>
    <g class="cheek"><ellipse cx="76" cy="128" rx="13" ry="7"/></g>
    <g class="cheek"><ellipse cx="164" cy="128" rx="13" ry="7"/></g>
    <path class="nose" d="M120 110v14c0 5 3 7 8 7"/>
    <g class="mouth-group"><path class="mouth" d="M100 150 C110 156 130 156 140 150"/></g>
  </g>
</svg>`;

  function readStore(key) {
    try { return localStorage.getItem(key); } catch (err) { return null; }
  }

  const state = {
    lang: readStore(STORE.lang) === 'ar' ? 'ar' : 'en',
    friendly: readStore(STORE.friendly) === 'true',
    consent: readStore(STORE.consent) !== 'false',
    style: ['sage', 'clay', 'ink'].includes(readStore(STORE.style)) ? readStore(STORE.style) : 'sage',
    voice: ['soft', 'warm', 'off'].includes(readStore(STORE.voice)) ? readStore(STORE.voice) : 'soft',
    range: '7',
    messages: [],
    pending: false,
    chatStatus: 'ready'
  };

  let speechTimer = null;
  let listenTimer = null;
  let toastTimer = null;
  let replyTimer = null;

  function t(key) {
    const dict = I18N[state.lang] || I18N.en;
    return dict[key] || I18N.en[key] || key;
  }

  function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, function (ch) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch];
    });
  }

  function chip(emotion, confidence) {
    const color = EMOTION_COLORS[emotion] || EMOTION_COLORS.neutral;
    const pct = typeof confidence === 'number' ? ' · ' + Math.round(confidence * 100) + '%' : '';
    return '<span class="chip" style="--e:' + color + '"><span class="dot"></span>' + t('emotion.' + emotion) + pct + '</span>';
  }

  function greeting() {
    return { role: 'bot', text: t('chat.greeting'), emotion: 'neutral', confidence: null };
  }

  function loadMessages() {
    if (!state.consent) { state.messages = [greeting()]; return; }
    try {
      const raw = localStorage.getItem(STORE.messages);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed) && parsed.length) {
          state.messages = parsed;
          return;
        }
      }
    } catch (err) { /* ignore corrupt storage */ }
    state.messages = [greeting()];
  }

  function saveMessages() {
    try {
      if (!state.consent) {
        localStorage.removeItem(STORE.messages);
        return;
      }
      localStorage.setItem(STORE.messages, JSON.stringify(state.messages));
    } catch (err) { /* storage may be unavailable */ }
  }

  function persistAll() {
    try {
      localStorage.setItem(STORE.lang, state.lang);
      localStorage.setItem(STORE.friendly, String(state.friendly));
      localStorage.setItem(STORE.consent, String(state.consent));
      localStorage.setItem(STORE.style, state.style);
      localStorage.setItem(STORE.voice, state.voice);
      saveMessages();
    } catch (err) { /* storage may be unavailable */ }
  }

  function cancelPendingReply() {
    const wasPending = state.pending;
    if (replyTimer) { clearTimeout(replyTimer); replyTimer = null; }
    state.pending = false;
    const typing = $('#typing');
    if (typing) typing.hidden = true;
    if (wasPending) setChatStatus('ready');
  }

  function injectAvatars() {
    $$('.avatar-slot').forEach(function (slot) {
      slot.innerHTML = AVATAR_SVG;
    });
  }

  function setAvatarMood(emotion) {
    const key = EMOTIONS.indexOf(emotion) !== -1 ? emotion : 'neutral';
    $$('.avatar').forEach(function (avatar) {
      EMOTIONS.forEach(function (name) { avatar.classList.remove('mood-' + name); });
      avatar.classList.add('mood-' + key);
      const mouth = avatar.querySelector('.mouth');
      if (mouth) mouth.setAttribute('d', MOUTH[key]);
      avatar.setAttribute('aria-label', state.lang === 'ar'
        ? 'صورة رمزية بتعبير ' + t('emotion.' + key)
        : 'Avatar with a ' + t('emotion.' + key).toLowerCase() + ' expression');
    });
  }

  function applyMoodFromHistory() {
    let last = null;
    for (let i = state.messages.length - 1; i >= 0; i -= 1) {
      if (state.messages[i].role === 'user') { last = state.messages[i]; break; }
    }
    setAvatarMood(last ? last.emotion : 'neutral');
    renderEmotionBadge();
  }

  function renderEmotionBadge() {
    const el = $('#emotion-value');
    if (!el) return;
    let last = null;
    for (let i = state.messages.length - 1; i >= 0; i -= 1) {
      if (state.messages[i].role === 'user') { last = state.messages[i]; break; }
    }
    if (last) {
      el.innerHTML = '<span class="dot" style="--e:' + EMOTION_COLORS[last.emotion] + '"></span><span>' +
        t('emotion.' + last.emotion) + ' · ' + Math.round(last.confidence * 100) + '%</span>';
    } else {
      el.innerHTML = '<span class="dot" style="--e:' + EMOTION_COLORS.neutral + '"></span><span>' + t('emotion.neutral') + '</span>';
    }
  }

  function setChatStatus(kind) {
    state.chatStatus = kind;
    const label = $('#avatar-status');
    if (label) label.textContent = t('chat.' + kind);
    const dot = $('#chat-status-dot');
    if (dot) dot.className = 'status-dot dot-' + kind;
  }

  function setSpeaking(on) {
    $$('.avatar').forEach(function (avatar) { avatar.classList.toggle('is-speaking', on); });
    const stop = $('#stop-speech');
    if (stop) stop.hidden = !on;
    if (on) {
      setChatStatus('speaking');
    } else if (state.chatStatus === 'speaking') {
      setChatStatus('ready');
    }
  }

  function speak(text) {
    if (!('speechSynthesis' in window) || typeof window.SpeechSynthesisUtterance !== 'function') {
      simulateSpeech(text);
      return;
    }
    try { window.speechSynthesis.cancel(); } catch (err) { /* ignore */ }
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = state.lang === 'ar' ? 'ar-SA' : 'en-US';
    utter.rate = state.voice === 'warm' ? 0.92 : 1;
    utter.pitch = state.voice === 'warm' ? 0.96 : 1.03;
    const voices = window.speechSynthesis.getVoices();
    const prefix = state.lang === 'ar' ? 'ar' : 'en';
    const match = voices.find(function (voice) {
      return (voice.lang || '').toLowerCase().indexOf(prefix) === 0;
    });
    if (match) utter.voice = match;
    utter.onstart = function () { setSpeaking(true); };
    utter.onend = function () { clearTimeout(speechTimer); setSpeaking(false); };
    utter.onerror = function (event) {
      if (event && (event.error === 'canceled' || event.error === 'interrupted')) return;
      simulateSpeech(text);
    };
    try {
      window.speechSynthesis.speak(utter);
      clearTimeout(speechTimer);
      speechTimer = setTimeout(function () { setSpeaking(false); }, 20000);
    } catch (err) {
      simulateSpeech(text);
    }
  }

  function simulateSpeech(text) {
    setSpeaking(true);
    clearTimeout(speechTimer);
    const words = String(text).split(/\s+/).filter(Boolean).length;
    const ms = Math.min(9000, Math.max(1800, words * 260));
    speechTimer = setTimeout(function () { setSpeaking(false); }, ms);
  }

  function stopSpeech() {
    try {
      if ('speechSynthesis' in window) window.speechSynthesis.cancel();
    } catch (err) { /* ignore */ }
    clearTimeout(speechTimer);
    if (state.chatStatus === 'speaking') setSpeaking(false);
  }

  function autoGrow() {
    const el = $('#message-input');
    if (!el) return;
    el.style.height = 'auto';
    el.style.height = Math.min(el.scrollHeight, 140) + 'px';
  }

  function scrollBottom() {
    const scroller = $('#messages-scroll');
    if (!scroller) return;
    requestAnimationFrame(function () { scroller.scrollTop = scroller.scrollHeight; });
  }

  function showInputError(message) {
    const error = $('#input-error');
    const input = $('#message-input');
    if (error) {
      error.textContent = message;
      error.hidden = false;
    }
    if (input) input.setAttribute('aria-invalid', 'true');
  }

  function clearInputError() {
    const error = $('#input-error');
    const input = $('#message-input');
    if (error) {
      error.textContent = '';
      error.hidden = true;
    }
    if (input) input.removeAttribute('aria-invalid');
  }

  function renderChat() {
    const list = $('#message-list');
    if (!list) return;
    list.innerHTML = state.messages.map(function (message) {
      if (message.role === 'user') {
        return '<div class="msg msg-user">' +
          '<div class="msg-meta"><span>' + t('chat.you') + '</span>' + chip(message.emotion, message.confidence) + '</div>' +
          '<div class="bubble"><p>' + escapeHtml(message.text) + '</p></div>' +
        '</div>';
      }
      return '<div class="msg msg-bot">' +
        '<div class="msg-meta"><span>' + t('chat.assistant') + '</span></div>' +
        '<p class="bot-text">' + escapeHtml(message.text) + '</p>' +
      '</div>';
    }).join('');
    const suggestions = $('#suggestions');
    if (suggestions) {
      suggestions.hidden = state.messages.some(function (message) { return message.role === 'user'; });
    }
    scrollBottom();
  }

  function announce(text) {
    const el = $('#chat-announcer');
    if (!el) return;
    el.textContent = '';
    setTimeout(function () { el.textContent = text; }, 60);
  }

  function detectEmotion(text) {
    const lower = String(text).toLowerCase();
    let best = 'neutral';
    let bestScore = 0;
    EMOTIONS.forEach(function (emotion) {
      if (emotion === 'neutral') return;
      const words = LEXICON[emotion].en.concat(LEXICON[emotion].ar);
      let score = 0;
      words.forEach(function (word) {
        if (lower.indexOf(word) !== -1) score += 1;
      });
      if (score > bestScore) {
        bestScore = score;
        best = emotion;
      }
    });
    const words = String(text).trim().split(/\s+/).filter(Boolean).length;
    const confidence = bestScore === 0
      ? 0.62
      : Math.min(0.94, 0.6 + bestScore * 0.08 + Math.min(words, 10) * 0.01);
    return { emotion: best, confidence: confidence };
  }

  function generateReply(emotion, lang, friendly) {
    const dictionary = REPLIES[lang] || REPLIES.en;
    const pool = dictionary[emotion] || dictionary.neutral;
    let reply = pool[Math.floor(Math.random() * pool.length)];
    if (friendly) reply = FRIENDLY_PREFIX[lang] + reply;
    return reply;
  }

  function sendMessage() {
    if (state.pending) return;
    const input = $('#message-input');
    if (!input) return;
    const text = input.value.trim();
    if (!text) {
      showInputError(t('chat.errorEmpty'));
      input.focus();
      return;
    }
    clearInputError();
    stopSpeech();
    clearTimeout(listenTimer);
    const mic = $('#mic-btn');
    if (mic) mic.setAttribute('aria-pressed', 'false');
    const detected = detectEmotion(text);
    state.messages.push({ role: 'user', text: text, emotion: detected.emotion, confidence: detected.confidence });
    input.value = '';
    autoGrow();
    renderChat();
    saveMessages();
    setAvatarMood(detected.emotion);
    renderEmotionBadge();
    setChatStatus('thinking');
    state.pending = true;
    const typing = $('#typing');
    if (typing) typing.hidden = false;
    scrollBottom();

    const reply = generateReply(detected.emotion, state.lang, state.friendly);
    replyTimer = window.setTimeout(function () {
      replyTimer = null;
      if (typing) typing.hidden = true;
      state.pending = false;
      state.messages.push({ role: 'bot', text: reply, emotion: detected.emotion, confidence: null });
      renderChat();
      saveMessages();
      setChatStatus('ready');
      announce(t('chat.assistant') + ': ' + reply);
      if (state.voice !== 'off') speak(reply);
    }, 900 + Math.random() * 500);
  }

  function resetConversation() {
    stopSpeech();
    clearTimeout(listenTimer);
    cancelPendingReply();
    const mic = $('#mic-btn');
    if (mic) mic.setAttribute('aria-pressed', 'false');
    state.messages = [greeting()];
    saveMessages();
    renderChat();
    saveMessages();
    renderChat();
    setAvatarMood('neutral');
    renderEmotionBadge();
    setChatStatus('ready');
    const input = $('#message-input');
    if (input) {
      input.value = '';
      input.focus();
    }
    autoGrow();
    clearInputError();
  }

  function timeAgo(minutes) {
    try {
      const rtf = new Intl.RelativeTimeFormat(state.lang, { numeric: 'auto' });
      if (minutes < 60) return rtf.format(-Math.max(1, Math.round(minutes)), 'minute');
      if (minutes < 1440) return rtf.format(-Math.max(1, Math.round(minutes / 60)), 'hour');
      return rtf.format(-Math.max(1, Math.round(minutes / 1440)), 'day');
    } catch (err) {
      if (minutes < 60) return Math.max(1, Math.round(minutes)) + 'm';
      if (minutes < 1440) return Math.max(1, Math.round(minutes / 60)) + 'h';
      return Math.max(1, Math.round(minutes / 1440)) + 'd';
    }
  }

  const WEIGHTED = [
    'joy', 'joy', 'joy', 'joy', 'joy', 'joy', 'joy', 'joy', 'joy', 'joy',
    'sadness', 'sadness', 'sadness', 'sadness', 'sadness', 'sadness',
    'anxiety', 'anxiety', 'anxiety', 'anxiety', 'anxiety', 'anxiety', 'anxiety',
    'anger', 'anger', 'anger',
    'stress', 'stress', 'stress', 'stress', 'stress', 'stress',
    'neutral', 'neutral', 'neutral', 'neutral'
  ];

  const SEED = Array.from({ length: 36 }, function (_, index) {
    const dayOffset = index < 6 ? 0 : index < 18 ? 1 + (index % 6) : 7 + ((index * 5) % 23);
    const minutesAgo = dayOffset === 0 ? 12 + index * 6 : dayOffset * 1440 + (index % 8) * 40;
    const lang = index % 3 === 0 ? 'ar' : 'en';
    const emotion = WEIGHTED[(index * 7) % WEIGHTED.length];
    return {
      id: 'c' + (index + 1),
      who: 'Student ' + (2041 + ((index * 37) % 400)),
      lang: lang,
      emotion: emotion,
      minutesAgo: minutesAgo,
      turns: 3 + (index % 4),
      snippet: SNIPPETS[emotion][lang]
    };
  });

  function renderDashboard() {
    const days = Number(state.range);
    const filtered = days === 0
      ? SEED.filter(function (item) { return item.minutesAgo < 1440; })
      : SEED.filter(function (item) { return item.minutesAgo < days * 1440; });
    const total = filtered.length;
    const positive = filtered.filter(function (item) { return item.emotion === 'joy'; }).length;
    const anxious = filtered.filter(function (item) { return item.emotion === 'anxiety'; }).length;

    const conv = $('#kpi-conv');
    if (conv) conv.textContent = String(total);
    const pos = $('#kpi-pos');
    if (pos) pos.textContent = total ? Math.round((positive / total) * 100) + '%' : '0%';
    const anx = $('#kpi-anx');
    if (anx) anx.textContent = total ? Math.round((anxious / total) * 100) + '%' : '0%';

    const distribution = EMOTIONS.map(function (emotion) {
      return { emotion: emotion, count: filtered.filter(function (item) { return item.emotion === emotion; }).length };
    });
    const max = Math.max.apply(null, [1].concat(distribution.map(function (item) { return item.count; })));

    const bars = $('#emotion-bars');
    if (bars) {
      bars.innerHTML = distribution.map(function (item) {
        return '<div class="bar-row">' +
          '<span class="bar-label">' + t('emotion.' + item.emotion) + '</span>' +
          '<span class="bar-track"><span class="bar-fill" style="--e:' + EMOTION_COLORS[item.emotion] +
            ';width:' + ((item.count / max) * 100) + '%"></span></span>' +
          '<span class="bar-count">' + item.count + '</span>' +
        '</div>';
      }).join('');
    }

    const table = $('#chart-table');
    if (table) {
      table.innerHTML = '<table class="sr-only"><caption>' + t('dash.distTitle') + '</caption><thead><tr><th>' +
        t('dash.emotion') + '</th><th>' + t('dash.kpiConv') + '</th></tr></thead><tbody>' +
        distribution.map(function (item) {
          return '<tr><td>' + t('emotion.' + item.emotion) + '</td><td>' + item.count + '</td></tr>';
        }).join('') + '</tbody></table>';
    }

    const recent = filtered.slice().sort(function (a, b) { return a.minutesAgo - b.minutesAgo; }).slice(0, 6);
    const list = $('#recent-list');
    if (list) {
      list.innerHTML = recent.length ? recent.map(function (item) {
        return '<li><button type="button" class="recent-row" data-log="' + item.id + '">' +
          '<span class="recent-main"><span class="recent-who">' + escapeHtml(item.who) + '</span>' +
          '<span class="recent-snippet">' + escapeHtml(item.snippet) + '</span></span>' +
          '<span class="recent-meta">' + chip(item.emotion) +
          '<span class="recent-time">' + timeAgo(item.minutesAgo) + '</span></span>' +
        '</button></li>';
      }).join('') : '<li class="recent-empty">' + t('dash.empty') + '</li>';
    }
  }

  function openLog(id) {
    const conversation = SEED.find(function (item) { return item.id === id; });
    if (!conversation) return;
    const transcript = [
      { role: 'user', text: conversation.snippet, emotion: conversation.emotion },
      { role: 'bot', text: generateReply(conversation.emotion, conversation.lang, false), emotion: 'neutral' },
      { role: 'user', text: conversation.lang === 'ar' ? 'شكراً، هذا يساعد.' : 'Thank you, that helps.', emotion: 'joy' },
      { role: 'bot', text: conversation.lang === 'ar' ? 'أنا هنا إن أردت المتابعة.' : 'I am here if you would like to keep going.', emotion: 'neutral' }
    ];
    const title = $('#log-dialog-title');
    if (title) title.textContent = conversation.who;
    const body = $('#log-body');
    if (body) {
      body.innerHTML = '<p class="page-sub">' + t('log.subtitle') + ' · ' + timeAgo(conversation.minutesAgo) + '</p>' +
        '<div class="log-meta">' +
          '<div><span class="meta-label">' + t('dash.lang') + '</span><span class="meta-value">' +
            (conversation.lang === 'ar' ? t('lang.ar') : t('lang.en')) + '</span></div>' +
          '<div><span class="meta-label">' + t('dash.turns') + '</span><span class="meta-value">' + conversation.turns + '</span></div>' +
          '<div><span class="meta-label">' + t('dash.emotion') + '</span><span class="meta-value">' +
            t('emotion.' + conversation.emotion) + '</span></div>' +
          '<div><span class="meta-label">' + t('dash.time') + '</span><span class="meta-value">' +
            timeAgo(conversation.minutesAgo) + '</span></div>' +
        '</div>' +
        '<h3 style="font-size:.9rem;margin:20px 0 4px;">' + t('log.timeline') + '</h3>' +
        '<div class="timeline">' + transcript.map(function (message) { return chip(message.emotion); }).join('') + '</div>' +
        '<h3 style="font-size:.9rem;margin:8px 0 4px;">' + t('log.transcript') + '</h3>' +
        '<div class="log-transcript">' + transcript.map(function (message) {
          return '<div class="log-msg log-msg--' + message.role + '"><span class="log-who">' +
            (message.role === 'user' ? t('chat.you') : t('chat.assistant')) + '</span><p>' +
            escapeHtml(message.text) + '</p></div>';
        }).join('') + '</div>';
    }
    const dialog = $('#log-dialog');
    if (dialog) dialog.showModal();
  }

  function toast(message) {
    const el = $('#toast');
    if (!el) return;
    el.textContent = message;
    el.classList.add('is-on');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.classList.remove('is-on'); }, 2600);
  }

  function syncControls() {
    document.documentElement.dataset.avatarStyle = state.style;
    $$('[data-lang]').forEach(function (button) {
      button.setAttribute('aria-pressed', String(button.dataset.lang === state.lang));
    });
    $$('[data-range]').forEach(function (button) {
      button.setAttribute('aria-pressed', String(Number(button.dataset.range) === Number(state.range)));
    });
    $$('[data-style]').forEach(function (button) {
      button.setAttribute('aria-pressed', String(button.dataset.style === state.style));
    });
    const friendly = $('#friendly-toggle');
    if (friendly) friendly.checked = state.friendly;
    const friendlySettings = $('#friendly-toggle-settings');
    if (friendlySettings) friendlySettings.checked = state.friendly;
    const consent = $('#consent-toggle');
    if (consent) consent.checked = state.consent;
    const voice = $('#voice-toggle');
    if (voice) voice.checked = state.voice !== 'off';
    const select = $('#voice-select');
    if (select) select.value = state.voice;
    const consentState = $('#consent-state');
    if (consentState) consentState.textContent = state.consent ? t('set.consentOn') : t('set.consentOff');
    const friendlyState = $('#friendly-state');
    if (friendlyState) friendlyState.textContent = state.friendly ? t('set.friendlyOn') : t('set.friendlyOff');
  }

  function applyLang() {
    document.documentElement.lang = state.lang;
    document.documentElement.dir = state.lang === 'ar' ? 'rtl' : 'ltr';
    document.title = t('app.title');
    $$('[data-i18n]').forEach(function (el) {
      const value = t(el.dataset.i18n);
      if (value) el.textContent = value;
    });
    $$('[data-i18n-placeholder]').forEach(function (el) {
      el.setAttribute('placeholder', t(el.dataset.i18nPlaceholder));
    });
    $$('[data-i18n-aria]').forEach(function (el) {
      el.setAttribute('aria-label', t(el.dataset.i18nAria));
    });
    syncControls();
    renderEmotionBadge();
    setChatStatus(state.chatStatus);
  }

  function setLang(lang) {
    if (lang !== 'ar' && lang !== 'en') return;
    stopSpeech();
    cancelPendingReply();
    state.lang = lang;
    try { localStorage.setItem(STORE.lang, lang); } catch (err) { /* storage may be unavailable */ }
    if (!state.messages.some(function (message) { return message.role === 'user'; })) {
      state.messages = [greeting()];
      saveMessages();
    }
    clearInputError();
    const toastEl = $('#toast');
    if (toastEl) toastEl.classList.remove('is-on');
    applyLang();
    renderChat();
    renderDashboard();
    applyMoodFromHistory();
    const dialog = $('#log-dialog');
    if (dialog && dialog.open) dialog.close();
  }

  function route() {
    const name = (location.hash || '#/home').replace(/^#\/?/, '').split('/')[0];
    const screen = ['home', 'chat', 'dashboard', 'settings'].indexOf(name) !== -1 ? name : 'home';
    $$('.screen').forEach(function (section) {
      section.hidden = section.dataset.screen !== screen;
    });
    $$('[data-nav]').forEach(function (link) {
      if (link.dataset.nav === screen) link.setAttribute('aria-current', 'page');
      else link.removeAttribute('aria-current');
    });
    if (screen === 'chat') {
      renderChat();
      setChatStatus(state.chatStatus);
    }
    if (screen === 'dashboard') renderDashboard();
    if (screen === 'settings') syncControls();
    const heading = document.querySelector('#screen-' + screen + ' h1');
    if (heading) heading.focus({ preventScroll: true });
    window.scrollTo(0, 0);
  }

  function doDelete() {
    stopSpeech();
    clearTimeout(listenTimer);
    cancelPendingReply();
    const mic = $('#mic-btn');
    if (mic) mic.setAttribute('aria-pressed', 'false');
    state.messages = [greeting()];
    const input = $('#message-input');
    if (input) input.value = '';
    clearInputError();
    try { localStorage.removeItem(STORE.messages); } catch (err) { /* storage may be unavailable */ }
    renderChat();
    setAvatarMood('neutral');
    renderEmotionBadge();
    setChatStatus('ready');
    toast(t('toast.deleted'));
  }

  function bindEvents() {
    $$('[data-lang]').forEach(function (button) {
      button.addEventListener('click', function () { setLang(button.dataset.lang); });
    });

    $$('[data-range]').forEach(function (button) {
      button.addEventListener('click', function () {
        state.range = button.dataset.range;
        syncControls();
        renderDashboard();
      });
    });

    $$('[data-style]').forEach(function (button) {
      button.addEventListener('click', function () {
        state.style = button.dataset.style;
        persistAll();
        syncControls();
      });
    });

    function setFriendly(checked) {
      state.friendly = checked;
      persistAll();
      syncControls();
    }

    const friendly = $('#friendly-toggle');
    if (friendly) {
      friendly.addEventListener('change', function () { setFriendly(friendly.checked); });
    }
    const friendlySettings = $('#friendly-toggle-settings');
    if (friendlySettings) {
      friendlySettings.addEventListener('change', function () { setFriendly(friendlySettings.checked); });
    }

    const consent = $('#consent-toggle');
    if (consent) {
      consent.addEventListener('change', function () {
        state.consent = consent.checked;
        persistAll();
        syncControls();
        if (!state.consent) {
          try { localStorage.removeItem(STORE.messages); } catch (err) { /* storage may be unavailable */ }
        } else saveMessages();
      });
    }

    const voice = $('#voice-toggle');
    if (voice) {
      voice.addEventListener('change', function () {
        state.voice = voice.checked ? 'soft' : 'off';
        persistAll();
        syncControls();
        if (state.voice === 'off') stopSpeech();
      });
    }
    const voiceSelect = $('#voice-select');
    if (voiceSelect) {
      voiceSelect.addEventListener('change', function () {
        state.voice = voiceSelect.value;
        persistAll();
        syncControls();
        if (state.voice === 'off') stopSpeech();
      });
    }

    const save = $('#save-settings');
    if (save) {
      save.addEventListener('click', function () {
        persistAll();
        toast(t('toast.saved'));
      });
    }

    const newChat = $('#new-chat');
    if (newChat) newChat.addEventListener('click', resetConversation);

    const stop = $('#stop-speech');
    if (stop) stop.addEventListener('click', stopSpeech);

    const composer = $('#composer');
    if (composer) {
      composer.addEventListener('submit', function (event) {
        event.preventDefault();
        sendMessage();
      });
    }

    const input = $('#message-input');
    if (input) {
      input.addEventListener('keydown', function (event) {
        if (event.key === 'Enter' && !event.shiftKey) {
          event.preventDefault();
          sendMessage();
        }
      });
      input.addEventListener('input', function () {
        clearInputError();
        autoGrow();
      });
    }

    $$('[data-suggest]').forEach(function (button) {
      button.addEventListener('click', function () {
        const field = $('#message-input');
        if (!field) return;
        field.value = t(button.dataset.suggest);
        autoGrow();
        sendMessage();
      });
    });

    const mic = $('#mic-btn');
    if (mic) {
      mic.addEventListener('click', function () {
        if (state.pending) return;
        if (mic.getAttribute('aria-pressed') === 'true') {
          clearTimeout(listenTimer);
          mic.setAttribute('aria-pressed', 'false');
          setChatStatus('ready');
          return;
        }
        stopSpeech();
        mic.setAttribute('aria-pressed', 'true');
        setChatStatus('listening');
        const field = $('#message-input');
        listenTimer = window.setTimeout(function () {
          const phrases = DEMO_PHRASES[state.lang];
          if (field) {
            field.value = phrases[Math.floor(Math.random() * phrases.length)];
            autoGrow();
            field.focus();
          }
          mic.setAttribute('aria-pressed', 'false');
          setChatStatus('ready');
        }, 2100);
      });
    }

    const recent = $('#recent-list');
    if (recent) {
      recent.addEventListener('click', function (event) {
        const button = event.target.closest('[data-log]');
        if (button) openLog(button.dataset.log);
      });
    }

    const closeLog = $('#close-log');
    if (closeLog) closeLog.addEventListener('click', function () { $('#log-dialog').close(); });

    const logDialog = $('#log-dialog');
    if (logDialog) {
      logDialog.addEventListener('click', function (event) {
        if (event.target === logDialog) logDialog.close();
      });
    }

    const deleteButton = $('#delete-btn');
    const deleteDialog = $('#delete-dialog');
    if (deleteButton && deleteDialog) {
      deleteButton.addEventListener('click', function () {
        deleteDialog.returnValue = '';
        deleteDialog.showModal();
      });
      deleteDialog.addEventListener('click', function (event) {
        if (event.target === deleteDialog) deleteDialog.close();
      });
      deleteDialog.addEventListener('close', function () {
        if (deleteDialog.returnValue === 'confirm') doDelete();
      });
    }

    const skip = document.querySelector('.skip');
    if (skip) {
      skip.addEventListener('click', function (event) {
        event.preventDefault();
        const main = $('#main');
        if (main) main.focus();
      });
    }

    window.addEventListener('hashchange', route);
  }

  function init() {
    injectAvatars();
    loadMessages();
    applyLang();
    renderChat();
    applyMoodFromHistory();
    renderDashboard();
    if (!location.hash) history.replaceState(null, '', '#/home');
    route();
    bindEvents();

    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      window.setInterval(function () {
        $$('.avatar').forEach(function (avatar) { avatar.classList.add('is-blinking'); });
        window.setTimeout(function () {
          $$('.avatar').forEach(function (avatar) { avatar.classList.remove('is-blinking'); });
        }, 140);
      }, 5200);
    }

    if ('speechSynthesis' in window) {
      try { window.speechSynthesis.getVoices(); } catch (err) { /* ignore */ }
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
