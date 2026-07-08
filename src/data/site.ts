/**
 * Partrac content data layer.
 * All copy here is drawn verbatim (or lightly re-flowed for readability only)
 * from partrac.com and vlidar.co.uk to preserve the brand's messaging and tone.
 */
import type { LucideIcon } from 'lucide-react'
import {
  Waves,
  Radar,
  Compass,
  Anchor,
  Ruler,
  Network,
  ClipboardList,
  Map,
  Leaf,
  TrendingUp,
  Cable,
  PenTool,
  Scale,
  Wind,
  Ship,
  Building2,
  Droplets,
  Fish,
} from 'lucide-react'

export const company = {
  name: 'Partrac',
  tagline: 'Metocean experts for the offshore wind industry',
  kicker: 'Critical Advice',
  positioning:
    'When major decisions are being made about planning, design and development they should be based on the very best data and knowledge about the sea, the weather and the seabed.',
  intro:
    "The world's marine and coastal environments are extremely complex, challenging and constantly changing. To make critical decisions about offshore engineering, design and development projects, you need the best data about the marine environment.",
  founded: 2003,
  yearsLabel: '20+',
  email: 'info@partrac.com',
  phone: '+44 (0) 1626 906 673',
  linkedin: 'https://uk.linkedin.com/company/partrac',
  registration: 'Registered in Scotland — No. SC253856',
  parent: 'Part of the Venterra Group',
}

export const stats = [
  { value: 20, suffix: '+', label: 'Years of metocean expertise' },
  { value: 3, suffix: '', label: 'UK offices supporting global projects' },
  { value: 2009, prefix: '', suffix: '', label: 'Trusted by offshore wind since', isYear: true },
  { value: 100, suffix: '%', label: 'Science-led, PhD-grade specialists' },
]

export type NavChild = { label: string; to: string }
export type NavItem = { label: string; to: string; children?: NavChild[] }

export const nav: NavItem[] = [
  {
    label: 'Services',
    to: '/services',
    children: [
      { label: 'Metocean', to: '/services#metocean' },
      { label: 'Seabed & Hydrodynamics', to: '/services#seabed' },
    ],
  },
  { label: 'Sectors', to: '/sectors' },
  { label: 'V-LiDAR', to: '/v-lidar' },
  { label: 'Projects', to: '/projects' },
  {
    label: 'About',
    to: '/about',
    children: [
      { label: 'Our Story', to: '/about' },
      { label: 'Meet the Team', to: '/team' },
      { label: 'Careers', to: '/careers' },
    ],
  },
  { label: 'News', to: '/news' },
  { label: 'Contact', to: '/contact' },
]

export type Service = {
  title: string
  blurb: string
  icon: LucideIcon
}

export type ServiceGroup = {
  id: string
  eyebrow: string
  title: string
  lede: string
  image: string
  services: Service[]
}

export const serviceGroups: ServiceGroup[] = [
  {
    id: 'metocean',
    eyebrow: 'Discipline 01',
    title: 'Metocean',
    image: '/images/photos/marine-1.jpg',
    lede: 'Accurate assessments of the offshore environment to help you plan for safer operations, mitigate risk and minimise downtime — from the initial stage of your project through to offshore logistics.',
    services: [
      {
        title: 'Offshore Metocean Measurement',
        blurb:
          'Wave, current, tidal and meteorological monitoring campaigns designed and delivered for the most demanding offshore sites.',
        icon: Waves,
      },
      {
        title: 'Offshore Wind Resource — Floating LiDAR',
        blurb:
          'Bankable wind-resource measurement using the V-LiDAR floating LiDAR system, backed by 20 years of metocean expertise.',
        icon: Radar,
      },
      {
        title: 'Coastal Oceanography',
        blurb:
          'Nearshore and coastal process studies for developments where land, sea and seabed interact.',
        icon: Compass,
      },
      {
        title: 'Dredging & Port Construction Monitoring',
        blurb:
          'Compliance monitoring for dredging and marine construction — turbidity, accretion, scour and contaminated sediment.',
        icon: Anchor,
      },
      {
        title: 'Metocean Design Criteria',
        blurb:
          'Design criteria including extreme value analysis (EVA) and operational statistics for planning and logistics.',
        icon: Ruler,
      },
      {
        title: 'Numerical Modelling',
        blurb:
          'Advanced numerical modelling of tides, waves, sediments and morphodynamics to extend and de-risk your data.',
        icon: Network,
      },
      {
        title: 'Survey Scoping & Management',
        blurb:
          'Independent scoping, specification and management of metocean, hydrographic and sedimentological surveys.',
        icon: ClipboardList,
      },
      {
        title: 'Site Feasibility Studies',
        blurb:
          'Early-stage feasibility assessment to understand a site before major commitments are made.',
        icon: Map,
      },
    ],
  },
  {
    id: 'seabed',
    eyebrow: 'Discipline 02',
    title: 'Seabed & Hydrodynamics',
    image: '/images/photos/thames-barrier.jpg',
    lede: 'Specialist consultancy in coastal and marine processes, geomorphology and flow–sediment–structure interaction — the science beneath the seabed.',
    services: [
      {
        title: 'Marine EIA',
        blurb:
          'Environmental impact assessment for coastal and marine physical processes, from baseline to consent.',
        icon: Leaf,
      },
      {
        title: 'Seabed Variability Prediction',
        blurb:
          'Assessment and prediction of seabed level variability to inform foundation and cable design.',
        icon: TrendingUp,
      },
      {
        title: 'Cable Burial & Scour Assessment',
        blurb:
          'Cable burial, foundation scour and landfall assessment grounded in real sediment dynamics.',
        icon: Cable,
      },
      {
        title: 'Engineering Design Support',
        blurb:
          'Support for engineering design and certification, translating marine science into defensible design inputs.',
        icon: PenTool,
      },
      {
        title: 'Expert Witness',
        blurb:
          'Independent expert witness services on coastal, marine process and sediment-transport matters.',
        icon: Scale,
      },
    ],
  },
]

export type Sector = {
  title: string
  blurb: string
  icon: LucideIcon
  image: string
}

export const sectors: Sector[] = [
  {
    title: 'Offshore Wind',
    blurb:
      'Since 2009, some of Europe’s largest projects have depended on our data and advice to deliver renewable energy to the continent.',
    icon: Wind,
    image: '/images/photos/sector-offshore.jpg',
  },
  {
    title: 'Cables & Pipelines',
    blurb:
      'Burial, scour and landfall assessment that keeps subsea infrastructure secure over its design life.',
    icon: Cable,
    image: '/images/photos/marine-2.jpg',
  },
  {
    title: 'Ports & Dredging',
    blurb:
      'Compliance and construction monitoring for major port infrastructure — from London Gateway to Liverpool2.',
    icon: Ship,
    image: '/images/photos/thames-barrier.jpg',
  },
  {
    title: 'Coastal Industries',
    blurb:
      'Coastal process and morphodynamic insight for developments at the demanding land–sea boundary.',
    icon: Building2,
    image: '/images/photos/sector-coastal.jpg',
  },
  {
    title: 'Marine Renewables',
    blurb:
      'Metocean and resource characterisation for wave and tidal energy in the most energetic marine environments.',
    icon: Droplets,
    image: '/images/photos/substation-sunset.jpg',
  },
  {
    title: 'Aquaculture',
    blurb:
      'Site characterisation and environmental monitoring supporting sustainable aquaculture operations.',
    icon: Fish,
    image: '/images/photos/sector-aquaculture.jpg',
  },
]

export type Project = {
  title: string
  category: string
  location: string
  summary: string
  image: string
}

export const projects: Project[] = [
  {
    title: 'London Gateway',
    category: 'Ports & Dredging',
    location: 'Thames Estuary, UK',
    summary:
      'Metocean and sediment monitoring supporting one of the UK’s largest port infrastructure developments.',
    image: '/images/photos/thames-barrier.jpg',
  },
  {
    title: 'Liverpool2',
    category: 'Ports & Dredging',
    location: 'Mersey Estuary, UK',
    summary:
      'Compliance monitoring through the construction of a major deep-water container terminal.',
    image: '/images/photos/marine-2.jpg',
  },
  {
    title: 'Integrated Marine Monitoring',
    category: 'Metocean',
    location: 'Offshore, UK',
    summary:
      'A fully integrated metocean measurement and consultancy programme delivering critical data throughout the project lifecycle.',
    image: '/images/photos/marine-1.jpg',
  },
  {
    title: 'UK Offshore Wind Programme',
    category: 'Offshore Wind',
    location: 'UK & Europe',
    summary:
      'Data and advice underpinning almost all UK offshore wind developments, from feasibility to operations.',
    image: '/images/photos/offshore-wind.jpg',
  },
  {
    title: 'Cable Burial & Scour',
    category: 'Cables & Pipelines',
    location: 'North Sea',
    summary:
      'Foundation scour and cable-burial assessment de-risking subsea infrastructure design.',
    image: '/images/photos/marine-3.jpg',
  },
  {
    title: 'Tidal & Wave Energy',
    category: 'Marine Renewables',
    location: 'Scotland, UK',
    summary:
      'Resource and metocean characterisation for pioneering tidal and wave energy arrays.',
    image: '/images/photos/marine-4.jpg',
  },
]

export type Testimonial = {
  quote: string
  author: string
  org: string
}

export const testimonials: Testimonial[] = [
  {
    quote:
      'Partrac delivered exceptional data quality and stood out for the reliability of their offshore operations.',
    author: 'Project Lead',
    org: 'Equinor',
  },
  {
    quote:
      'Critical, valuable data that helped us reduce risk and make informed, confident decisions.',
    author: 'Development Team',
    org: 'Moray Offshore Renewables (MORL)',
  },
]

export type Office = {
  region: string
  city: string
  address: string[]
  phone?: string
  email: string
}

export const offices: Office[] = [
  {
    region: 'South West',
    city: 'Devon',
    address: ['Unit 1, Heathfield Industrial Estate', 'Battle Road, Heathfield', 'Devon, TQ12 6RY'],
    phone: '+44 (0) 1626 906 673',
    email: 'southwest@venterra-group.com',
  },
  {
    region: 'North East',
    city: 'Newcastle',
    address: ['Rotterdam House', '116 Quayside', 'Newcastle Upon Tyne, NE1 3DY'],
    phone: '+44 (0) 191 242 1302',
    email: 'newcastle@venterra-group.com',
  },
  {
    region: 'Scotland',
    city: 'Edinburgh',
    address: ['4th Floor', '115 George Street', 'Edinburgh, EH2 4JN'],
    email: 'info@partrac.com',
  },
]

export type TimelineEntry = { year: string; title: string; body: string }

export const timeline: TimelineEntry[] = [
  {
    year: '2003',
    title: 'Founded in Glasgow',
    body: 'Dr Kevin Black, Sam Athey and Peter Wilson establish Partrac as a three-person start-up with a simple aim: science-led metocean and geo-surveys for the most complex marine environments.',
  },
  {
    year: '2009',
    title: 'Into offshore wind',
    body: 'Partrac begins supporting the emerging offshore wind industry — the start of a track record spanning almost all UK offshore wind developments.',
  },
  {
    year: '2011',
    title: 'Newcastle office opens',
    body: 'A North East consultancy base opens, expanding capability in advanced metocean analysis, coastal processes and modelling.',
  },
  {
    year: 'Today',
    title: 'Trusted worldwide',
    body: 'A team of PhD-grade specialists across three UK offices, trusted to provide critical data and advice to some of the world’s largest marine and renewable energy clients.',
  },
]

export const vlidar = {
  name: 'V-LiDAR',
  headline: 'The world’s most advanced floating LiDAR',
  sub: 'Safer, smarter and more reliable offshore measurement, backed by 20 years of metocean expertise.',
  heroImage: '/images/photos/vlidar-at-sea.jpg',
  featureImage: '/images/photos/vlidar-data.jpg',
  benefits: [
    {
      title: 'Safer by design',
      body: 'A safe, efficient deployment and recovery mechanism with a single lifting point and higher safe operating limits reduces HSE risk.',
    },
    {
      title: 'Dual-LiDAR advantage',
      body: 'Both ZX and Windcube capable — reducing uncertainty and improving redundancy on every campaign.',
    },
    {
      title: 'More data, faster',
      body: 'Secure high-frequency (1 Hz) raw data delivered in real time over broadband satellite communications.',
    },
    {
      title: 'Longest deployment range',
      body: 'The industry’s longest deployment range of up to 20 months, with fewer servicing requirements and hot-swappable parts.',
    },
    {
      title: 'Cloud-based QA',
      body: 'Cloud-based quality assurance with a full audit trail and IEC 50-4 compliance backed by detailed documentation.',
    },
    {
      title: 'Robust at sea',
      body: 'A hull designed for stability and robustness, a large hybrid power bank and a full metocean sensor suite including ADCP and wave sensors.',
    },
  ],
  specs: [
    { k: 'Deployment range', v: 'Up to 20 months' },
    { k: 'LiDAR compatibility', v: 'ZX & Windcube' },
    { k: 'Data rate', v: '1 Hz real-time' },
    { k: 'Compliance', v: 'IEC 50-4' },
  ],
}

/** Real client logos (downloaded from partrac.com/our-clients). */
export type Client = { name: string; logo: string }

export const clients: Client[] = [
  { name: 'Equinor', logo: '/images/clients/Equinor.jpg' },
  { name: 'RWE', logo: '/images/clients/RWE.jpg' },
  { name: 'SSE', logo: '/images/clients/SSE.jpg' },
  { name: 'TotalEnergies', logo: '/images/clients/Total.jpg' },
  { name: 'Iberdrola', logo: '/images/clients/Iberdrola.jpg' },
  { name: 'EDF Renewables', logo: '/images/clients/EDFe.jpg' },
  { name: 'EDP Renewables', logo: '/images/clients/EDP-Renewables.jpg' },
  { name: 'Ocean Winds', logo: '/images/clients/Ocean-Winds.jpg' },
  { name: 'Parkwind', logo: '/images/clients/Parkwind.jpg' },
  { name: 'Repsol', logo: '/images/clients/Repsol.jpg' },
  { name: 'ESB', logo: '/images/clients/esb-logo.jpg' },
  { name: 'E.ON', logo: '/images/clients/EON.png' },
  { name: 'Vattenfall', logo: '/images/clients/Vattenfall.png' },
  { name: 'RVO', logo: '/images/clients/RVO.png' },
  { name: 'Arcadis', logo: '/images/clients/Arcadis.jpg' },
  { name: 'ORE Catapult', logo: '/images/clients/Ore-Catapult.jpg' },
  { name: 'James Fisher', logo: '/images/clients/James-Fisher.png' },
  { name: 'Ocean Ecology', logo: '/images/clients/Ocean-Ecology.jpg' },
  { name: 'Blue Gem Wind', logo: '/images/clients/Blue-Gem-Wind.jpg' },
  { name: 'Simply Blue Group', logo: '/images/clients/Simply-Blue.jpg' },
  { name: 'Scottish Sea Farms', logo: '/images/clients/Scottish-Sea-Farms.jpg' },
  { name: 'Scottish Salmon Company', logo: '/images/clients/Scottish-Salmon-Company.png' },
  { name: 'Loch Long Salmon', logo: '/images/clients/Loch-Long-Salmon.png' },
  { name: 'Cathie', logo: '/images/clients/CATHIE.png' },
]

export type TeamMember = {
  name: string
  role: string
  bio: string
}

export const team = {
  intro:
    'To achieve the best outcome, you need the best people. Our team has the knowledge, experience and know-how needed to make the right project decisions.',
  members: [
    {
      name: 'Sam Athey',
      role: 'Managing Director',
      bio: 'Responsible for company direction and structure, Sam has led numerous offshore wind measurement projects — including floating LiDAR initiatives — bringing extensive metocean experience and a client-focused approach to project delivery.',
    },
    {
      name: 'Peter Wilson',
      role: 'Founder & Operations Director',
      bio: 'A founder of Partrac with over twenty years in marine surveys and an MSc in Marine Science from Plymouth University, Peter has led over 500 oceanographic deployments with a 100% data-return track record.',
    },
    {
      name: 'Dr Kevin Black',
      role: 'Founder & Technical Director',
      bio: 'A founder of Partrac holding a doctorate in Geological Oceanography, Kevin is a recognised specialist in coastal processes, overseeing commercial strategy, business development and data-quality frameworks.',
    },
  ] as TeamMember[],
}

export type Value = { title: string; body: string }

export const careers = {
  headline: 'Careers at Partrac',
  intro:
    'Working at Partrac means you are trusted to use your initiative. We champion a culture of continual improvement, openness and teamwork — working alongside some of the brightest minds in the industry.',
  values: [
    {
      title: 'Agility',
      body: 'Always being able to think and act quickly, positively, easily and effectively.',
    },
    {
      title: 'Collaboration',
      body: 'Working closely with our clients, their partners and our colleagues to achieve the best outcomes.',
    },
    {
      title: 'Knowledge',
      body: 'Deep expertise in measurement and analysis, and staying current with industry developments.',
    },
  ] as Value[],
  benefits: [
    'Plenty of opportunities for career progression and personal development',
    'Investment in STEM and education sponsorship',
    'Proud signatory of the Armed Forces Covenant, supporting veterans',
    'Work alongside PhD-grade specialists on landmark marine projects',
  ],
  applyUrl: 'https://partrac.jobs.personio.com/',
}

export type NewsItem = {
  title: string
  category: string
  url: string
  image?: string
  featured?: boolean
}

export const news = {
  intro:
    'Stay informed with the latest company news, events and updates from Partrac and the Venterra Group.',
  items: [
    {
      title: 'New V-Data platform targets offshore wind data inefficiencies',
      category: 'Technology',
      url: 'https://www.partrac.com/new-v-data-platform-targets-offshore-wind-data-inefficiencies/',
      image: '/images/photos/vlidar-data.jpg',
      featured: true,
    },
    {
      title: 'Partrac selected by The Crown Estate for Safety First Award',
      category: 'Awards',
      url: 'https://www.partrac.com/partrac-selected-by-the-crown-estate-for-safety-first-award/',
      image: '/images/photos/safety-award.jpg',
    },
    {
      title: 'Celebrating the retirement of Dr Kevin Black — from muddy sediments to strategic vision',
      category: 'Company',
      url: 'https://www.partrac.com/celebrating-the-retirement-of-dr-kevin-black-from-muddy-sediments-to-strategic-vision/',
      image: '/images/photos/marine-3.jpg',
    },
    {
      title:
        'Venterra launches V-LiDAR: £10 million UK investment delivers a global fleet of dual hi-tech LiDAR buoys',
      category: 'Technology',
      url: 'https://www.partrac.com/venterra-launches-v-lidar/',
      image: '/images/photos/vlidar-at-sea.jpg',
    },
    {
      title:
        'Osbit secures major contract with NKT to deliver a world-leading subsea trencher',
      category: 'Industry',
      url: 'https://www.partrac.com/osbit-secures-major-contract-with-nkt/',
      image: '/images/photos/marine-2.jpg',
    },
    {
      title:
        'Venterra delivers Celtic Sea metocean study for Ireland’s South Coast Designated Maritime Area Plan (SC-DMAP)',
      category: 'Projects',
      url: 'https://www.partrac.com/venterra-delivers-celtic-sea-metocean-study-for-irelands-south-coast-designated-maritime-area-plan-sc-dmap/',
      image: '/images/photos/offshore-wind.jpg',
    },
  ] as NewsItem[],
}
