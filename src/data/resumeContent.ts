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
      'Software engineer with 5+ years of experience building enterprise web applications with React, Vue, and TypeScript. Experienced in developing features within modular frontend architecture, integrating external services, and solving complex production problems, while leveraging AI coding tools in daily workflows to balance delivery speed with code quality.',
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
        'Jest',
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
          title: 'Micro-Frontend Development & Rapid Feature Deployment',
          items: [
            {
              title:
                "Co-developed and maintained the ASUS xHIS healthcare platform, implementing 50+ micro-frontend widgets using the team's in-house state-management framework and modular architecture.",
            },
            {
              title:
                'Developed and deployed critical healthcare features, reducing cross-module dependencies and leveraging the micro-frontend architecture for faster, more flexible widget-level releases.',
            },
          ],
        },
        {
          title: 'Multi-Tenant Customization',
          items: [
            {
              title:
                'Implemented and maintained multi-hospital customizations by extracting client-specific business/UI logic into separate modules, keeping custom code isolated from the core platform.',
            },
          ],
        },
        {
          title: 'Frontend Observability & Production Debugging',
          items: [
            {
              title:
                'Integrated frontend logging with Azure Application Insights for SLA monitoring and feature tracking, reducing production issue diagnosis time from hours to minutes.',
            },
          ],
        },
        {
          title: 'API Integration & Adapter Design',
          items: [
            {
              title:
                'Implemented adapters within the API abstraction layer to integrate services from different sources, such as the NHI and third-party HIS vendors, behind a common interface.',
            },
          ],
        },
        {
          title: 'AI-Assisted Development & Workflow',
          items: [
            {
              title:
                "Leveraged AI coding agents within the team's automated workflow (task analysis, debugging, and PR review), while maintaining shared development guidelines and custom skills.",
            },
          ],
        },
      ],
    },
    {
      title: 'Frontend Engineer',
      company: { name: '91APP', url: 'https://www.91app.com' },
      startDate: new Date(2020, 8),
      endDate: new Date(2022, 4),
      description: [
        {
          title:
            'Developed core e-commerce SaaS features, including logistics services, coupon systems, and login security (Google reCAPTCHA).',
        },
        {
          title:
            'Implemented customized CMS components for retail clients, such as advertising layouts and product pages.',
        },
      ],
    },
    {
      title: 'R&D Engineer',
      company: { name: 'CTCI Corporation', url: 'https://www.ctci.com' },
      startDate: new Date(2016, 8),
      endDate: new Date(2020, 3),
      description: [
        {
          title:
            'Assisted in process engineering design for international EPC projects.',
        },
        {
          title:
            'Co-developed internal process design tools and engineering data exchange platforms to automate engineering workflows.',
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
      title: 'Teaching Assistant',
      company: { name: 'WeHelp', url: 'https://wehelp.tw/academy' },
      startDate: new Date(2021, 11),
      endDate: new Date(2023, 11),
      description: [
        {
          title:
            'Mentored 100+ trainees transitioning into junior software engineering roles.',
        },
      ],
    },
    {
      title: 'Trainee',
      company: { name: 'AppWorks School', url: 'https://school.appworks.tw' },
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
        'Text emotion classification system for snippets, articles, and dialogues, using EmbeddingGemma and MLP / Transformer architectures for training and inference.',
      startDate: new Date(2026, 9),
      endDate: new Date(2026, 11),
      projectUrl: 'emotion-sense.feng-lin.info',
      repoUrl: 'github.com/fenglinchang996/EmotionSense',
    },
  ],
  education: [
    {
      school: 'National Taiwan University',
      degree: 'Master of Science - MS',
      fieldOfStudy: 'Chemical Engineering',
      startDate: new Date(2014, 8),
      endDate: new Date(2016, 7),
    },
    {
      school: 'National Taiwan University',
      degree: 'Bachelor of Science - BS',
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
      '擁有 5 年以上開發經驗的軟體工程師，使用 React、Vue 與 TypeScript 等前端技術進行網頁應用程式開發。擅長模組化前端開發、整合外部服務與解決複雜的工程問題，並熟悉運用 AI 工具進行協作與程式碼審查，在交付效率與品質之間取得平衡。',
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
        'Jest',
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
          title: '微前端架構（Micro-Frontends）與快速功能發布',
          items: [
            {
              title:
                '共同開發與維護 ASUS xHIS 智慧醫療平台，使用團隊自研狀態管理框架與模組架構實作 50 個以上微前端元件。',
            },
            {
              title:
                '開發並部署醫療資訊核心功能，降低跨模組相依性，藉由微前端架構實現更快速、更具彈性的元件層級版本發布。',
            },
          ],
        },
        {
          title: '多租戶（Multi-Tenant）客製化',
          items: [
            {
              title:
                '抽離客製化業務與 UI 邏輯為獨立套件或模組，實現多間醫院客製化需求，將客戶專屬程式碼與核心平台解耦。',
            },
          ],
        },
        {
          title: '前端可觀測性（Observability）與線上環境偵錯',
          items: [
            {
              title:
                '實作前端日誌，運用 Azure Application Insights 進行 SLA 監控與功能使用追蹤，並有效將線上問題除錯時間從數小時縮減至數十分鐘。',
            },
          ],
        },
        {
          title: 'API 整合與轉接器（Adapters）設計',
          items: [
            {
              title:
                '針對不同來源的 API 服務，例如健保署與第三方 HIS 廠商，在既有的 API 抽象層上實作轉接器，將不同 API 封裝為統一介面。',
            },
          ],
        },
        {
          title: 'AI 輔助開發與團隊工作流',
          items: [
            {
              title:
                '運用 AI Coding Agent，在團隊建構的自動化流程（任務分析、除錯與 PR 審查）下進行開發，並維護共用的開發規範文件與 Skills。',
            },
          ],
        },
      ],
    },
    {
      title: '前端工程師',
      company: { name: '91APP', url: 'https://www.91app.com' },
      startDate: new Date(2020, 8),
      endDate: new Date(2022, 4),
      description: [
        {
          title:
            '開發電商 SaaS 核心功能，例如物流服務、優惠券系統與登入安全機制（Google reCAPTCHA）等。',
        },
        {
          title: '為零售客戶實作客製化 CMS 元件，例如廣告版面與商品頁面等。',
        },
      ],
    },
    {
      title: '研發工程師',
      company: { name: '中鼎工程', url: 'https://www.ctci.com' },
      startDate: new Date(2016, 8),
      endDate: new Date(2020, 3),
      description: [
        {
          title: '協助執行國際 EPC 統包案的方法設計。',
        },
        {
          title:
            '與跨部門合作打造方法設計工具與工程資料交換平台，實現國際 EPC 專案工作流程的自動化。',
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
            '完成為期 20 週的深度學習培訓，涵蓋 MLP 實作、NLP 流程，以及 PyTorch 實作 CNN、GAN 與 Transformer。',
        },
      ],
    },
    {
      title: '助教',
      company: { name: 'WeHelp', url: 'https://wehelp.tw/academy' },
      startDate: new Date(2021, 11),
      endDate: new Date(2023, 11),
      description: [
        { title: '協助輔導 100 位以上學員轉職成為初階軟體工程師。' },
      ],
    },
    {
      title: '學員',
      company: { name: 'AppWorks School', url: 'https://school.appworks.tw' },
      startDate: new Date(2020, 3),
      endDate: new Date(2020, 8),
      description: [
        {
          title:
            '完成為期 16 週的前端軟體培訓計畫，透過專案實作累積開發經驗，成功轉職為軟體工程師。',
        },
      ],
    },
  ],
  projects: [
    {
      title: 'EmotionSense',
      briefDescription:
        '涵蓋短句、文章與對話的文本情緒分類系統，使用 EmbeddingGemma 與 MLP / Transformer 架構進行訓練與推論。',
      startDate: new Date(2026, 9),
      endDate: new Date(2026, 11),
      projectUrl: 'emotion-sense.feng-lin.info',
      repoUrl: 'github.com/fenglinchang996/EmotionSense',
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
