import type { PortfolioProject, SocialLink, PortfolioDetail } from './types'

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
