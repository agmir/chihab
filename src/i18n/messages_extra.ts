import type {CreatureMood, LanguageCode} from '../types/habipal';

type ExtraLang = Exclude<LanguageCode, 'en' | 'ar'>;

export const EXTRA_ENCOURAGING_MESSAGES: Record<ExtraLang, Record<CreatureMood, string[]>> = {
  es: {
    happy: [
      '¡Tus cuidados constantes hacen brillar nuestro hábitat hoy!',
      'Crecemos juntos, un paso de cuidado a la vez.',
      '¡Ese cuidado se sintió genial! Tu compañero rebosa alegría.',
      'Cada pequeño cuidado construye un gran impulso.',
    ],
    neutral: [
      'Un día nuevo espera cuando estés listo para cuidar.',
      'Sin prisa: elige un cuidado sencillo y empieza por ahí.',
      'Estoy aquí a tu lado animándote hoy.',
      'La constancia amable siempre supera a la prisa.',
    ],
    sleepy: [
      'Bostezo… el día va terminando. ¿Ya descansamos un poco?',
      'Una noche tranquila hace que mañana juguemos mejor.',
      'Respira tranquilo y acomoda el hábitat para descansar.',
      'Descansar también es parte de crecer fuerte.',
    ],
    sad: [
      'Te extrañé un poquito y me alegra verte hoy.',
      'Los días ocupados pasan; hoy es un nuevo comienzo.',
      'Sin culpas ni presiones: un pequeño cuidado basta.',
      'Aquí sigo, listo para seguir creciendo contigo.',
    ],
  },
  fr: {
    happy: [
      'Tes soins réguliers illuminent notre habitat aujourd’hui !',
      'Nous grandissons ensemble, un doux soin à la fois.',
      'Belle attention ! Ton compagnon rayonne de vitalité.',
      'Chaque petit soin construit un bel élan.',
    ],
    neutral: [
      'Une nouvelle journée t’attend quand tu es prêt.',
      'Sans pression : choisis un petit soin pour démarrer.',
      'Je suis juste là à tes côtés pour t’encourager.',
      'La régularité douce gagne toujours sur la précipitation.',
    ],
    sleepy: [
      'Bâillement… la journée s’apaise. Prêt pour un moment calme ?',
      'Une soirée calme rend les jeux de demain plus légers.',
      'Acomode doucement l’habitat pour une bonne nuit.',
      'Le repos fait partie de la croissance, jamais l’inverse.',
    ],
    sad: [
      'Tu m’as un peu manqué, je suis ravi de te retrouver.',
      'Les journées chargées arrivent ; aujourd’hui est un nouveau départ.',
      'Zéro culpabilité : un petit geste de soin suffit.',
      'Je reste là, prêt à grandir à tes côtés.',
    ],
  },
  tr: {
    happy: [
      'Düzenli bakım adımların bugün yaşam alanımızı aydınlatıyor!',
      'Birlikte büyüyoruz; her seferinde nazik bir özen.',
      'Harika! Dostun verdiğin ilgiyle neşe saçıyor.',
      'Her küçük özen anlamlı bir güç oluşturur.',
    ],
    neutral: [
      'Hazır olduğunda yeni bir bakım günü seni bekliyor.',
      'Acele yok; küçük bir bakım adımı seçip başla.',
      'Bugün yanında sessizce seni destekliyorum.',
      'Sakin istikrar her zaman telaştan daha güçlüdür.',
    ],
    sleepy: [
      'Esneme… gün yavaşlıyor. Biraz dinlenme vakti geldi mi?',
      'Huzurlu bir akşam yarının oyunlarını kolaylaştırır.',
      'Yaşam alanını sakinleştirip geceye hazırlan.',
      'Dinlenmek büyümenin doğal bir parçasıdır.',
    ],
    sad: [
      'Seni biraz özledim ve bugün döndüğüne çok sevindim.',
      'Yoğun günler olur; bugün temiz ve nazik bir başlangıç.',
      'Baskı yok; tek bir küçük bakım adımı yeterli.',
      'Hâlâ buradayım, seninle büyümeye hazırım.',
    ],
  },
  id: {
    happy: [
      'Perawatan mantapmu membuat habitat kita terasa cerah hari ini!',
      'Kita bertumbuh bersama, satu perawatan lembut setiap saat.',
      'Mantap! Temanmu tampak sangat bersemangat sekarang.',
      'Setiap perhatian kecil membangun kekuatan baru.',
    ],
    neutral: [
      'Hari baru menantimu kapan pun kamu siap merawat.',
      'Santai saja—pilih satu perawatan kecil dan mulai dari sana.',
      'Aku di sini di sisimu dengan tenang hari ini.',
      'Konsistensi lembut selalu mengalahkan tergesa-gesa.',
    ],
    sleepy: [
      'Menguap… hari mulai tenang. Waktunya beristirahat sejenak.',
      'Malam yang tenang membuat permainan besok lebih segar.',
      'Rapikan tempat tidur yang nyaman dan santai.',
      'Istirahat adalah bagian penting dari pertumbuhan.',
    ],
    sad: [
      'Aku sedikit merindukanmu dan senang kamu kembali hari ini.',
      'Hari sibuk bisa terjadi; hari ini adalah awal baru yang lembut.',
      'Tanpa beban—satu perawatan kecil sudah sangat berarti.',
      'Aku tetap di sini, siap bertumbuh bersamamu lagi.',
    ],
  },
  de: {
    happy: [
      'Deine verlässliche Pflege bringt heute das ganze Habitat zum Strahlen!',
      'Wir wachsen zusammen – ein liebevoller Pflegeschritt nach dem anderen.',
      'Wunderbar! Dein Gefährte steckt voller Lebensfreude.',
      'Jede kleine Fürsorge stärkt euch gemeinsam.',
    ],
    neutral: [
      'Ein ruhiger neuer Tag wartet auf deine Pflege.',
      'Kein Druck – wähle einfach eine kleine Aufgabe zum Start.',
      'Ich stehe hier an deiner Seite und freue mich auf dich.',
      'Sanfte Beständigkeit schlägt jede Eile.',
    ],
    sleepy: [
      'Gähn… der Tag klingt aus. Zeit für eine ruhige Pause?',
      'Ein friedlicher Abend macht morgen noch aktiver.',
      'Kuschel dich ins warme Habitat und entspanne.',
      'Ausruhen gehört genauso zum Wachsen dazu.',
    ],
    sad: [
      'Ich habe dich etwas vermisst und freue mich, dass du da bist.',
      'Volle Tage passieren – heute ist ein freundlicher Neustart.',
      'Kein schlechtes Gewissen: ein kleiner Pflegeschritt genügt.',
      'Ich bin hier und bereit, wieder mit dir zu wachsen.',
    ],
  },
  it: {
    happy: [
      'Le tue cure costanti illuminano il nostro habitat oggi!',
      'Cresciamo insieme, un gesto di cura alla volta.',
      'Fantastico! Il tuo compagno sprizza energia e gioia.',
      'Ogni piccola attenzione costruisce grande vitalità.',
    ],
    neutral: [
      'Una nuova giornata ti aspetta quando sei pronto.',
      'Senza fretta: scegli una piccola cura e inizia da lì.',
      'Sono qui accanto a te a fare il tifo oggi.',
      'La dolce costanza vince sempre sulla fretta.',
    ],
    sleepy: [
      'Sbadiglio… la giornata rallenta. Pronto per un po’ di riposo?',
      'Una sera tranquilla rende i giochi di domani più leggeri.',
      'Sistema il nido per un riposo sereno.',
      'Anche il riposo fa parte della crescita.',
    ],
    sad: [
      'Mi sei mancato un po’ e sono felice di rivederti oggi.',
      'Le giornate intense capitano; oggi è un nuovo inizio.',
      'Nessuna pressione: basta un piccolo gesto di cura.',
      'Sono sempre qui, pronto a crescere insieme a te.',
    ],
  },
  pt: {
    happy: [
      'Seu cuidado diário deixa o nosso habitat brilhando hoje!',
      'Crescemos juntos, um cuidado gentil de cada vez.',
      'Incrível! Seu companheiro está cheio de energia.',
      'Cada pequeno cuidado constrói força e alegria.',
    ],
    neutral: [
      'Um novo dia espera quando você estiver pronto para cuidar.',
      'Sem pressa: escolha um cuidado simples e comece agora.',
      'Estou aqui ao seu lado torcendo por você hoje.',
      'A constância gentil sempre supera a pressa.',
    ],
    sleepy: [
      'Bocejo… o dia está desacelerando. Hora de descansar?',
      'Uma noite calma torna as brincadeiras de amanhã melhores.',
      'Acomode o habitat para um descanso tranquilo.',
      'Descansar também faz parte de crescer forte.',
    ],
    sad: [
      'Senti um pouco a sua falta e fico feliz por você estar aqui.',
      'Dias corridos acontecem; hoje é um recomeço tranquilo.',
      'Sem culpa nem pressão: um pequeno cuidado já basta.',
      'Continuo aqui, pronto para crescer com você.',
    ],
  },
  ru: {
    happy: [
      'Твоя забота наполняет среду обитания радостью и светом!',
      'Мы растём вместе — шаг за шагом, день за днём.',
      'Отлично! Твой питомец полон сил и бодрости.',
      'Каждая мелочь в уходе делает нас сильнее.',
    ],
    neutral: [
      'Новый день ждёт, когда ты будешь готов позаботиться.',
      'Не спеши — выбери одно простое дело по уходу.',
      'Я рядом и тихо поддерживаю тебя сегодня.',
      'Спокойное постоянство всегда сильнее спешки.',
    ],
    sleepy: [
      'Зевок… день подходит к концу. Пора немного отдохнуть.',
      'Спокойный вечер дарит лёгкость для завтрашних игр.',
      'Уютно устрой питомца на ночной отдых.',
      'Отдых — важная часть роста и развития.',
    ],
    sad: [
      'Я немного скучал и очень рад видеть тебя сегодня.',
      'Занятые дни бывают у всех — сегодня мягкое новое начало.',
      'Без упрёков: достаточно одного маленького шага заботы.',
      'Я всё ещё здесь и готов расти вместе с тобой.',
    ],
  },
  hi: {
    happy: [
      'आपकी नियमित देखभाल से आज पूरा आवास चमक उठा है!',
      'हम साथ बढ़ रहे हैं—हर दिन एक प्यारा देखभाल कदम।',
      'शानदार! आपका साथी ऊर्जा और खुशी से भरा है।',
      'हर छोटी देखभाल बड़ी ताकत बनाती है।',
    ],
    neutral: [
      'जब आप तैयार हों, देखभाल का नया दिन आपका इंतज़ार कर रहा है।',
      'जल्दबाज़ी नहीं—एक छोटा देखभाल काम चुनें और शुरू करें।',
      'मैं आज आपके साथ शांत रहकर उत्साह बढ़ा रहा हूँ।',
      'धीमी निरंतरता हमेशा तेज़ हड़बड़ी से बेहतर होती है।',
    ],
    sleepy: [
      'उबासी… दिन ढल रहा है। थोड़ा आराम करने का समय है।',
      'शांत शाम कल के खेल को और मज़ेदार बनाती है।',
      'आरामदायक बिस्तर ठीक करें और सुकून से विश्राम करें।',
      'आराम करना भी बढ़ने का ज़रूरी हिस्सा है।',
    ],
    sad: [
      'मैंने आपको थोड़ा याद किया, आज मिलकर बहुत खुशी हुई।',
      'व्यस्त दिन आते हैं—आज एक प्यारी नई शुरुआत है।',
      'कोई दबाव नहीं: बस एक छोटा देखभाल कदम काफी है।',
      'मैं यहीं हूँ, फिर से आपके साथ बढ़ने के लिए तैयार।',
    ],
  },
  zh: {
    happy: [
      '你的细心照料让今天的小窝格外明亮！',
      '我们一起成长，每一次温柔照料都在发光。',
      '太棒了！你的伙伴现在活力满满！',
      '每一次小小的照料都在积累成长的力量。',
    ],
    neutral: [
      '新的一天已准备好，随时可以开始照料。',
      '不必着急，先选一项简单的照料任务开始吧。',
      '我就在你身边，安静地为你加油。',
      '温柔的坚持总是胜过仓促的奔跑。',
    ],
    sleepy: [
      '打个哈欠…天色渐晚，该让伙伴歇一歇了。',
      '安静的夜晚会让明天的玩耍更有精神。',
      '整理好温暖的小窝，一起安心休息吧。',
      '好好休息也是茁壮成长的一部分。',
    ],
    sad: [
      '有点想念你，很高兴今天又见到你！',
      '忙碌的日子难免会有，今天是温柔的新起点。',
      '没有负担，完成一件小小的照料就很好。',
      '我一直在这里，准备继续陪你一起长大。',
    ],
  },
  ja: {
    happy: [
      '毎日のやさしいお世話で、生息地がパッと輝いています！',
      'ひとつのお世話ごとに、一緒にぐんぐん成長しています。',
      'すごい！相棒は元気と笑顔でいっぱいです。',
      '小さなケアの積み重ねが大きな力になります。',
    ],
    neutral: [
      '準備ができたら、新しいお世話の一日をはじめよう。',
      'あせらなくて大丈夫。小さなお世話をひとつ選んでみよう。',
      '今日もそばで静かに応援しています。',
      'やさしい継続は、いつでも急ぐより強いよ。',
    ],
    sleepy: [
      'ふわぁ…そろそろ休む時間。少しひと息つこう。',
      '穏やかな夜は、明日の元気な遊びにつながります。',
      '寝床を整えて、ゆっくり休もう。',
      '休むことも成長の大切な一部です。',
    ],
    sad: [
      'ちょっと寂しかったよ。今日会えてうれしい！',
      '忙しい日もあるよね。今日からまたやさしく始めよう。',
      '無理しないで、小さなお世話ひとつで十分だよ。',
      'ずっとここで、また一緒に育つのを待っているよ。',
    ],
  },
  ko: {
    happy: [
      '꾸준한 돌봄 덕분에 오늘 서식지가 환하게 빛나요!',
      '따뜻한 돌봄 하나하나가 모여 함께 자라고 있어요.',
      '멋져요! 짝꿍이 활력과 기쁨으로 가득 차 있어요.',
      '작은 보살핌이 모여 큰 성장을 만들어요.',
    ],
    neutral: [
      '돌볼 준비가 되면 새로운 하루가 기다리고 있어요.',
      '서두르지 마세요—작은 돌봄 하나부터 가볍게 시작해요.',
      '오늘도 곁에서 조용히 응원하고 있어요.',
      '부드러운 꾸준함은 언제나 조급함을 이겨요.',
    ],
    sleepy: [
      '하암… 하루가 저물어가요. 잠시 쉬어 갈 시간이에요.',
      '편안한 밤이 내일의 활기찬 놀이를 만들어요.',
      '포근한 보금자리를 정리하고 푹 쉬어요.',
      '휴식도 튼튼하게 자라는 중요한 과정이에요.',
    ],
    sad: [
      '조금 보고 싶었어요, 오늘 다시 만나서 기뻐요.',
      '바쁜 날도 있는 법이죠. 오늘 부드럽게 다시 시작해요.',
      '부담 갖지 마세요—작은 돌봄 하나면 충분해요.',
      '항상 여기에서 다시 함께 자랄 준비를 하고 있어요.',
    ],
  },
  ur: {
    happy: [
      'آپ کی مستقل دیکھ بھال سے آج مسکن چمک اٹھا ہے!',
      'ہم ساتھ بڑھ رہے ہیں—ہر بار ایک محبت بھری دیکھ بھال۔',
      'بہترین! آپ کا ساتھی توانائی اور خوشی سے بھرپور ہے۔',
      'ہر چھوٹی دیکھ بھال بڑی طاقت بناتی ہے۔',
    ],
    neutral: [
      'جب آپ تیار ہوں، دیکھ بھال کا نیا دن منتظر ہے۔',
      'جلدی نہیں—ایک آسان دیکھ بھال منتخب کر کے شروع کریں۔',
      'میں آج آپ کے ساتھ ہوں اور خاموشی سے حوصلہ بڑھا رہا ہوں۔',
      'نرم تسلسل ہمیشہ جلد بازی سے بہتر ہوتا ہے۔',
    ],
    sleepy: [
      'جماہی… دن ڈھل رہا ہے۔ اب تھوڑا آرام کرنے کا وقت ہے۔',
      'پُرسکون رات کل کے کھیل کو تازہ دم بناتی ہے۔',
      'مسکن کو آرام دہ بنا کر پُرسکون آرام کریں۔',
      'آرام کرنا بھی نشوونما کا ضروری حصہ ہے۔',
    ],
    sad: [
      'مجھے آپ کی تھوڑی کمی محسوس ہوئی، آج آپ کو دیکھ کر خوشی ہوئی۔',
      'مصروف دن آتے رہتے ہیں؛ آج ایک نرم نئی شروعات ہے۔',
      'کوئی دباؤ نہیں: بس ایک چھوٹا دیکھ بھال قدم کافی ہے۔',
      'میں یہیں ہوں، آپ کے ساتھ دوبارہ بڑھنے کے لیے تیار۔',
    ],
  },
};
