/* ==========================================================
   OpenPaths 详情页 + work 封面：所有文字和图片路径都在这里改
   图片放在 images/work/openpaths/（没放的图会显示代码画的占位）
   ========================================================== */
window.OPENPATHS = {

  /* ---------- 图片 ---------- */
  /* logo：有 logo 图片时写路径，例如 'images/work/openpaths/logo.png'；留空 '' 就用代码画的图标 */
  assets: {
    logo:  ''
  },

  /* 手机里的画面：从真实原型截下来的 390×844 截图
     （封面动画里的点击位置是按这些截图上的按钮对准的，换截图时版式不要变） */
  screens: {
    welcome:     'images/work/openpaths/screens/01-welcome.jpg',
    login:       'images/work/openpaths/screens/02-login.jpg',
    loginFilled: 'images/work/openpaths/screens/02-login-filled.jpg',
    name:        'images/work/openpaths/screens/03-name.jpg',
    chat:        'images/work/openpaths/screens/04-chat.jpg',
    resources:   'images/work/openpaths/screens/05-resources.jpg',
    profile:     'images/work/openpaths/screens/06-profile.jpg'
  },

  /* ---------- 详情页顶部的广告片 ----------
     scenes：字幕（at = 从第几秒开始；一轮约 16 秒，每句至少显示 1.8 秒），下面的进度点也按这个分段
     chat：聊天页里模拟的对话（气泡样式照原型画；回复和资源卡片是演示用的示意内容） */
  ad: {
    email: 'you@tufts.edu',
    scenes: [
      { at: 0,    caption: '11:47 pm. Everything feels like too much.' },
      { at: 3.0,  caption: 'Sign in with a school email — no password.' },
      { at: 5.6,  caption: 'Skip what you don’t need.' },
      { at: 7.4,  caption: 'Say it in your own words.' },
      { at: 9.4,  caption: 'One clear next step, right on campus.' },
      { at: 11.4, caption: 'OpenPaths — turning uncertainty into clear next steps.' }
    ],
    chat: {
      starter: "I'm feeling really overwhelmed with everything",
      replies: [
        'That sounds like a lot to carry — and you’re not alone in feeling this way.',
        'A good first step could be a free counseling session on campus. Here’s one that fits:'
      ],
      card: {
        tag: 'Recommended for you',
        name: 'CMHS Individual Counseling',
        meta: 'Free for eligible students · Walk in at 120 Curtis St',
        link: 'Book via go.tufts.edu/portal →'
      }
    }
  },

  /* 详情页顶部的原型链接 */
  prototype: {
    url: 'https://cool-daily-84121000.figma.site/',
    label: 'try the live prototype ↗'
  },

  /* 广告片开场时手机的位置和大小：x / y 是中心位置（%），w 是宽度（卡片宽度的 %） */
  phoneStart: { x: 50, y: 50, w: 15 },

  /* ---------- ① 开头 ---------- */
  title: 'OpenPaths',
  tagline: 'Turning uncertainty into clear next steps.',
  subline: 'A small step toward SDG 3 — good health and well-being for every student.',
  facts: [
    { label: 'Role',     value: 'CEO & Product Lead' },
    { label: 'Team',     value: 'Avery, Tina, Tong, Emma, Cloe' },
    { label: 'Timeline', value: 'Spring 2026' },
    { label: 'Tools',    value: 'Figma, LLM prompting, analytics' }
  ],

  /* ---------- ② The problem ---------- */
  problem: {
    heading: 'The problem',
    cards: [
      { title: 'No clear next step',     text: 'Students feel overwhelmed and unsure which resource fits their situation.' },
      { title: 'High-friction barriers', text: 'Stigma, insurance confusion and scheduling make help-seeking harder.' },
      { title: 'Underused resources',    text: "Students often don't know what exists or how to access it." }
    ],
    quotes: [
      "I didn't know what was covered by my insurance or where to even start.",
      'There are so many options but no clear next step.'
    ],
    quoteBy: '— Tufts student',
    stat: { value: 80, suffix: '', label: 'stakeholder interviews' }
  },

  /* ---------- ③ Try it：决策树 demo（真实流程的 4 步简化版） ----------
     steps：4 层问题，short 是左边树上节点的短名字
     第 1 步选 crisis: true 的选项 → 直接跳到危机卡片
     resources：结果卡片；match 是“选了哪个答案就加几分”，每次取分数最高的 3 张 */
  tryIt: {
    heading: 'Try it',
    intro: 'The real app asks 7 short questions before recommending anything. Here’s the 4-step version.',
    steps: [
      { id: 'safety', question: 'Are you safe right now?', options: [
        { id: 'safe',    label: 'I’m safe',     short: 'Safe' },
        { id: 'notsure', label: 'I’m not sure', short: 'Not sure', crisis: true }
      ] },
      { id: 'topic', question: 'What do you want help with?', options: [
        { id: 'academic',      label: 'Academic stress',     short: 'Academic' },
        { id: 'mood',          label: 'Anxiety or low mood', short: 'Mood' },
        { id: 'relationships', label: 'Relationships',       short: 'Relationships' },
        { id: 'unsure',        label: 'Not sure',            short: 'Unsure' }
      ] },
      { id: 'style', question: 'What feels right for you?', options: [
        { id: 'counselor', label: 'Talk to a counselor', short: 'Counselor' },
        { id: 'peer',      label: 'Talk to a peer',      short: 'Peer' },
        { id: 'explore',   label: 'Just explore',        short: 'Explore' }
      ] },
      { id: 'when', question: 'When do you need support?', options: [
        { id: 'today',    label: 'Today',          short: 'Today' },
        { id: 'week',     label: 'This week',      short: 'This week' },
        { id: 'planning', label: 'Planning ahead', short: 'Later' }
      ] }
    ],
    resources: [
      { name: 'Counseling and Mental Health Service', text: 'Free professional support for students.',
        match: { mood: 3, relationships: 2, unsure: 2, counselor: 4, today: 1, week: 1 } },
      { name: 'Ears for Peers', text: 'Anonymous listening from fellow students.',
        match: { mood: 1, relationships: 3, unsure: 2, peer: 4, today: 1 } },
      { name: 'Student Support', text: 'Help with academic stress and deadlines.',
        match: { academic: 4, unsure: 1, explore: 2, week: 1, planning: 1 } },
      { name: 'Academic Resource Center', text: 'Tutoring, study strategies and time-management coaching.',
        match: { academic: 3, explore: 2, planning: 2 } }
    ],
    crisis: { text: 'Call or text 988 — available 24/7' },
    disclaimer: 'Demo only. If you need help now, call or text 988.'
  },

  /* ---------- ④ The product ---------- */
  product: {
    heading: 'The product',
    tabs: [
      { id: 'chat',      label: 'Chat',      screen: 'images/work/openpaths/screens/04-chat.jpg' },
      { id: 'resources', label: 'Resources', screen: 'images/work/openpaths/screens/05-resources.jpg' },
      { id: 'profile',   label: 'Profile',   screen: 'images/work/openpaths/screens/06-profile.jpg' }
    ],
    /* 左边 3 个、右边 3 个；tabs 写这个功能对应哪几个屏幕（切到时高亮） */
    features: [
      { label: 'Personalized matching', side: 'left',  tabs: ['chat', 'resources'] },
      { label: 'Context-aware chat',    side: 'left',  tabs: ['chat'] },
      { label: 'Easy next steps',       side: 'left',  tabs: ['resources'] },
      { label: 'Campus resource map',   side: 'right', tabs: ['resources'] },
      { label: 'Urgency-aware routing', side: 'right', tabs: ['chat', 'resources'] },
      { label: 'Privacy-first design',  side: 'right', tabs: ['profile'] }
    ]
  },

  /* ---------- ⑤ Pilot ---------- */
  pilot: {
    heading: 'Pilot',
    tested: {
      title: 'What we tested',
      items: ['Do students complete the flow?', 'Do they click into real resources?', 'Do ads drive real usage?']
    },
    learned: {
      title: 'What we learned',
      items: [
        'Students want fast help, not long processes',
        'Many feel stuck between therapy sessions',
        'Some trust AI for first steps, not deep support',
        'Clear guidance matters more than just “talking”'
      ]
    },
    stat: { value: 70, suffix: '%', label: 'click-through rate' }
  },

  /* ---------- ⑥ Estimated financials：5 年预测收入折线图 ----------
     revenue：每年的收入（单位：千美元），label 是图上起点/终点显示的文字 */
  financials: {
    heading: 'Estimated financials',
    revenue: [
      { year: 'Year 1', value: 125,  label: '$125K' },
      { year: 'Year 2', value: 278,  label: '$278K' },
      { year: 'Year 3', value: 458,  label: '$458K' },
      { year: 'Year 4', value: 702,  label: '$702K' },
      { year: 'Year 5', value: 1030, label: '$1.03M' }
    ],
    points: ['EBITDA-positive from Year 1', 'Schools subscribe, students use it free'],
    source: 'Projections from our ENT141 financial model.'
  },

  /* ---------- ⑦ Year-5 impact goals ---------- */
  impact: {
    heading: 'Year-5 impact goals',
    /* tag：数字下面的 SDG 小标签 */
    goals: [
      { value: 200, suffix: '+', label: 'schools onboarded',                         tag: 'SDG 3.8' },
      { value: 80,  suffix: '%', label: 'of students matched to the right resource', tag: 'SDG 3.4' },
      { value: 50,  suffix: '%', label: 'faster access to support',                  tag: 'SDG 3.D' }
    ],
    note: 'These are goals for year five, not results we have already achieved.'
  },

  /* ---------- ⑧ 结尾 ---------- */
  credit: {
    line: 'Built in ENT141 · Entrepreneurship for Social Impact, Tufts University',
    team: ['Avery Sun', 'Tina', 'Tong', 'Emma', 'Cloe']
  },
  prev: { route: 'work/tcssa',      label: 'TCSSA' },
  next: { route: 'work/vice-versa', label: 'Vice Versa' }
};
