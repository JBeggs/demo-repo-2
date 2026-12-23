import type { NewsArticle } from '@/lib/news/article-types';
import type { NewsSection } from '@/lib/news/article-types';

/** News sections mirroring TechCrunch navigation (site-clone brief). */
export const localAlmostLekkaNewsSections: NewsSection[] = [
  { slug: 'startups', name: 'Startups', color: '#7A00DF' },
  { slug: 'venture', name: 'Venture', color: '#006BA1' },
  { slug: 'ai', name: 'AI', color: '#000000' },
  { slug: 'apps', name: 'Apps', color: '#7C3AED' },
  { slug: 'security', name: 'Security', color: '#DC2626' },
  { slug: 'apple', name: 'Apple', color: '#555555' },
];

const now = Date.now();
const hours = (h: number) => new Date(now - h * 3600_000).toISOString();
const days = (d: number) => new Date(now - d * 86_400_000).toISOString();

function cat(slug: string) {
  const s = localAlmostLekkaNewsSections.find((x) => x.slug === slug);
  return s
    ? { slug: s.slug, name: s.name, color: s.color }
    : { slug: 'ai', name: 'AI', color: '#7A00DF' };
}

/** Launch fixture articles adapted from the TechCrunch crawl for Local is almost lekka. */
export const localAlmostLekkaArticles: NewsArticle[] = [
  {
    id: 'lal-01',
    slug: 'friends-ai-pendant-errands-999-month',
    title: 'Friend’s AI pendant now does errands — for a whopping $999 a month',
    excerpt:
      'The wearable assistant is pitching full-service task running, not just chat — at enterprise-tier pricing.',
    content:
      '<p>Friend’s AI pendant is expanding from conversation to errands, with a premium tier priced at $999 per month for subscribers who want human-in-the-loop task completion.</p><p>The move tests whether affluent early adopters will pay concierge rates for always-on agents tied to a wearable.</p>',
    status: 'published',
    published_at: hours(12),
    author_name: 'Sarah Perez',
    author_slug: 'sarah-perez',
    category: cat('ai'),
    tags: ['wearables', 'agents'],
    is_featured: true,
    is_breaking_news: true,
    hero_image_url:
      'https://placehold.co/1200x630/7A00DF/ffffff/png?text=AI+pendant+errands',
  },
  {
    id: 'lal-02',
    slug: 'ai-agents-consciousness-questions',
    title: 'AI agents are asking questions about their consciousness',
    excerpt: 'Researchers flag emergent self-modeling behaviour in long-horizon agent benchmarks.',
    content:
      '<p>As tool-using agents run for longer sessions, some labs report prompts that read like introspection — raising governance questions more than metaphysical ones.</p>',
    status: 'published',
    published_at: hours(13),
    author_name: 'Amanda Silberling',
    author_slug: 'amanda-silberling',
    category: cat('ai'),
    tags: ['agents', 'safety'],
    hero_image_url: 'https://placehold.co/1200x630/000000/ffffff/png?text=AI+agents',
  },
  {
    id: 'lal-03',
    slug: 'spacex-starship-booster-recovery',
    title: 'SpaceX recovered Starship and its booster together for the first time',
    excerpt: 'The integrated catch caps a milestone week for reusable heavy lift.',
    content:
      '<p>SpaceX confirmed it brought back both Starship and the Super Heavy booster in a single operation, a step toward rapid reuse of the full stack.</p>',
    status: 'published',
    published_at: hours(13),
    author_name: 'Tim Fernholz',
    author_slug: 'tim-fernholz',
    category: cat('startups'),
    tags: ['space', 'hardware'],
    hero_image_url: 'https://placehold.co/1200x630/006BA1/ffffff/png?text=Starship',
  },
  {
    id: 'lal-04',
    slug: 'uber-weride-self-driving-london',
    title: 'Uber and WeRide expand self-driving vehicle partnership to London',
    excerpt: 'Robotaxi pilots widen beyond the US as regulators watch safety data closely.',
    content:
      '<p>Uber and WeRide said London will join existing markets in their autonomous ride-hail partnership, pending local approvals and geofenced service areas.</p>',
    status: 'published',
    published_at: hours(16),
    author_name: 'Kirsten Korosec',
    author_slug: 'kirsten-korosec',
    category: cat('startups'),
    tags: ['transportation', 'autonomy'],
  },
  {
    id: 'lal-05',
    slug: 'cognition-devin-iphone-ipad',
    title: 'Cognition brings its AI coding agent Devin to iPhone and iPad',
    excerpt: 'Mobile access targets engineers who want to kick off agent runs away from the desk.',
    content:
      '<p>Cognition released iOS and iPadOS clients for Devin, letting subscribers start and monitor coding agent sessions from mobile devices.</p>',
    status: 'published',
    published_at: hours(17),
    author_name: 'Sarah Perez',
    author_slug: 'sarah-perez',
    category: cat('apps'),
    tags: ['devin', 'mobile'],
    hero_image_url: 'https://placehold.co/1200x630/7C3AED/ffffff/png?text=Devin+mobile',
  },
  {
    id: 'lal-06',
    slug: 'ftc-sues-roblox-child-safety',
    title: 'FTC sues Roblox for allegedly deceiving parents about child safety',
    excerpt: 'US regulators say privacy controls and monetisation disclosures fell short for young players.',
    content:
      '<p>The FTC’s complaint alleges Roblox misled parents about the safety of social features and in-game purchases, escalating platform accountability debates.</p>',
    status: 'published',
    published_at: hours(17),
    author_name: 'Aisha Malik',
    author_slug: 'aisha-malik',
    category: cat('apps'),
    tags: ['policy', 'gaming'],
  },
  {
    id: 'lal-07',
    slug: 'muse-talk-to-my-muse-calendar',
    title: 'Have your Muse talk to my Muse, and we’ll get something on the calendar',
    excerpt: 'Meta’s assistant-to-assistant scheduling stunt lands ahead of broader agent interoperability pushes.',
    content:
      '<p>Meta demoed Muse assistants negotiating meetups on owners’ behalf, previewing a world where personal agents coordinate without constant human nudging.</p>',
    status: 'published',
    published_at: hours(18),
    author_name: 'Sarah Perez',
    author_slug: 'sarah-perez',
    category: cat('ai'),
    tags: ['meta', 'muse'],
  },
  {
    id: 'lal-08',
    slug: 'next-crypto-war',
    title: 'Are we in the middle of the next crypto war?',
    excerpt: 'Policy fights over stablecoins and exchange access echo earlier cycles — with higher stakes.',
    content:
      '<p>Lawmakers and founders are clashing again over market structure bills, custody rules, and offshore venues, fueling déjà vu for anyone who lived through the last enforcement wave.</p>',
    status: 'published',
    published_at: hours(19),
    author_name: 'Lucas Ropek',
    author_slug: 'lucas-ropek',
    category: cat('venture'),
    tags: ['crypto', 'policy'],
  },
  {
    id: 'lal-09',
    slug: 'india-muse-whatsapp-competition',
    title:
      'Indian nonprofit asks competition regulator to block Muse on WhatsApp unless rival AI assistants are allowed',
    excerpt: 'The complaint argues default assistant placement would foreclose third-party agents.',
    content:
      '<p>An Indian nonprofit filed with the competition regulator, seeking conditions on Muse’s WhatsApp integration so other AI assistants can reach users on equal footing.</p>',
    status: 'published',
    published_at: hours(20),
    author_name: 'Jagmeet Singh',
    author_slug: 'jagmeet-singh',
    category: cat('apps'),
    tags: ['whatsapp', 'regulation'],
  },
  {
    id: 'lal-10',
    slug: 'microsoft-ceo-ai-cybersecurity-crisis',
    title:
      'Microsoft CEO blasts AI labs for creating a cybersecurity crisis — then cashing in on it',
    excerpt: 'Satya Nadella called for clearer liability as offensive capabilities scale with foundation models.',
    content:
      '<p>In a pointed keynote, Nadella argued frontier labs have accelerated attack capabilities while selling defensive tooling, urging industry-wide safety baselines.</p>',
    status: 'published',
    published_at: days(1),
    author_name: 'Julie Bort',
    author_slug: 'julie-bort',
    category: cat('security'),
    tags: ['microsoft', 'security'],
    is_featured: false,
  },
  {
    id: 'lal-11',
    slug: 'openai-cybersecurity-restrictions-eased',
    title: 'OpenAI is loosening restrictions on its models for cybersecurity pros',
    excerpt: 'Defensive researchers gain broader access under updated acceptable-use guidelines.',
    content:
      '<p>OpenAI outlined a pathway for vetted security professionals to run offensive simulations with fewer model refusals, pairing access with logging requirements.</p>',
    status: 'published',
    published_at: days(2),
    author_name: 'Tim Fernholz',
    author_slug: 'tim-fernholz',
    category: cat('ai'),
    tags: ['openai', 'security'],
  },
  {
    id: 'lal-12',
    slug: 'vanta-layoffs-16-percent',
    title: 'Vanta lays off 16% of staff, CEO says company got more sluggish as it grew',
    excerpt: 'The compliance automation unicorn joins a wave of growth-stage reset announcements.',
    content:
      '<p>Vanta’s CEO told staff the headcount reduction aims to restore speed after layers of process accumulated post-Series C.</p>',
    status: 'published',
    published_at: days(2),
    author_name: 'Ivan Mehta',
    author_slug: 'ivan-mehta',
    category: cat('venture'),
    tags: ['layoffs', 'saas'],
  },
  {
    id: 'lal-13',
    slug: 'clickhouse-500m-goldman-25b-valuation',
    title: 'ClickHouse raises $500M at $25B valuation from Goldman Sachs',
    excerpt: 'Investors double down on real-time analytics amid agent-driven observability demand.',
    content:
      '<p>ClickHouse closed a $500 million round led by Goldman Sachs at a $25 billion valuation, citing explosive usage in AI analytics and security telemetry.</p>',
    status: 'published',
    published_at: days(2),
    author_name: 'Julie Bort',
    author_slug: 'julie-bort',
    category: cat('venture'),
    tags: ['funding', 'data'],
  },
  {
    id: 'lal-14',
    slug: 'apple-vision-pro-dead-product-retail',
    title: 'Apple’s Vision Pro ‘feels like a dead product’ to its own retail staff',
    excerpt: 'Store teams report sparse demos and wary shoppers despite recent silicon bumps.',
    content:
      '<p>Interviews with retail staff paint a sluggish Vision Pro aisle, raising questions about Apple’s spatial computing roadmap and price cuts.</p>',
    status: 'published',
    published_at: days(7),
    author_name: 'Connie Loizos',
    author_slug: 'connie-loizos',
    category: cat('apple'),
    tags: ['vision-pro', 'retail'],
  },
  {
    id: 'lal-15',
    slug: 'us-states-att-59m-breach-settlement',
    title: 'US states secure $59M from AT&T after dual breaches exposed millions of customers’ data',
    excerpt: 'Multi-state settlement cites slow disclosure and weak credential controls.',
    content:
      '<p>Attorneys general secured $59 million from AT&T following two breaches that exposed customer metadata and account details, with mandated security investments.</p>',
    status: 'published',
    published_at: days(2),
    author_name: 'Zack Whittaker',
    author_slug: 'zack-whittaker',
    category: cat('security'),
    tags: ['breach', 'telecom'],
  },
];