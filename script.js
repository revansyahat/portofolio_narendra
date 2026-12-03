// Narendra Ilham — Portfolio interactions + 4-language system
document.addEventListener('DOMContentLoaded', () => {
  const $ = (selector) => document.querySelector(selector);
  const $$ = (selector) => [...document.querySelectorAll(selector)];
  const loader = $('#loader');
  window.addEventListener('load', () => setTimeout(() => loader?.classList.add('done'), 450));
  setTimeout(() => loader?.classList.add('done'), 1800);

  // All visible interface copy is stored in this JavaScript translation object.
  const translations = {
    id: {
      flag:'🇮🇩', code:'ID', nav:['Beranda','Tentang','Keahlian','Sertifikat','Pencapaian','Proyek','Visi Karier','Kontak'], navCta:'Mari Bicara', available:'TERBUKA UNTUK PELUANG BARU',
      heroTitle:'Halo, Saya<br><span class="gradient-text">Narendra Ilham.</span>', rolePrefix:'Saya seorang', roles:['Desainer UI/UX','Pengembang Web','Pembelajar Kreatif'],
      heroDesc:'Saya senang menggabungkan teknologi dan kreativitas untuk membangun pengalaman digital yang fungsional, menarik, dan mudah digunakan.',
      explore:'Jelajahi Karya', download:'Unduh CV', careerButton:'Visi Karier Saya', findMe:'TEMUKAN SAYA DI', creative:'PEMIKIR<br>KREATIF ✦', building:'MEMBANGUN MASA DEPAN', scroll:'GULIR UNTUK MENJELAJAH',
      aboutEyebrow:'01 / TENTANG SAYA', aboutTitle:'Pikiran Penuh Rasa Ingin Tahu.<br><span class="gradient-text">Jiwa Kreatif.</span>', aboutLead:'Halo! Saya Narendra Ilham, seorang pelajar yang tertarik pada dunia teknologi, desain antarmuka, dan pengembangan web.',
      aboutBody:'Saya menikmati proses mengubah ide menjadi produk digital. Mulai dari menyusun tampilan di Figma, memikirkan pengalaman pengguna, hingga membangun website menggunakan HTML, CSS, dan JavaScript. Saya terus belajar, bereksperimen, dan mengembangkan kemampuan melalui berbagai proyek.',
      fact1:'Tahun Belajar',fact2:'Proyek Pribadi',fact3:'Rasa Ingin Tahu',
      skillsEyebrow:'02 / YANG SAYA KERJAKAN',skillsTitle:'Keahlian <span class="gradient-text">Saya.</span>',skillsSub:'Perangkat dan teknologi yang saya gunakan untuk mewujudkan ide.', skillNames:['Pengembangan Web','Pengembangan Web','JavaScript','Java','Pengembangan Web'],skillDesc:['Struktur semantik','Tampilan responsif','Website interaktif','Dasar pemrograman','Pengembangan frontend'],skillNote:'* Persentase di atas adalah gambaran awal. Silakan sesuaikan dengan kemampuanmu.',
      certEyebrow:'03 / PERJALANAN BELAJAR',certTitle:'Sertifikat <span class="gradient-text">Saya.</span>',certSub:'Sertifikat dan bukti pembelajaran yang telah saya selesaikan.',certPlace:'Ganti dengan gambar sertifikat',
      achievementEyebrow:'04 / PENCAPAIAN',achievementTitle:'Pencapaian <span class="gradient-text">Saya.</span>',achievementSub:'Setiap langkah kecil adalah bagian dari perjalanan.',
      achievementNames:['Perjalanan Belajar Desain UI/UX','Website Portofolio Pribadi','Membuat Aplikasi Bermanfaat'],
      achievementDescs:['Mempelajari dasar desain antarmuka, wireframing, prototyping, dan prinsip pengalaman pengguna.','Membangun website portofolio sebagai tempat menampilkan identitas, keahlian, dan proyek.','Mengembangkan ide aplikasi layanan yang dapat membantu mengurangi pengangguran. Proyek ini masih dalam tahap pengembangan.'],
      projectEyebrow:'05 / KARYA PILIHAN',projectTitle:'Proyek <span class="gradient-text">Saya.</span>',projectSub:'Beberapa eksplorasi dan karya yang pernah saya buat.', filters:['Semua','Web','UI/UX','Java'],
      projectNames:['Portofolio Pribadi','Konsep Aplikasi Mobile','Sistem Kasir Mini','Konsep Landing Page'],projectDesc:['Website personal untuk menampilkan profil, kemampuan, dan karya.','Konsep aplikasi mobile dengan fokus pada navigasi dan kemudahan pengguna.','Aplikasi kasir sederhana untuk menghitung total belanja dan transaksi.','Landing page responsif dengan layout modern dan ajakan bertindak yang jelas.'],
      liveDemo:'Demo Langsung',sourceCode:'Kode Sumber',viewDesign:'Lihat Desain',caseStudy:'Studi Kasus',projectNote:'Tautan proyek masih berupa placeholder (#). Ganti dengan URL demo dan repositori milikmu.',
      contactEyebrow:'06 / HUBUNGI SAYA',contactTitle:'Mari buat<br>sesuatu yang <span class="gradient-text">hebat.</span>',contactDesc:'Punya ide, pertanyaan, atau ingin berkolaborasi? Kirim pesan melalui kontak di bawah ini.',
      yourName:'Nama Anda',yourEmail:'Email Anda',yourMessage:'Pesan Anda',namePlaceholder:'Masukkan nama kamu',messagePlaceholder:'Ceritakan pesanmu...',sendEmail:'Kirim melalui Email',formNote:'Formulir akan membuka aplikasi email setelah dikirim.',
      footerTop:'KEMBALI KE ATAS',careerEyebrow:'07 / KARIER INTERNASIONAL',careerTitle:'Bermimpi Melampaui <span class="gradient-text">Batas.</span>',careerSubtitle:'Visi untuk belajar, berkarya, dan memberi dampak di seluruh dunia.',
      careerVisionLabel:'VISI INTERNASIONAL SAYA',careerDescription:'Impian saya adalah membangun karier internasional di bidang teknologi, desain UI/UX, dan pengembangan web. Saya bercita-cita bekerja di Amerika Serikat, Jepang, atau Korea Selatan untuk mendapatkan pengalaman internasional, meningkatkan kemampuan, dan berkontribusi dalam proyek digital yang inovatif.',
      careerMotivation:'Saya termotivasi untuk terus belajar, menerima tantangan baru, dan mengembangkan kemampuan setiap hari.',
      usaDescription:'Menjelajahi inovasi, teknologi, dan beragam peluang kreatif.',usaFocus:'Inovasi · Pengalaman global',japanDescription:'Belajar dari budaya yang menghargai ketelitian, teknologi, dan desain.',japanFocus:'Teknologi · Budaya desain',koreaDescription:'Terinspirasi oleh kreativitas digital dan industri teknologi yang berkembang pesat.',koreaFocus:'Kreativitas digital · Pertumbuhan',careerMantra:'“Bermimpi Melampaui Batas, Berkarya Tanpa Batas.”'
    },
    en: {
      flag:'🇺🇸',code:'EN',nav:['Home','About','Skills','Certificates','Achievements','Projects','Career Vision','Contact'],navCta:'Let’s Talk',available:'AVAILABLE FOR NEW OPPORTUNITIES',
      heroTitle:'Hello, I’m<br><span class="gradient-text">Narendra Ilham.</span>',rolePrefix:'I’m a',roles:['UI/UX Designer','Web Developer','Creative Learner'],heroDesc:'I enjoy combining technology and creativity to build digital experiences that are functional, engaging, and easy to use.',
      explore:'Explore My Work',download:'Download CV',careerButton:'My Career Vision',findMe:'FIND ME ON',creative:'CREATIVE<br>THINKER ✦',building:'BUILDING THE FUTURE',scroll:'SCROLL TO EXPLORE',
      aboutEyebrow:'01 / ABOUT ME',aboutTitle:'Curious Mind.<br><span class="gradient-text">Creative Soul.</span>',aboutLead:'Hello! I’m Narendra Ilham, a student interested in technology, interface design, and web development.',
      aboutBody:'I enjoy turning ideas into digital products. From designing interfaces in Figma and considering user experience to building websites with HTML, CSS, and JavaScript. I keep learning, experimenting, and improving my skills through different projects.',
      fact1:'Years of Learning',fact2:'Personal Projects',fact3:'Curiosity',skillsEyebrow:'02 / WHAT I DO',skillsTitle:'My <span class="gradient-text">Skills.</span>',skillsSub:'Tools and technologies I use to bring ideas to life.',skillNames:['HTML','CSS','JavaScript','Java','Web Development'],skillDesc:['Semantic structure','Responsive styling','Interactive websites','Programming basics','Frontend development'],skillNote:'* The percentages above are initial estimates. Adjust them to reflect your skills.',
      certEyebrow:'03 / LEARNING JOURNEY',certTitle:'My <span class="gradient-text">Certificates.</span>',certSub:'Certificates and records of learning I have completed.',certPlace:'Replace with certificate image',
      achievementEyebrow:'04 / MILESTONES',achievementTitle:'My <span class="gradient-text">Achievements.</span>',achievementSub:'Every small step is part of the journey.',
      achievementNames:['UI/UX Design Learning Journey','Personal Portfolio Website','Building a Useful Application'],
      achievementDescs:['Learning interface design fundamentals, wireframing, prototyping, and user experience principles.','Building a portfolio website to showcase my identity, skills, and projects.','Developing an idea for a service app that could help reduce unemployment. The project is still in development.'],
      projectEyebrow:'05 / SELECTED WORKS',projectTitle:'My <span class="gradient-text">Projects.</span>',projectSub:'A selection of explorations and work I have created.',filters:['All','Web','UI/UX','Java'],
      projectNames:['Personal Portfolio','Mobile App Concept','Mini Cashier System','Landing Page Concept'],projectDesc:['A personal website to showcase my profile, skills, and work.','A mobile app concept focused on navigation and ease of use.','A simple cashier app to calculate shopping totals and transactions.','A responsive landing page with a modern layout and clear call to action.'],
      liveDemo:'Live Demo',sourceCode:'Source Code',viewDesign:'View Design',caseStudy:'Case Study',projectNote:'Project links are placeholders (#). Replace them with your demo and repository URLs.',
      contactEyebrow:'06 / GET IN TOUCH',contactTitle:'Let’s make<br>something <span class="gradient-text">great.</span>',contactDesc:'Have an idea, a question, or want to collaborate? Send me a message using the contact details below.',
      yourName:'Your Name',yourEmail:'Your Email',yourMessage:'Your Message',namePlaceholder:'Enter your name',messagePlaceholder:'Tell me about your message...',sendEmail:'Send via Email',formNote:'The form will open your email application when submitted.',
      footerTop:'BACK TO TOP',careerEyebrow:'07 / INTERNATIONAL CAREER',careerTitle:'Dream Beyond <span class="gradient-text">Borders.</span>',careerSubtitle:'A vision to learn, create, and make an impact around the world.',
      careerVisionLabel:'MY INTERNATIONAL VISION',careerDescription:'My dream is to build an international career in technology, UI/UX design, and web development. I aspire to work in the United States, Japan, or South Korea, where I can gain international experience, improve my skills, and contribute to innovative digital projects.',
      careerMotivation:'I am motivated to keep learning, embrace new challenges, and grow my skills every day.',
      usaDescription:'Explore innovation, technology, and diverse creative opportunities.',usaFocus:'Innovation · Global experience',japanDescription:'Learn from a culture of craftsmanship, technology, and thoughtful design.',japanFocus:'Technology · Design culture',koreaDescription:'Be inspired by digital creativity and a fast-growing technology industry.',koreaFocus:'Digital creativity · Growth',careerMantra:'“Dream Beyond Borders, Build Without Limits.”'
    },
    ja: {
      flag:'🇯🇵',code:'JP',nav:['ホーム','プロフィール','スキル','資格','実績','プロジェクト','キャリアビジョン','お問い合わせ'],navCta:'お問い合わせ',available:'新しいチャンスを歓迎しています',
      heroTitle:'こんにちは、<br><span class="gradient-text">ナルendra・イルハムです。</span>',rolePrefix:'私は',roles:['UI/UXデザイナー','ウェブ開発者','学び続けるクリエイター'],heroDesc:'テクノロジーと創造力を組み合わせ、機能的で魅力があり、使いやすいデジタル体験を作ることが好きです。',
      explore:'制作実績を見る',download:'履歴書をダウンロード',careerButton:'キャリアビジョン',findMe:'SNS',creative:'創造的な<br>アイデア ✦',building:'未来をつくる',scroll:'スクロールして見る',
      aboutEyebrow:'01 / 私について',aboutTitle:'好奇心を持ち、<br><span class="gradient-text">創造力を大切に。</span>',aboutLead:'こんにちは。ナルendra・イルハムです。テクノロジー、UIデザイン、ウェブ開発に関心を持つ学生です。',
      aboutBody:'アイデアをデジタルプロダクトに形にする過程が好きです。Figmaでの画面設計やユーザー体験の検討から、HTML、CSS、JavaScriptを使ったウェブサイト制作まで、さまざまなプロジェクトを通して学び、試しながらスキルを伸ばしています。',
      fact1:'学習年数',fact2:'個人プロジェクト',fact3:'好奇心',skillsEyebrow:'02 / できること',skillsTitle:'私の<span class="gradient-text">スキル。</span>',skillsSub:'アイデアを形にするために使用しているツールと技術。',skillNames:['HTML','CSS','JavaScript','Java','ウェブ開発'],skillDesc:['セマンティックな構造','レスポンシブデザイン','インタラクティブなウェブサイト','プログラミングの基礎','フロントエンド開発'],skillNote:'* 表示されている割合は初期設定の例です。実際のスキルに合わせて調整してください。',
      certEyebrow:'03 / 学びの記録',certTitle:'取得した<span class="gradient-text">資格。</span>',certSub:'これまでに修了した学習や取得した証明書。',certPlace:'証明書の画像に差し替えてください',
      achievementEyebrow:'04 / 節目',achievementTitle:'これまでの<span class="gradient-text">実績。</span>',achievementSub:'小さな一歩一歩が、成長の道のりです。',
      achievementNames:['UI/UXデザインの学習','個人ポートフォリオサイト','役立つアプリの企画'],
      achievementDescs:['UIデザイン、ワイヤーフレーム、プロトタイプ、ユーザー体験の基本を学習。','プロフィール、スキル、制作物を紹介するポートフォリオサイトを制作。','雇用機会の創出につながるサービスアプリを構想。現在も開発を進めています。'],
      projectEyebrow:'05 / 制作実績',projectTitle:'私の<span class="gradient-text">プロジェクト。</span>',projectSub:'これまでに制作した作品や取り組みをご紹介します。',filters:['すべて','Web','UI/UX','Java'],
      projectNames:['個人ポートフォリオ','モバイルアプリの構想','簡易レジシステム','ランディングページ案'],projectDesc:['プロフィール、スキル、作品を紹介する個人サイト。','操作の分かりやすさを重視したモバイルアプリのコンセプト。','購入金額や取引を計算するシンプルなレジアプリ。','分かりやすい導線を備えたレスポンシブなランディングページ。'],
      liveDemo:'デモを見る',sourceCode:'ソースコード',viewDesign:'デザインを見る',caseStudy:'制作事例',projectNote:'プロジェクトのリンクは仮のものです。実際のデモやリポジトリのURLに変更してください。',
      contactEyebrow:'06 / お問い合わせ',contactTitle:'一緒に<br><span class="gradient-text">素敵なもの</span>を作りましょう。',contactDesc:'アイデアや質問、コラボレーションのご相談があれば、以下からご連絡ください。',
      yourName:'お名前',yourEmail:'メールアドレス',yourMessage:'メッセージ',namePlaceholder:'お名前を入力してください',messagePlaceholder:'メッセージを入力してください',sendEmail:'メールで送信',formNote:'送信するとメールアプリが開きます。',
      footerTop:'トップへ戻る',careerEyebrow:'07 / 国際的なキャリア',careerTitle:'国境を越えて<span class="gradient-text">夢を描く。</span>',careerSubtitle:'世界で学び、創造し、価値を生み出すというビジョン。',
      careerVisionLabel:'私の国際的なビジョン',careerDescription:'私の夢は、テクノロジー、UI/UXデザイン、ウェブ開発の分野で国際的なキャリアを築くことです。アメリカ、日本、または韓国で働き、国際的な経験を積み、スキルを高め、革新的なデジタルプロジェクトに貢献したいと考えています。',
      careerMotivation:'学び続け、新しい課題に挑戦しながら、毎日スキルを伸ばしていきたいです。',
      usaDescription:'イノベーション、テクノロジー、多様な創造の機会に触れる。',usaFocus:'革新 · 国際経験',japanDescription:'ものづくりの精神、技術、丁寧なデザインから学ぶ。',japanFocus:'テクノロジー · デザイン文化',koreaDescription:'デジタルクリエイティビティと成長する技術産業から刺激を受ける。',koreaFocus:'デジタル創造 · 成長',careerMantra:'「国境を越えて夢を描き、限界なく創造する。」'
    },
    ko: {
      flag:'🇰🇷',code:'KR',nav:['홈','소개','기술','자격증','성과','프로젝트','커리어 비전','연락하기'],navCta:'문의하기',available:'새로운 기회를 기다리고 있습니다',
      heroTitle:'안녕하세요,<br><span class="gradient-text">나라엔드라 일함입니다.</span>',rolePrefix:'저는',roles:['UI/UX 디자이너','웹 개발자','창의적인 학습자'],heroDesc:'기술과 창의력을 결합해 기능적이고 매력적이며 사용하기 쉬운 디지털 경험을 만드는 것을 좋아합니다.',
      explore:'작업물 보기',download:'이력서 다운로드',careerButton:'나의 커리어 비전',findMe:'소셜 미디어',creative:'창의적인<br>생각 ✦',building:'미래를 만들어 갑니다',scroll:'스크롤하여 둘러보기',
      aboutEyebrow:'01 / 소개',aboutTitle:'호기심 가득한 생각,<br><span class="gradient-text">창의적인 마음.</span>',aboutLead:'안녕하세요. 나라엔드라 일함입니다. 기술, 인터페이스 디자인, 웹 개발에 관심이 있는 학생입니다.',
      aboutBody:'아이디어를 디지털 제품으로 구현하는 과정을 좋아합니다. Figma로 화면을 설계하고 사용자 경험을 고민하는 일부터 HTML, CSS, JavaScript로 웹사이트를 만드는 일까지 다양한 프로젝트를 통해 꾸준히 배우고 실험하며 역량을 키우고 있습니다.',
      fact1:'학습 기간',fact2:'개인 프로젝트',fact3:'호기심',skillsEyebrow:'02 / 하는 일',skillsTitle:'나의 <span class="gradient-text">기술.</span>',skillsSub:'아이디어를 현실로 만드는 데 사용하는 도구와 기술입니다.',skillNames:['HTML','CSS','JavaScript','Java','웹 개발'],skillDesc:['시맨틱 구조','반응형 스타일링','인터랙티브 웹사이트','프로그래밍 기초','프런트엔드 개발'],skillNote:'* 위 비율은 초기 예시입니다. 실제 역량에 맞게 조정해 주세요.',
      certEyebrow:'03 / 학습 여정',certTitle:'나의 <span class="gradient-text">자격증.</span>',certSub:'지금까지 완료한 학습 과정과 자격 증명입니다.',certPlace:'자격증 이미지로 교체하세요',
      achievementEyebrow:'04 / 주요 성과',achievementTitle:'나의 <span class="gradient-text">성과.</span>',achievementSub:'작은 한 걸음도 성장의 여정입니다.',
      achievementNames:['UI/UX 디자인 학습 과정','개인 포트폴리오 웹사이트','유용한 애플리케이션 기획'],
      achievementDescs:['인터페이스 디자인, 와이어프레임, 프로토타이핑, 사용자 경험의 기초를 학습했습니다.','프로필과 기술, 프로젝트를 소개하는 포트폴리오 웹사이트를 제작했습니다.','일자리 문제 해결에 도움을 줄 수 있는 서비스 앱을 구상하고 있습니다. 현재 개발을 진행 중입니다.'],
      projectEyebrow:'05 / 주요 작업물',projectTitle:'나의 <span class="gradient-text">프로젝트.</span>',projectSub:'지금까지 탐구하고 제작한 작업물을 소개합니다.',filters:['전체','웹','UI/UX','Java'],
      projectNames:['개인 포트폴리오','모바일 앱 콘셉트','간단한 계산대 시스템','랜딩 페이지 콘셉트'],projectDesc:['프로필과 역량, 작업물을 소개하는 개인 웹사이트입니다.','쉬운 탐색과 사용자 편의성에 중점을 둔 모바일 앱 콘셉트입니다.','구매 금액과 거래를 계산하는 간단한 계산대 프로그램입니다.','명확한 행동 유도와 현대적인 레이아웃을 갖춘 반응형 랜딩 페이지입니다.'],
      liveDemo:'라이브 데모',sourceCode:'소스 코드',viewDesign:'디자인 보기',caseStudy:'사례 연구',projectNote:'프로젝트 링크는 임시 주소(#)입니다. 실제 데모 및 저장소 URL로 변경해 주세요.',
      contactEyebrow:'06 / 연락하기',contactTitle:'함께<br><span class="gradient-text">멋진 결과물</span>을 만들어 봐요.',contactDesc:'아이디어나 질문이 있거나 협업을 원하시나요? 아래 연락처로 메시지를 보내 주세요.',
      yourName:'이름',yourEmail:'이메일',yourMessage:'메시지',namePlaceholder:'이름을 입력하세요',messagePlaceholder:'메시지를 입력하세요...',sendEmail:'이메일로 보내기',formNote:'제출하면 이메일 앱이 열립니다.',
      footerTop:'맨 위로',careerEyebrow:'07 / 글로벌 커리어',careerTitle:'국경을 넘어 <span class="gradient-text">꿈꾸다.</span>',careerSubtitle:'세계와 함께 배우고, 만들고, 긍정적인 영향을 주고자 하는 비전입니다.',
      careerVisionLabel:'나의 글로벌 비전',careerDescription:'저의 꿈은 기술, UI/UX 디자인, 웹 개발 분야에서 글로벌 커리어를 쌓는 것입니다. 미국, 일본 또는 한국에서 일하며 국제적인 경험을 쌓고 역량을 발전시키며 혁신적인 디지털 프로젝트에 기여하고 싶습니다.',
      careerMotivation:'계속 배우고 새로운 도전에 도전하며 매일 역량을 키워 나가겠습니다.',
      usaDescription:'혁신과 기술, 다양한 창의적 기회를 경험하고 싶습니다.',usaFocus:'혁신 · 글로벌 경험',japanDescription:'장인 정신과 기술, 세심한 디자인 문화에서 배우고 싶습니다.',japanFocus:'기술 · 디자인 문화',koreaDescription:'디지털 창의성과 빠르게 성장하는 기술 산업에서 영감을 얻고 싶습니다.',koreaFocus:'디지털 창의성 · 성장',careerMantra:'“국경을 넘어 꿈꾸고, 한계 없이 만들어 갑니다.”'
    }
  };

  const langToggle=$('#languageToggle'), langMenu=$('#languageMenu');
  let currentLang='id';
  const setText=(selector,value,html=false)=>{const el=$(selector);if(el){if(html)el.innerHTML=value;else el.textContent=value;}};
  function applyLanguage(lang){
    const t=translations[lang]||translations.id; currentLang=lang; document.documentElement.lang=lang==='ja'?'ja':lang==='ko'?'ko':lang;
    document.body.classList.add('language-changing');
    const nav=$$('.nav-links a'); t.nav.forEach((v,i)=>{if(nav[i])nav[i].textContent=v;});
    setText('#currentLanguage',t.code); langToggle.innerHTML=`${t.flag} <span id="currentLanguage">${t.code}</span> <span class="language-chevron">⌄</span>`;
    setText('.nav-cta',t.navCta); setText('.eyebrow',t.available); // reset specific section eyebrow below
    setText('.hero-copy .eyebrow',t.available);
    setText('.hero-copy h1',t.heroTitle,true);setText('.hero-role',`${t.rolePrefix} <span id="typingText"></span><span class="typing-caret">|</span>`,true);
    setText('.hero-description',t.heroDesc);setText('.hero-actions .button-primary',t.explore+' <span>↗</span>',true);setText('.hero-actions .button-outline',t.download+' <span>↓</span>',true);
    const vision=$('.hero-actions .button-vision');if(vision)vision.innerHTML=t.careerButton+' <span>✦</span>';
    setText('.hero-social>span',t.findMe);setText('.tag-top',t.creative,true);setText('.tag-bottom',`<span class="status-dot"></span> ${t.building}`,true);setText('.scroll-indicator',`<span></span> ${t.scroll}`,true);
    setText('#about .eyebrow',t.aboutEyebrow);setText('#about .section-heading h2',t.aboutTitle,true);setText('.about-lead',t.aboutLead);setText('.about-content>p:nth-child(2)',t.aboutBody);
    const facts=$$('.about-facts span');[t.fact1,t.fact2,t.fact3].forEach((v,i)=>{if(facts[i])facts[i].textContent=v;});
    setText('#skills .eyebrow',t.skillsEyebrow);setText('#skills .section-heading h2',t.skillsTitle,true);setText('#skills .section-heading>p:last-child',t.skillsSub);
    $$('#skills .skill-card h3').forEach((el,i)=>el.textContent=t.skillNames[i]||el.textContent);$$('#skills .skill-card p').forEach((el,i)=>el.textContent=t.skillDesc[i]||el.textContent);setText('#skills .note',t.skillNote);
    setText('#certificates .eyebrow',t.certEyebrow);setText('#certificates h2',t.certTitle,true);setText('#certificates .section-heading>p:last-child',t.certSub);
    $$('#certificates .image-placeholder small').forEach(el=>el.textContent=t.certPlace);
    setText('#achievements .eyebrow',t.achievementEyebrow);setText('#achievements h2',t.achievementTitle,true);setText('#achievements .section-heading>p:last-child',t.achievementSub);
    $$('#achievements .timeline-item h3').forEach((el,i)=>el.textContent=t.achievementNames[i]||el.textContent);$$('#achievements .timeline-item p').forEach((el,i)=>el.textContent=t.achievementDescs[i]||el.textContent);
    setText('#projects .eyebrow',t.projectEyebrow);setText('#projects h2',t.projectTitle,true);setText('#projects .section-heading>p:last-child',t.projectSub);
    $$('#projects .filter-btn').forEach((el,i)=>el.textContent=t.filters[i]||el.textContent);
    $$('#projects .project-info h3').forEach((el,i)=>el.textContent=t.projectNames[i]||el.textContent);$$('#projects .project-info>p').forEach((el,i)=>el.textContent=t.projectDesc[i]||el.textContent);
    $$('#projects .project-links a').forEach((el,i)=>{el.textContent=([t.liveDemo,t.sourceCode,t.viewDesign,t.caseStudy,t.liveDemo,t.sourceCode,t.liveDemo,t.sourceCode][i]||el.textContent)+' ↗';});
    setText('#projects .note',t.projectNote);
    setText('#contact .eyebrow',t.contactEyebrow);setText('.contact-copy h2',t.contactTitle,true);setText('.contact-copy>p:not(.eyebrow)',t.contactDesc);
    const labels=$$('#contactForm label');[t.yourName,t.yourEmail,t.yourMessage].forEach((v,i)=>{if(labels[i])labels[i].textContent=v;});
    $('#name').placeholder=t.namePlaceholder;$('#message').placeholder=t.messagePlaceholder;setText('#contactForm button',t.sendEmail+' <span>↗</span>',true);setText('#formNote',t.formNote);
    setText('.footer>a:last-child',t.footerTop+' ↑');
    setText('#career .eyebrow',t.careerEyebrow);setText('#career h2',t.careerTitle,true);setText('#career .section-heading>p:last-child',t.careerSubtitle);
    setText('.career-label',t.careerVisionLabel);setText('.career-description',t.careerDescription);setText('.career-motivation',t.careerMotivation);
    setText('[data-i18n="usaDescription"]',t.usaDescription);setText('[data-i18n="usaFocus"]',t.usaFocus);setText('[data-i18n="japanDescription"]',t.japanDescription);setText('[data-i18n="japanFocus"]',t.japanFocus);setText('[data-i18n="koreaDescription"]',t.koreaDescription);setText('[data-i18n="koreaFocus"]',t.koreaFocus);setText('.career-mantra',t.careerMantra);
    $$('#languageMenu [data-lang]').forEach(b=>b.classList.toggle('selected',b.dataset.lang===lang));
    localStorage.setItem('portfolio-language',lang);
    setTimeout(()=>document.body.classList.remove('language-changing'),180);
    startTyping(t.roles);
  }
  langToggle?.addEventListener('click',()=>{const open=langMenu.classList.toggle('open');langToggle.setAttribute('aria-expanded',String(open));});
  $$('#languageMenu [data-lang]').forEach(btn=>btn.addEventListener('click',()=>{applyLanguage(btn.dataset.lang);langMenu.classList.remove('open');langToggle.setAttribute('aria-expanded','false');}));
  document.addEventListener('click',e=>{if(!e.target.closest('.language-switcher')){langMenu?.classList.remove('open');langToggle?.setAttribute('aria-expanded','false');}});
  let typeTimer;function startTyping(roles){clearTimeout(typeTimer);const target=$('#typingText');if(!target)return;let ri=0,ci=0,del=false;function loop(){if(!$('#typingText'))return;const word=roles[ri];target.textContent=word.substring(0,ci);if(!del&&ci<word.length)ci++;else if(del&&ci>0)ci--;else if(!del){del=true;typeTimer=setTimeout(loop,1000);return;}else{del=false;ri=(ri+1)%roles.length;}typeTimer=setTimeout(loop,del?38:75);}loop();}
  const saved=localStorage.getItem('portfolio-language');applyLanguage(translations[saved]?saved:'id');

  const header=$('.site-header'),backTop=$('#backTop'),sections=$$('main section[id]'),navAnchors=$$('.nav-links a');
  function onScroll(){header.classList.toggle('scrolled',window.scrollY>25);backTop.classList.toggle('show',window.scrollY>500);let current='home';sections.forEach(s=>{if(window.scrollY>=s.offsetTop-180)current=s.id;});navAnchors.forEach(a=>a.classList.toggle('active',a.getAttribute('href')===`#${current}`));}
  window.addEventListener('scroll',onScroll,{passive:true});onScroll();backTop.addEventListener('click',()=>window.scrollTo({top:0,behavior:'smooth'}));
  const menuToggle=$('#menuToggle'),navLinks=$('#navLinks');menuToggle.addEventListener('click',()=>{const open=navLinks.classList.toggle('open');menuToggle.setAttribute('aria-expanded',String(open));});
  navAnchors.forEach(a=>a.addEventListener('click',()=>{navLinks.classList.remove('open');menuToggle.setAttribute('aria-expanded','false');}));
  const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('visible','in-view');const bar=entry.target.querySelector('.skill-track i');if(bar)bar.style.setProperty('--level',`${bar.dataset.level}%`);observer.unobserve(entry.target);}}),{threshold:.13});
  $$('.reveal,.skill-card').forEach(el=>observer.observe(el));
  const filterButtons=$$('.filter-btn'),projectCards=$$('.project-card');filterButtons.forEach(button=>button.addEventListener('click',()=>{filterButtons.forEach(b=>b.classList.remove('active'));button.classList.add('active');projectCards.forEach(card=>card.classList.toggle('hide',button.dataset.filter!=='all'&&card.dataset.category!==button.dataset.filter));}));
  const lightbox=$('#lightbox'),lightboxImage=$('#lightboxImage');function closeLightbox(){lightbox.classList.remove('open');document.body.style.overflow='';}
  $$('[data-lightbox]').forEach(button=>button.addEventListener('click',()=>{const image=button.querySelector('img');if(!image||!image.getAttribute('src'))return;lightboxImage.src=button.dataset.lightbox;lightbox.classList.add('open');document.body.style.overflow='hidden';}));
  $('#closeLightbox').addEventListener('click',closeLightbox);lightbox.addEventListener('click',e=>{if(e.target===lightbox)closeLightbox();});document.addEventListener('keydown',e=>{if(e.key==='Escape')closeLightbox();});
  $('#contactForm').addEventListener('submit',e=>{e.preventDefault();const form=new FormData(e.currentTarget);const destination='narendrailham10@gmail.com';const subject=encodeURIComponent(`Portfolio message from ${form.get('name')}`);const body=encodeURIComponent(`Name: ${form.get('name')}\nEmail: ${form.get('email')}\n\nMessage:\n${form.get('message')}`);setText('#formNote',translations[currentLang].formNote);window.location.href=`mailto:${destination}?subject=${subject}&body=${body}`;});
  const glow=$('.cursor-glow');if(window.matchMedia('(hover: hover) and (pointer: fine)').matches)window.addEventListener('pointermove',e=>{glow.style.left=`${e.clientX}px`;glow.style.top=`${e.clientY}px`;},{passive:true});
  $('#year').textContent=new Date().getFullYear();
});
