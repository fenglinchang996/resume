import type { ResumeContent } from '@/types/resumeContent';

export const resumeContentEN: ResumeContent = {
  about: {
    name: 'Feng-Lin Chang',
    headline: 'Software Engineer',
    contact: {
      email: 'paulespling@gmail.com',
      linkedin: 'linkedin.com/in/fenglinchang',
      github: 'github.com/fenglinchang996',
    },
    summary:
      'Software engineer with 5+ years of experience building complex systems across domains such as healthcare and e-commerce. Skilled in modular frontend development and client-specific customization, using AI coding tools for collaboration and code review to balance delivery speed with code quality.',
  },
  skills: [
    {
      title: 'Languages',
      skillList: ['JavaScript / TypeScript', 'Python'],
    },
    {
      title: 'Frontend',
      skillList: [
        'Vue',
        'React',
        'Micro-Frontends',
        'Jest / Vitest',
        'Tailwind CSS / UnoCSS',
      ],
    },
    {
      title: 'AI',
      skillList: ['NLP / Transformer', 'PyTorch', 'AI Coding Agent'],
    },
    {
      title: 'Tools',
      skillList: ['Docker', 'GCP Cloud Run', 'Azure Application Insights'],
    },
  ],
  workExperience: [
    {
      title: 'Software Engineer (Frontend-Focused)',
      company: { name: 'ASUS AICS', url: 'https://aics.asus.com' },
      startDate: new Date(2022, 9),
      endDate: new Date(2026, 7),
      description: [
        {
          title: 'Healthcare Systems & Micro-Frontend Development',
          items: [
            {
              title:
                'Co-developed and maintained the ASUS xHIS healthcare platform, implementing core clinical features across outpatient, inpatient, and nursing systems.',
            },
            {
              title:
                'Built 50+ widgets on a micro-frontend architecture, reducing cross-module dependencies and enabling independent releases for faster feature delivery.',
            },
          ],
        },
        {
          title: 'Multi-Hospital Customization',
          items: [
            {
              title:
                'Modularized hospital-specific customizations and decoupled them from the core platform, reducing ongoing maintenance costs.',
            },
          ],
        },
        {
          title: 'Frontend Observability & Production Troubleshooting',
          items: [
            {
              title:
                'Added frontend logging, used Azure App Insights to query and analyze logs, and was responsible for diagnosing production issues.',
            },
          ],
        },
        {
          title: 'AI-Assisted Development & Workflow',
          items: [
            {
              title:
                "Leveraged AI coding agents within the team's automated workflow (task analysis, debugging, and PR review), verifying the results and maintaining shared development guidelines and custom agent skills.",
            },
          ],
        },
      ],
      skills: ['Vue', 'TypeScript', 'Micro-Frontends', 'Jest', 'UnoCSS'],
    },
    {
      title: 'Frontend Engineer',
      company: { name: '91APP', url: 'https://www.91app.com' },
      startDate: new Date(2020, 8),
      endDate: new Date(2022, 4),
      description: [
        {
          title:
            'Developed core e-commerce SaaS features, including logistics services and coupon systems.',
        },
        {
          title:
            'Developed configuration options for the CMS, enabling retail clients to customize advertising and product page layouts themselves.',
        },
      ],
      skills: ['React', 'TypeScript', 'Redux'],
    },
    {
      title: 'R&D Engineer',
      company: { name: 'CTCI Corporation', url: 'https://www.ctci.com' },
      startDate: new Date(2016, 8),
      endDate: new Date(2020, 3),
      description: [
        {
          title:
            'Contributed to process design for international engineering projects.',
        },
        {
          title:
            'Collaborated across departments to develop in-house process design tools and engineering data exchange platforms, helping automate engineering workflows.',
        },
      ],
    },
  ],
  otherExperience: [
    {
      title: 'Trainee (Deep Learning)',
      company: {
        name: 'WeHelp',
        url: 'https://wehelp.tw/academy/ai-engineer',
      },
      startDate: new Date(2026, 5),
      endDate: new Date(2026, 10),
      description: [
        {
          title:
            'Completed a 20-week deep learning program covering MLP implementation, NLP pipelines, and building CNN, GAN, and Transformer models with PyTorch.',
        },
      ],
    },
    {
      title: 'Teaching Assistant (Part-time)',
      company: { name: 'WeHelp', url: 'https://wehelp.tw/academy' },
      startDate: new Date(2021, 11),
      endDate: new Date(2023, 11),
      description: [
        {
          title:
            'Mentored 100+ trainees preparing for a career change into software engineering.',
        },
      ],
    },
    {
      title: 'Trainee',
      company: { name: 'AppWorks School' },
      startDate: new Date(2020, 3),
      endDate: new Date(2020, 8),
      description: [
        {
          title:
            'Completed a 16-week frontend software engineering program with hands-on web development projects.',
        },
      ],
    },
  ],
  projects: [
    {
      title: 'EmotionSense',
      briefDescription:
        'Side project: a text emotion classification system for snippets, articles, and dialogues, using EmbeddingGemma and MLP / Transformer architectures, covering model training, backend API, web UI, and deployment.',
      startDate: new Date(2026, 9),
      endDate: new Date(2026, 11),
      projectUrl: 'emotion-sense.feng-lin.info',
      repoUrl: 'github.com/fenglinchang996/EmotionSense',
      skills: [
        'PyTorch',
        'FastAPI',
        'React',
        'TypeScript',
        'Docker',
        'GCP Cloud Run',
      ],
    },
  ],
  education: [
    {
      school: 'National Taiwan University',
      degree: 'Master of Science (M.S.)',
      fieldOfStudy: 'Chemical Engineering',
      startDate: new Date(2014, 8),
      endDate: new Date(2016, 7),
    },
    {
      school: 'National Taiwan University',
      degree: 'Bachelor of Science (B.S.)',
      fieldOfStudy: 'Chemical Engineering',
      startDate: new Date(2008, 8),
      endDate: new Date(2013, 7),
    },
  ],
};

export const resumeContentZHT: ResumeContent = {
  about: {
    name: '張峰林',
    headline: '軟體工程師',
    contact: {
      email: 'paulespling@gmail.com',
      linkedin: 'linkedin.com/in/fenglinchang',
      github: 'github.com/fenglinchang996',
    },
    summary:
      '擁有 5 年以上軟體開發經驗的工程師，曾參與建置醫療與電商等領域的複雜系統。擅長模組化前端開發，能因應不同客戶的客製化需求，並熟悉運用 AI 工具進行協作與程式碼審查，在交付效率與品質之間取得平衡。',
  },
  skills: [
    {
      title: '程式語言',
      skillList: ['JavaScript / TypeScript', 'Python'],
    },
    {
      title: '前端',
      skillList: [
        'Vue',
        'React',
        'Micro-Frontends',
        'Jest / Vitest',
        'Tailwind CSS / UnoCSS',
      ],
    },
    {
      title: 'AI',
      skillList: ['NLP / Transformer', 'PyTorch', 'AI Coding Agent'],
    },
    {
      title: '工具',
      skillList: ['Docker', 'GCP Cloud Run', 'Azure Application Insights'],
    },
  ],
  workExperience: [
    {
      title: '軟體工程師（前端）',
      company: { name: 'ASUS AICS', url: 'https://aics.asus.com' },
      startDate: new Date(2022, 9),
      endDate: new Date(2026, 7),
      description: [
        {
          title: '醫療系統與微前端（Micro-Frontends）開發',
          items: [
            {
              title:
                '共同開發與維護 ASUS xHIS 智慧醫療平台，實作醫療核心功能，涵蓋門診、住院與護理系統。',
            },
            {
              title:
                '運用微前端架構實作 50 個以上功能元件，降低跨模組相依性，讓各元件能獨立發布，加快功能交付。',
            },
          ],
        },
        {
          title: '多醫院客製化',
          items: [
            {
              title:
                '將各醫院的客製化需求模組化，與核心平台解耦，降低後續維護成本。',
            },
          ],
        },
        {
          title: '前端可觀測性（Observability）與線上問題排查',
          items: [
            {
              title:
                '在前端加入日誌，並運用 Azure App Insights 查詢與分析日誌，負責線上問題的排查與定位。',
            },
          ],
        },
        {
          title: 'AI 輔助開發與團隊工作流',
          items: [
            {
              title:
                '運用 AI Coding Agent，在團隊建構的自動化流程（任務分析、除錯與 PR 審查）下進行開發，並負責驗證結果，同時維護共用的開發規範文件與 Agent Skills。',
            },
          ],
        },
      ],
      skills: ['Vue', 'TypeScript', 'Micro-Frontends', 'Jest', 'UnoCSS'],
    },
    {
      title: '前端工程師',
      company: { name: '91APP', url: 'https://www.91app.com' },
      startDate: new Date(2020, 8),
      endDate: new Date(2022, 4),
      description: [
        {
          title: '開發電商 SaaS 核心功能，例如物流服務與優惠券系統等。',
        },
        {
          title:
            '開發 CMS 的版面設定選項，讓零售客戶能自行配置廣告與商品頁版面。',
        },
      ],
      skills: ['React', 'TypeScript', 'Redux'],
    },
    {
      title: '研發工程師',
      company: { name: '中鼎工程', url: 'https://www.ctci.com' },
      startDate: new Date(2016, 8),
      endDate: new Date(2020, 3),
      description: [
        {
          title: '參與國際工程專案的製程設計。',
        },
        {
          title:
            '跨部門合作開發製程設計工具與工程資料交換平台，推動工程流程自動化。',
        },
      ],
    },
  ],
  otherExperience: [
    {
      title: '學員（深度學習）',
      company: {
        name: 'WeHelp',
        url: 'https://wehelp.tw/academy/ai-engineer',
      },
      startDate: new Date(2026, 5),
      endDate: new Date(2026, 10),
      description: [
        {
          title:
            '完成為期 20 週的深度學習培訓，涵蓋 MLP 實作、NLP 流程，以及使用 PyTorch 實作 CNN、GAN 與 Transformer 模型。',
        },
      ],
    },
    {
      title: '助教（兼職）',
      company: { name: 'WeHelp', url: 'https://wehelp.tw/academy' },
      startDate: new Date(2021, 11),
      endDate: new Date(2023, 11),
      description: [
        { title: '輔導 100 位以上準備轉職軟體工程師的學員。' },
      ],
    },
    {
      title: '學員',
      company: { name: 'AppWorks School' },
      startDate: new Date(2020, 3),
      endDate: new Date(2020, 8),
      description: [
        {
          title:
            '完成為期 16 週的前端工程培訓計畫，透過專案實作累積開發經驗。',
        },
      ],
    },
  ],
  projects: [
    {
      title: 'EmotionSense',
      briefDescription:
        '個人專案，涵蓋短句、文章與對話的文字情緒分類系統，使用 EmbeddingGemma 與 MLP / Transformer 架構，完成模型訓練、後端 API、網頁介面與部署。',
      startDate: new Date(2026, 9),
      endDate: new Date(2026, 11),
      projectUrl: 'emotion-sense.feng-lin.info',
      repoUrl: 'github.com/fenglinchang996/EmotionSense',
      skills: [
        'PyTorch',
        'FastAPI',
        'React',
        'TypeScript',
        'Docker',
        'GCP Cloud Run',
      ],
    },
  ],
  education: [
    {
      school: '國立台灣大學',
      degree: '碩士',
      fieldOfStudy: '化學工程',
      startDate: new Date(2014, 8),
      endDate: new Date(2016, 7),
    },
    {
      school: '國立台灣大學',
      degree: '學士',
      fieldOfStudy: '化學工程',
      startDate: new Date(2008, 8),
      endDate: new Date(2013, 7),
    },
  ],
};
