export const dashboardMetrics = {
  ideasAnalyzed: 1247,
  successRate: 87.3,
  marketOpportunities: 367,
  activeUsers: 8921,
};

export const marketTrendsData = {
  labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
  datasets: [{
    label: 'Market Opportunities',
    data: [65, 78, 89, 95, 102, 118],
    borderColor: 'hsl(173, 80%, 25%)',
    backgroundColor: 'hsla(173, 80%, 25%, 0.1)',
    fill: true,
    tension: 0.4
  }]
};

export const categoriesData = {
  labels: ['SaaS', 'E-commerce', 'HealthTech', 'FinTech', 'EdTech'],
  datasets: [{
    data: [278, 156, 203, 89, 134],
    backgroundColor: [
      'hsl(173, 80%, 25%)',
      'hsl(153, 94%, 20%)',
      'hsl(38, 92%, 50%)',
      'hsl(20, 90%, 48%)',
      'hsl(210, 24%, 16%)'
    ]
  }]
};

export const categoryChartData = {
  ecommerce: { data: [12, 19, 8, 15, 22], count: 156 },
  health: { data: [18, 25, 14, 28, 35], count: 203 },
  fintech: { data: [8, 12, 6, 18, 24], count: 89 },
  edtech: { data: [15, 22, 11, 19, 28], count: 134 },
  saas: { data: [25, 35, 20, 40, 55], count: 278 },
  sustainability: { data: [5, 8, 4, 12, 16], count: 67 }
};

export const trendChartData = {
  ai: { data: [20, 35, 45, 65, 80], label: 'AI & Machine Learning' },
  blockchain: { data: [15, 25, 30, 35, 42], label: 'Blockchain & Web3' },
  remote: { data: [40, 55, 65, 70, 75], label: 'Remote Work Tools' },
  sustainability: { data: [10, 18, 28, 45, 62], label: 'Green Tech' }
};

export const marketAnalysisData = {
  marketTiming: {
    growing: { score: 9, items: [
      { title: 'Growing Resale Market', description: 'The global resale market is projected to reach $367 billion by 2029' },
      { title: 'AI & ML Advancements', description: 'AI advancements enable automatic pricing and listing optimization' }
    ]},
    technological: { score: 8, items: [
      { title: 'AI & ML Advancements', description: 'AI advancements enable automatic pricing and listing optimization' },
      { title: 'Proven Models & APIs', description: 'Established APIs and success of similar platforms reduce integration risks' }
    ]},
    regulatory: { score: 8, items: [
      { title: 'Supportive Regulatory Environment', description: 'Governments are encouraging resale and circular economy practices' }
    ]},
    risk: { score: 8, items: [
      { title: 'Proven Models & APIs', description: 'Established APIs and success of similar platforms reduce integration risks' }
    ]},
    competitive: { score: 9, items: [
      { title: 'Open Strategic Gap', description: 'Current platforms lack seamless cross-listing capabilities' }
    ]},
    supporting: { score: 9, items: [
      { title: 'Secondhand Market Size', description: 'The U.S. secondhand market reached $43 billion in 2023, growing 11% annually' }
    ]},
    timing: { score: 5, items: [
      { title: 'API Restrictions', description: 'Potential changes to marketplace API policies could affect platform integrations' }
    ]},
    whyWait: { score: 9, items: [
      { title: 'Capitalize on AI & Market Trends', description: 'Launching now captures first-mover advantages in AI integration' }
    ]}
  }
};

export const proofSignalsData = {
  emotional: [
    { title: 'Reddit Community Activity', description: 'subreddit has 108k members, r/Flipping 147k, indicating strong interest in streamlining selling processes' },
    { title: 'Search Demand for Solutions', description: 'Continued upward trend in searches for "best apps to sell things" shows consistent frustration with current options' }
  ],
  timeSensitive: [
    { title: 'YouTube View Counts', description: 'Videos on selling and reselling apps often exceed 10k views, indicating urgency for quick and easy solutions' },
    { title: 'Google Trends', description: 'Search term "best apps to sell stuff" shows consistent high volume, reflecting time-scarcity in manual selling processes' }
  ],
  systemic: [
    { title: 'Platform Fragmentation', description: 'Managing selling across eBay, Etsy, and others creates a challenge, highlighting systemic barriers' },
    { title: 'Real-Time AI Vision', description: 'Challenges in accurate AI pricing and item recognition might existing systemic barriers' }
  ],
  community: [
    { title: 'Reddit and Facebook Groups', description: 'subreddit has 839k members, and high engagement in Facebook groups for selling' },
    { title: 'Search Volume Trends', description: 'Strong search volume optimizes "Mercari app" and "Mercari app" reflect a community keen on' }
  ]
};

export const marketGapData = {
  underserved: [
    { title: 'Casual Home Declutterers', description: 'This group is interested in selling a few items without extensive time investment' },
    { title: 'Multi-Platform Listing Automation', description: 'Managing multiple listing across platforms like eBay and Etsy is cumbersome and time-consuming' }
  ],
  geographic: [
    { title: 'Suburban and Rural Areas', description: 'These regions are underserved by current e-commerce platforms' }
  ],
  integration: [
    { title: 'Estate and Relocation Services', description: 'By partnering with estate or relocation service providers, there is an opportunity to offer listing services' }
  ],
  differentiation: [
    { title: 'AI-Powered Pricing Accuracy', description: 'Leveraging advanced AI capabilities for pricing suggestions can offer a clear differentiation' },
    { title: 'Effortless User Experience', description: 'Emphasizing simplicity and ease of use can attract users who are deterred by complex listing procedures' }
  ]
};
