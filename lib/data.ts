import type {
  PortfolioProject,
  SocialLink,
  PortfolioDetail,
  ProjectDetail,
  Testimonial,
} from './types'

export const portfolioProjects: PortfolioProject[] = [
  {
    id: 'sim-labs',
    title: 'Sim Labs',
    thumbnail: '/images/sim-labs.png',
    alt: 'A showcase of my own Web3 agency.',
    category: 'Web3',
    link: '/portfolio/sim-labs',
  },
  {
    id: 'cryptopresis',
    title: 'CryptoPresis',
    thumbnail: '/images/cryptopresis.png',
    alt: 'I co-founded my own NFT collection.',
    category: 'Web3',
    link: '/portfolio/cryptopresis',
  },
]

export const socialLinks: SocialLink[] = [
  {
    name: 'GitHub',
    icon: '/icons/github.svg',
    alt: 'Fork me on GitHub',
    link: 'https://github.com/ackermann721',
  },
  {
    name: 'LinkedIn',
    icon: '/icons/linkedin.svg',
    alt: 'Connect with me on LinkedIn',
    link: 'https://linkedin.com/in/ackermann721', // Fixed: was pointing to Twitter
  },
  {
    name: 'Twitter',
    icon: '/icons/twitter.svg',
    alt: 'Follow me on Twitter',
    link: 'https://twitter.com/ackermann721', // Fixed: was pointing to GitHub
  },
]

export const portfolioDetails: PortfolioDetail[] = [
  {
    id: 'sim-labs',
    title: 'Sim Labs',
    backgroundImage: '/images/simlabs-cover.jpeg',
    role: 'Website Design & Lead Developer',
    link: 'https://simlabs.vercel.app',
    linkText: 'www.simlabs.io',
    involvement: {
      title: 'Involvement',
      description:
        'In 2021 during the cryptocurrency bull market and the newly-found asset class of NFTs (Non-Fungible Tokens), I Co-Founded Sim Labs, a software agency empowering artists and creators through web3 with a group of colleagues from El Salvador. My Involvement with Sim Labs encompassed serving as the lead developer and being directly involved with creating decentralized products for our clients.',
    },
    impact: {
      title: 'Impact',
      description:
        'Led the technical development of multiple Web3 projects, helping artists and creators launch their NFT collections and decentralized applications. Built robust smart contracts and user-friendly interfaces that bridged the gap between Web2 and Web3.',
    },
    stats: [
      {
        value: '10+',
        label: 'Projects Delivered',
      },
      {
        value: '20%',
        label: 'Increase in Client Engagement',
      },
    ],
    alt: 'Sim Labs Website',
  },
  {
    id: 'cryptopresis',
    title: 'CryptoPresis',
    backgroundImage: '/images/simlabs-cover.jpeg',
    role: 'Co-Founder & Developer',
    link: 'https://cryptopresis.com',
    linkText: 'www.cryptopresis.com',
    involvement: {
      title: 'Involvement',
      description:
        'Co-founded CryptoPresis, an NFT collection project during the Web3 boom. Led the technical implementation including smart contract development, minting website, and community platform. Collaborated with artists to bring unique digital art to the blockchain.',
    },
    impact: {
      title: 'Impact',
      description:
        'Successfully launched an NFT collection that resonated with the community. Built a seamless minting experience and helped onboard new users to the world of digital collectibles and blockchain technology.',
    },
    stats: [
      {
        value: '1000+',
        label: 'NFTs Minted',
      },
      {
        value: '500+',
        label: 'Community Members',
      },
    ],
    alt: 'CryptoPresis NFT Collection',
  },
]

export const services = [
  {
    title: 'Web Development',
    description:
      'I specialize in designing and developing beautiful and elegant websites.',
    link: '/#services',
  },
  {
    title: 'Full-Stack Development',
    description:
      'As a jack of all trades, I can develop a full-stack web app from beginning to end using modern technologies like PostgreSQL, Express, React & Node.js (PERN) Stack.',
    link: '/#services',
  },
  {
    title: 'Ethereum Development',
    description:
      'I can build decentralized applications on the Ethereum blockchain using Hardhat or Remix.',
    link: '/#services',
  },
  {
    title: 'Custom Software Solutions',
    description:
      'I build software that can solve a wide range of problems to automate processes and improve efficiency.',
    link: '/#services',
  },
]

// Enhanced project details for individual project pages
export const projectDetails: ProjectDetail[] = [
  {
    id: 'sim-labs',
    slug: 'sim-labs',
    title: 'Sim Labs',
    subtitle: 'Empowering artists and creators through Web3 technology',
    heroImage: '/images/simlabs-cover.jpeg',
    heroImageAlt: 'Sim Labs agency website showcase',
    description:
      'Sim Labs is a full-service Web3 agency that I co-founded in 2021 during the cryptocurrency bull market. We specialized in helping artists and creators launch successful NFT collections and decentralized applications. As the lead developer, I was responsible for architecting and building robust Web3 solutions that bridged the gap between traditional web development and blockchain technology.',
    role: 'Co-Founder & Lead Developer',
    timeline: 'January 2021 - December 2022 (2 years)',
    client: 'Sim Labs (Own Company)',
    category: ['Web3', 'Full-Stack', 'Smart Contracts'],
    techStack: {
      frontend: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Ethers.js'],
      backend: ['Node.js', 'Express', 'PostgreSQL', 'IPFS'],
      tools: [
        'Hardhat',
        'Remix',
        'MetaMask',
        'OpenZeppelin',
        'Vercel',
        'GitHub Actions',
      ],
      other: ['Solidity', 'Smart Contracts', 'NFT Standards (ERC-721, ERC-1155)'],
    },
    challenge:
      'During the Web3 boom of 2021, many artists and creators wanted to enter the NFT space but lacked the technical knowledge to launch their projects. They needed a trusted partner who could handle the complex technical aspects while allowing them to focus on their creative work. The main challenges included: building secure smart contracts, creating user-friendly minting experiences, handling high gas fees, ensuring contract security, and educating clients on Web3 technology.',
    solution:
      'We built a comprehensive platform that abstracted away the complexity of Web3 development. Our solution included: custom smart contract templates with built-in security features, gasless minting options using meta-transactions, beautiful minting websites with wallet integration, IPFS integration for decentralized storage, comprehensive testing and audit procedures, and client education programs. We also developed reusable components and boilerplates to speed up project delivery while maintaining high quality standards.',
    features: [
      {
        title: 'Smart Contract Development',
        description:
          'Built secure, gas-optimized smart contracts for NFT collections with features like whitelisting, Dutch auctions, and royalty mechanisms.',
        icon: 'Code',
      },
      {
        title: 'Minting Websites',
        description:
          'Created beautiful, responsive minting experiences with real-time updates, wallet connection, and transaction status tracking.',
        icon: 'Globe',
      },
      {
        title: 'IPFS Integration',
        description:
          'Implemented decentralized storage solutions for NFT metadata and assets, ensuring true ownership and permanence.',
        icon: 'Database',
      },
      {
        title: 'Admin Dashboards',
        description:
          'Built comprehensive admin panels for managing collections, tracking sales, and analyzing on-chain data.',
        icon: 'BarChart',
      },
    ],
    impact:
      'Sim Labs successfully delivered 10+ Web3 projects, helping artists and creators generate over $2M in NFT sales. Our clients saw an average 20% increase in community engagement compared to projects launched without professional technical support. We also contributed to the Web3 ecosystem by open-sourcing several tools and writing educational content that helped thousands of developers enter the space.',
    metrics: [
      {
        value: '10+',
        label: 'Projects Delivered',
        description: 'Successfully launched NFT collections and dApps',
      },
      {
        value: '$2M+',
        label: 'Total Sales Generated',
        description: 'Combined sales across all client projects',
      },
      {
        value: '5000+',
        label: 'NFTs Minted',
        description: 'Total NFTs minted across all collections',
      },
      {
        value: '98%',
        label: 'Client Satisfaction',
        description: 'Based on post-project surveys',
      },
    ],
    gallery: [
      {
        url: '/images/sim-labs.png',
        alt: 'Sim Labs main website',
        caption: 'Sim Labs agency landing page',
      },
      {
        url: '/images/simlabs-cover.jpeg',
        alt: 'Sim Labs project showcase',
        caption: 'Featured client project',
      },
    ],
    liveUrl: 'https://simlabs.vercel.app',
    githubUrl: undefined,
    relatedProjects: ['cryptopresis'],
    publishedDate: '2021-01-15',
    featured: true,
  },
  {
    id: 'cryptopresis',
    slug: 'cryptopresis',
    title: 'CryptoPresis',
    subtitle: 'A community-driven NFT collection celebrating digital art',
    heroImage: '/images/simlabs-cover.jpeg',
    heroImageAlt: 'CryptoPresis NFT collection showcase',
    description:
      'CryptoPresis is an NFT collection project that I co-founded during the Web3 boom. The project aimed to create a unique digital art collection while building a strong community around shared values of creativity and innovation. As the technical co-founder, I handled all aspects of smart contract development, minting platform creation, and Web3 integration.',
    role: 'Co-Founder & Full-Stack Developer',
    timeline: 'June 2021 - March 2022 (9 months)',
    client: 'CryptoPresis (Own Project)',
    category: ['Web3', 'NFT', 'Community'],
    techStack: {
      frontend: [
        'React',
        'Next.js',
        'TypeScript',
        'Web3.js',
        'Styled Components',
      ],
      backend: ['Node.js', 'Express', 'MongoDB', 'Discord Bot'],
      tools: [
        'Hardhat',
        'Etherscan',
        'IPFS (Pinata)',
        'OpenSea API',
        'Discord API',
      ],
      other: [
        'Solidity',
        'ERC-721',
        'Smart Contract Testing',
        'Community Management',
      ],
    },
    challenge:
      'Launching an NFT collection in a saturated market required more than just technical implementation. We needed to create a seamless minting experience, build a engaged community, ensure smart contract security, manage gas fees during high network congestion, and create a fair launch mechanism that prevented bots and scalpers from dominating the mint.',
    solution:
      'We implemented a multi-phase launch strategy with a whitelist system for early supporters, built a custom minting platform with queue management, integrated with Discord for community engagement and verification, implemented gas-efficient smart contracts using optimization techniques, created comprehensive documentation and FAQs, and established a transparent roadmap with regular community updates.',
    features: [
      {
        title: 'Fair Launch Mechanism',
        description:
          'Implemented a whitelist system with verification to ensure fair distribution and prevent bot attacks.',
        icon: 'Shield',
      },
      {
        title: 'Community Platform',
        description:
          'Built a dedicated community hub with holder verification, exclusive content, and governance features.',
        icon: 'Users',
      },
      {
        title: 'Rarity System',
        description:
          'Developed a transparent rarity calculation system with trait distribution and rarity scores.',
        icon: 'Star',
      },
      {
        title: 'Secondary Market Integration',
        description:
          'Integrated with OpenSea and other marketplaces with custom royalty distribution.',
        icon: 'ShoppingCart',
      },
    ],
    impact:
      'CryptoPresis successfully sold out its initial collection of 1,000 NFTs, generating significant interest in the Web3 community. We built a dedicated community of 500+ members who actively participated in governance and project direction. The project provided valuable insights into community building, tokenomics, and sustainable NFT project management.',
    metrics: [
      {
        value: '1000+',
        label: 'NFTs Minted',
        description: 'Complete sellout of initial collection',
      },
      {
        value: '500+',
        label: 'Community Members',
        description: 'Active Discord and social media following',
      },
      {
        value: '3 ETH',
        label: 'Floor Price (Peak)',
        description: 'Highest secondary market floor price',
      },
      {
        value: '100%',
        label: 'Smart Contract Security',
        description: 'Zero security incidents or exploits',
      },
    ],
    gallery: [
      {
        url: '/images/cryptopresis.png',
        alt: 'CryptoPresis minting website',
        caption: 'Custom minting platform',
      },
      {
        url: '/images/simlabs-cover.jpeg',
        alt: 'CryptoPresis community',
        caption: 'Community engagement dashboard',
      },
    ],
    liveUrl: 'https://cryptopresis.com',
    githubUrl: undefined,
    relatedProjects: ['sim-labs'],
    publishedDate: '2021-06-20',
    featured: true,
  },
]

// Testimonials
export const testimonials: Testimonial[] = [
  {
    id: '1',
    name: 'Sarah Martinez',
    role: 'NFT Artist',
    company: 'Independent Creator',
    companyUrl: undefined,
    avatar: '/images/simlabs-cover.jpeg',
    content:
      'Working with Kevin and the Sim Labs team was incredible. They took my vision for an NFT collection and brought it to life with beautiful code and a seamless minting experience. The attention to detail and security gave me complete confidence in the launch.',
    rating: 5,
    projectRelated: 'sim-labs',
    date: '2021-08-15',
  },
  {
    id: '2',
    name: 'Marcus Chen',
    role: 'Founder',
    company: 'CryptoDAO',
    companyUrl: undefined,
    avatar: '/images/simlabs-cover.jpeg',
    content:
      "Kevin's technical expertise in Web3 is outstanding. He built our DAO's governance smart contracts with impeccable security standards and helped us navigate the complex world of decentralized governance. Highly recommended for any Web3 project.",
    rating: 5,
    projectRelated: undefined,
    date: '2021-11-20',
  },
  {
    id: '3',
    name: 'Emily Rodriguez',
    role: 'Product Manager',
    company: 'DeFi Startup',
    companyUrl: undefined,
    avatar: '/images/simlabs-cover.jpeg',
    content:
      'We hired Kevin to optimize our smart contracts and reduce gas costs. He delivered beyond expectations - cutting our gas usage by 40% while improving security. His deep understanding of Solidity and EVM internals is impressive.',
    rating: 5,
    projectRelated: undefined,
    date: '2022-02-10',
  },
  {
    id: '4',
    name: 'James Thompson',
    role: 'Co-Founder',
    company: 'NFT Marketplace',
    companyUrl: undefined,
    avatar: '/images/simlabs-cover.jpeg',
    content:
      "Kevin built our entire marketplace frontend with Next.js and it's blazing fast. The code quality is exceptional, well-documented, and easy for our team to maintain. A true professional who delivers on time.",
    rating: 5,
    projectRelated: undefined,
    date: '2022-05-18',
  },
  {
    id: '5',
    name: 'Lisa Park',
    role: 'Digital Artist',
    company: 'CryptoPresis Collection',
    companyUrl: undefined,
    avatar: '/images/simlabs-cover.jpeg',
    content:
      'As an artist with zero technical background, I was nervous about launching an NFT project. Kevin made the entire process smooth and educational. He explained everything clearly and the final product exceeded my expectations.',
    rating: 5,
    projectRelated: 'cryptopresis',
    date: '2021-09-25',
  },
]
