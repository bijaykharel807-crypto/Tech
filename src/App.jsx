/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, useScroll, useSpring, AnimatePresence } from 'motion/react';
import { 
  Search, 
  Facebook, 
  Twitter, 
  Menu, 
  X, 
  ChevronRight, 
  TrendingUp, 
  Clock,
  Play
} from 'lucide-react';

// --- Mock Data ---
const HERO_ARTICLE = {
  id: 1,
  category: "TECH",
  title: "Netflix Acquires 'InterPositive,' Ben Affleck's AI Production Startup—Will It Replace Filmmakers?",
  excerpt: "Netflix has purchased Ben Affleck's Interpositive, an AI production startup best known for developing tools and models.",
  author: "Isaiah Richard",
  image: "https://www.techtimes.com/articles/315010/20260306/netflix-acquires-interpositive-ben-afflecks-ai-production-startupwill-it-replace-filmmakers.htm"
};

const TOP_SIDE_ARTICLES = [
  {
    id: 2,
    category: "TECH",
    title: "BYD Unveils New EV Battery That Can Charge In Minutes, Hold 625 Miles Of Range With A Catch",
    author: "Isaiah Richard",
    image: "https://picsum.photos/seed/byd-car/400/300"
  },
  {
    id: 3,
    category: "APPS/SOFTWARE",
    title: "Zuckerberg Defends Platform Limits As Meta Trial Reveals Child Safety Risks On Facebook, Instagram",
    author: "Jose Enrico",
    image: "https://picsum.photos/seed/zuckerberg/400/300"
  },
  {
    id: 4,
    category: "TECH",
    title: "Apple Geoblocks Downloads, Updates Of ByteDance Apps In The US, Says Report—Is TikTok Safe?",
    author: "Isaiah Richard",
    image: "https://picsum.photos/seed/tiktok-apps/400/300"
  },
  {
    id: 13,
    category: "AI",
    title: "OpenAI's Sora Video Generator To Be Released To Public Later This Year, CTO Says",
    author: "Isaiah Richard",
    image: "https://picsum.photos/seed/sora/400/300"
  },
  {
    id: 14,
    category: "GADGETS",
    title: "Samsung Galaxy Ring: Everything We Know About The Upcoming Health Tracker",
    author: "Jose Enrico",
    image: "https://picsum.photos/seed/galaxyring/400/300"
  },
  {
    id: 19,
    category: "TECH",
    title: "Intel Unveils Core Ultra Processors With Dedicated AI Hardware For Laptops",
    author: "Isaiah Richard",
    image: "https://picsum.photos/seed/intel/400/300"
  }
];

const HORIZONTAL_GRID = [
  {
    id: 5,
    category: "TECH",
    title: "Robotics-as-a-Service (RaaS) Business Models: How Subscription Robotics Is Transforming Industries",
    author: "Glenn Parlow",
    image: "https://picsum.photos/seed/robot/400/300"
  },
  {
    id: 6,
    category: "SMART HOME",
    title: "How To Lower Your Electricity Bill Using Smart Plugs, Smart Thermostats, And Energy Monitoring Apps",
    author: "Jace Perlow",
    image: "https://picsum.photos/seed/smarthome/400/300"
  },
  {
    id: 7,
    category: "GADGETS",
    title: "Portable E-Ink Monitors 2024: Monochrome And Color Displays For Eye-Friendly Productivity",
    author: "Jace Perlow",
    image: "https://picsum.photos/seed/eink/400/300"
  },
  {
    id: 8,
    category: "TECH",
    title: "AI Chatbot Risks In Healthcare: Safety, Privacy, And Ethical Concerns Explained",
    author: "Glenn Parlow",
    image: "https://picsum.photos/seed/aihealth/400/300"
  },
  {
    id: 15,
    category: "CYBERSECURITY",
    title: "New Ransomware Strain Targets Small Businesses Via Vulnerable VPN Software",
    author: "Jace Perlow",
    image: "https://picsum.photos/seed/security/400/300"
  },
  {
    id: 16,
    category: "SPACE",
    title: "James Webb Telescope Discovers Ancient Galaxy That Shouldn't Exist According To Current Models",
    author: "Isaiah Richard",
    image: "https://picsum.photos/seed/galaxy/400/300"
  },
  {
    id: 17,
    category: "ENVIRONMENT",
    title: "Scientists Develop New Method To Turn Plastic Waste Into High-Value Chemicals Using Sunlight",
    author: "Glenn Parlow",
    image: "https://picsum.photos/seed/plastic/400/300"
  },
  {
    id: 18,
    category: "TECH",
    title: "The Rise Of Edge Computing: Why Processing Data Locally Is The Future Of IoT",
    author: "Jace Perlow",
    image: "https://picsum.photos/seed/edge/400/300"
  }
];

const LATEST_STORIES = [
  {
    id: 101,
    category: "TECH",
    title: "Google DeepMind's New AI Can Predict Genetic Diseases Before Symptoms Appear",
    author: "Isaiah Richard",
    image: "https://picsum.photos/seed/deepmind/400/300",
    excerpt: "A breakthrough in medical AI could revolutionize how we treat rare genetic conditions."
  },
  {
    id: 102,
    category: "SCIENCE",
    title: "New Study Suggests Moon Is Millions Of Years Older Than Previously Thought",
    author: "Glenn Parlow",
    image: "https://picsum.photos/seed/moon/400/300",
    excerpt: "Analysis of lunar crystals brought back by Apollo 17 reveals a new timeline for our satellite."
  },
  {
    id: 103,
    category: "BUSINESS",
    title: "Tesla Shares Surge As Musk Announces New 'Robotaxi' Unveil Date",
    author: "Jose Enrico",
    image: "https://picsum.photos/seed/tesla/400/300",
    excerpt: "The long-promised autonomous taxi service finally has a concrete timeline for its debut."
  },
  {
    id: 104,
    category: "HEALTH",
    title: "FDA Approves First CRISPR-Based Gene Therapy For Sickle Cell Disease",
    author: "Jace Perlow",
    image: "https://picsum.photos/seed/crispr/400/300",
    excerpt: "A historic milestone in medicine as the first 'molecular scissors' treatment hits the market."
  },
  {
    id: 105,
    category: "CULTURE",
    title: "How AI Is Changing The Way We Experience Live Concerts And Festivals",
    author: "Isaiah Richard",
    image: "https://picsum.photos/seed/concert/400/300",
    excerpt: "From virtual avatars to personalized light shows, technology is redefining the stage."
  },
  {
    id: 106,
    category: "TECH",
    title: "Apple Vision Pro 2 Rumors: Lighter Design And Better Battery Life Expected",
    author: "Isaiah Richard",
    image: "https://picsum.photos/seed/visionpro/400/300",
    excerpt: "The next generation of spatial computing might address the biggest complaints of the original."
  }
];

const EDITORS_PICKS = [
  {
    id: 9,
    category: "WEARABLE TECH",
    title: "Nothing Headphone (a) Boasts 135-Hour Battery Life For Music Junkies: Where To Pre-Order?",
    author: "Jace Perlow",
    image: "https://picsum.photos/seed/nothing/200/200"
  },
  {
    id: 10,
    category: "APPS/SOFTWARE",
    title: "Google's Gemini AI Sued After Family Claims Chatbot Pushed Man Toward Suicide",
    author: "Jace Perlow",
    image: "https://picsum.photos/seed/gemini/200/200"
  },
  {
    id: 11,
    category: "TECH",
    title: "Is Amazon Down? Platform Fails To Load Product Pages, Has Checkout Problems",
    author: "Isaiah Richard",
    image: "https://picsum.photos/seed/amazon/200/200"
  },
  {
    id: 12,
    category: "TECH",
    title: "Apple MacBook Neo: Here's 5 Reasons To Upgrade Or Switch From PC",
    author: "Isaiah Richard",
    image: "https://picsum.photos/seed/macbook/200/200"
  },
  {
    id: 20,
    category: "SCIENCE",
    title: "New Battery Tech Uses Seawater To Store Energy For Weeks",
    author: "Glenn Parlow",
    image: "https://picsum.photos/seed/battery/200/200"
  },
  {
    id: 21,
    category: "HEALTH",
    title: "Common Sleep Supplement Linked To Improved Memory In Seniors",
    author: "Jace Perlow",
    image: "https://picsum.photos/seed/sleep/200/200"
  }
];

const PRESS_RELEASES = [
  {
    id: 201,
    category: "BUSINESS",
    title: "RI Mining Launches New Mobile App, Enabling Free XRP Mining and Passive Income",
    author: "Glenn Parlow",
    image: "https://picsum.photos/seed/press1/400/300"
  },
  {
    id: 202,
    category: "BUSINESS",
    title: "Global Tech Summit 2024 Announces Keynote Speakers From Top AI Labs",
    author: "Jose Enrico",
    image: "https://picsum.photos/seed/press2/400/300"
  },
  {
    id: 203,
    category: "FINANCE",
    title: "New Fintech Startup Aims To Simplify Cross-Border Payments For Freelancers",
    author: "Glenn Parlow",
    image: "https://picsum.photos/seed/press3/400/300"
  },
  {
    id: 204,
    category: "TECH",
    title: "Cloud Infrastructure Provider Expands Data Centers To Southeast Asia",
    author: "Jace Perlow",
    image: "https://picsum.photos/seed/press4/400/300"
  },
  {
    id: 205,
    category: "BUSINESS",
    title: "Sustainable Energy Corp Receives $50M Funding For Solar Expansion",
    author: "Glenn Parlow",
    image: "https://picsum.photos/seed/press5/400/300"
  },
  {
    id: 206,
    category: "TECH",
    title: "Next-Gen AI Processor Promises 10x Efficiency For Mobile Devices",
    author: "Jose Enrico",
    image: "https://picsum.photos/seed/press6/400/300"
  }
];

const GAMING_NEWS = [
  {
    id: 401,
    category: "GAMING",
    title: "Pokemon Legends: Z-A Gives Away Free Alpha Starter Pokemon - How To Claim Them Today",
    author: "Glenn Parlow",
    image: "https://picsum.photos/seed/gaming1/400/300"
  },
  {
    id: 402,
    category: "GAMING",
    title: "Elden Ring DLC 'Shadow of the Erdtree' Breaks Concurrent Player Records",
    author: "Isaiah Richard",
    image: "https://picsum.photos/seed/gaming2/400/300"
  },
  {
    id: 403,
    category: "GAMING",
    title: "Nintendo Switch 2 Leaks Suggest Backward Compatibility And 4K Docked Mode",
    author: "Glenn Parlow",
    image: "https://picsum.photos/seed/gaming3/400/300"
  },
  {
    id: 404,
    category: "GAMING",
    title: "Grand Theft Auto VI Trailer 2 Rumors Swirl As Rockstar Updates Website",
    author: "Isaiah Richard",
    image: "https://picsum.photos/seed/gaming4/400/300"
  },
  {
    id: 405,
    category: "GAMING",
    title: "Sony Announces New State Of Play Featuring Highly Anticipated Indie Titles",
    author: "Glenn Parlow",
    image: "https://picsum.photos/seed/gaming5/400/300"
  },
  {
    id: 406,
    category: "GAMING",
    title: "Valve's Steam Deck OLED Sees Massive Discount During Summer Sale",
    author: "Isaiah Richard",
    image: "https://picsum.photos/seed/gaming6/400/300"
  }
];

// --- Components ---

const DetailView = ({ article, onBack }) => (
  <motion.div 
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    className="max-w-4xl mx-auto pt-24 pb-20 px-4"
  >
    <button 
      onClick={onBack}
      className="mb-8 flex items-center gap-2 text-cyan-600 font-bold text-sm hover:underline"
    >
      <ChevronRight className="rotate-180" size={16} /> BACK TO HOME
    </button>
    
    <span className="text-xs font-black text-cyan-500 tracking-widest mb-4 block uppercase">
      {article.category}
    </span>
    <h1 className="text-4xl md:text-5xl font-black text-gray-900 leading-tight mb-6">
      {article.title}
    </h1>
    
    <div className="flex items-center gap-4 mb-8 text-sm text-gray-500 border-y border-gray-100 py-4">
      <div className="flex items-center gap-2">
        <div className="w-8 h-8 bg-gray-200 rounded-full"></div>
        <span className="font-bold text-gray-900">By {article.author}</span>
      </div>
      <div className="h-4 w-[1px] bg-gray-200"></div>
      <div className="flex items-center gap-1">
        <Clock size={14} /> 5 MIN READ
      </div>
      <div className="h-4 w-[1px] bg-gray-200"></div>
      <span>MARCH 9, 2024</span>
    </div>

    <img 
      src={article.image} 
      alt={article.title}
      className="w-full aspect-video object-cover rounded-xl mb-10 shadow-2xl"
      referrerPolicy="no-referrer"
    />

    <div className="prose prose-lg max-w-none text-gray-700 leading-relaxed space-y-6">
      <p className="text-xl font-medium text-gray-900">
        {article.excerpt || "This is a breaking news story from Tech Times. More details will be added as they become available."}
      </p>
      <p>
        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
      </p>
      <p>
        Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.
      </p>
      <blockquote className="border-l-4 border-cyan-500 pl-6 py-2 italic text-2xl font-serif text-gray-900">
        "The future of technology is not just about faster chips, but about how it integrates into our daily lives to solve real-world problems."
      </blockquote>
      <p>
        Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo.
      </p>
    </div>
  </motion.div>
);

const CategoryView = ({ category, onBack, onArticleClick }) => (
  <motion.div 
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    className="max-w-7xl mx-auto pt-24 pb-20 px-4"
  >
    <button 
      onClick={onBack}
      className="mb-8 flex items-center gap-2 text-cyan-600 font-bold text-sm hover:underline"
    >
      <ChevronRight className="rotate-180" size={16} /> BACK TO HOME
    </button>

    <div className="border-b-4 border-cyan-500 mb-12 pb-4">
      <h1 className="text-5xl font-black text-gray-900 uppercase tracking-tighter">{category}</h1>
      <p className="text-gray-500 mt-2 font-medium">Latest updates and breaking news in {category.toLowerCase()}.</p>
    </div>

    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
      {[1, 2, 3, 4, 5, 6].map(i => {
        const art = {
          id: 500 + i,
          category: category,
          title: `Latest ${category} Innovation: How This New Tech Is Changing The World Forever ${i}`,
          author: "Isaiah Richard",
          image: `https://picsum.photos/seed/${category}${i}/600/400`,
          excerpt: "A deep dive into the most recent developments that are shaping the future of the industry."
        };
        return (
          <div key={i} onClick={() => onArticleClick(art)}>
            <ArticleCard article={art} showExcerpt />
          </div>
        );
      })}
    </div>
  </motion.div>
);

const Navbar = ({ onHome, onCategory }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = ["TECH", "SCIENCE", "BUSINESS", "HEALTH", "CULTURE", "DEALS & REVIEWS"];

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-white shadow-md py-2' : 'bg-white py-4'}`}>
      <div className="max-w-7xl mx-auto px-4 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="lg:hidden p-2 hover:bg-gray-100 rounded-full">
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex flex-col leading-none cursor-pointer"
            onClick={onHome}
          >
            <span className="text-2xl font-black tracking-tighter text-black">TECH+</span>
            <span className="text-2xl font-black tracking-tighter text-black">TIMES</span>
          </motion.div>
        </div>

        <div className="hidden lg:flex items-center gap-6">
          {navLinks.map((link) => (
            <button 
              key={link} 
              onClick={() => onCategory(link)}
              className="text-[11px] font-bold tracking-widest text-gray-800 hover:text-cyan-500 transition-colors uppercase"
            >
              {link}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-4">
          <div className="hidden sm:flex items-center gap-3 text-gray-400">
            <Facebook size={16} className="hover:text-blue-600 cursor-pointer transition-colors" />
            <Twitter size={16} className="hover:text-black cursor-pointer transition-colors" />
          </div>
          <div className="h-4 w-[1px] bg-gray-200 hidden sm:block"></div>
          <Search size={18} className="text-gray-800 cursor-pointer hover:text-cyan-500 transition-colors" />
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-white border-t border-gray-100 overflow-hidden"
          >
            <div className="flex flex-col p-4 gap-4">
              {navLinks.map((link) => (
                <button 
                  key={link} 
                  onClick={() => { onCategory(link); setIsMenuOpen(false); }}
                  className="text-sm font-bold tracking-widest text-gray-800 py-2 border-b border-gray-50 text-left uppercase w-full"
                >
                  {link}
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const SectionHeader = ({ title, viewMore = true, onCategory }) => (
  <div className="flex items-center justify-between border-b-2 border-cyan-500 mb-6 pb-1">
    <h2 className="text-xl font-black tracking-tight text-cyan-600 uppercase">{title}</h2>
    {viewMore && (
      <button 
        onClick={() => onCategory?.(title)}
        className="text-[10px] font-bold text-gray-400 hover:text-cyan-500 flex items-center gap-1 uppercase"
      >
        VIEW MORE <ChevronRight size={12} />
      </button>
    )}
  </div>
);

const ArticleCard = ({ article, horizontal = false, small = false, showExcerpt = false, tilt = false, onClick }) => {
  return (
    <motion.div 
      whileHover={tilt ? { rotateY: 5, rotateX: -5, scale: 1.02 } : { scale: 1.01 }}
      className={`group cursor-pointer ${horizontal ? 'flex gap-4' : 'flex flex-col'}`}
      style={{ perspective: 1000 }}
      onClick={onClick}
    >
      <div className={`overflow-hidden relative ${horizontal ? 'w-1/3 shrink-0' : 'w-full mb-3'}`}>
        <img 
          src={article.image} 
          alt={article.title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300"></div>
      </div>
      <div className="flex flex-col">
        <span className="text-[10px] font-black text-cyan-500 tracking-widest mb-1 uppercase">
          {article.category}
        </span>
        <h3 className={`font-black leading-tight text-gray-900 group-hover:text-cyan-600 transition-colors ${small ? 'text-sm' : 'text-lg'}`}>
          {article.title}
        </h3>
        {showExcerpt && article.excerpt && (
          <p className="text-xs text-gray-500 mt-2 leading-relaxed line-clamp-2">
            {article.excerpt}
          </p>
        )}
        <div className="mt-2 flex items-center gap-2 text-[10px] font-bold text-gray-400">
          <span>By {article.author}</span>
        </div>
      </div>
    </motion.div>
  );
};

const Footer = ({ onCategory }) => (
  <footer className="bg-gray-100 pt-12 pb-6 mt-20">
    <div className="max-w-7xl mx-auto px-4">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-8">
        <div className="flex flex-col leading-none">
          <span className="text-3xl font-black tracking-tighter text-black">TECH+</span>
          <span className="text-3xl font-black tracking-tighter text-black">TIMES</span>
        </div>
        <div className="flex flex-wrap gap-x-8 gap-y-4">
          {["TECH", "SCIENCE", "BUSINESS", "HEALTH", "CULTURE", "FEATURES", "BUZZ"].map(link => (
            <button 
              key={link} 
              onClick={() => onCategory(link)}
              className="text-[11px] font-bold tracking-widest text-gray-600 hover:text-cyan-500 uppercase"
            >
              {link}
            </button>
          ))}
        </div>
        <div className="flex gap-4 text-gray-400">
          <Facebook size={20} className="hover:text-blue-600 cursor-pointer" />
          <Twitter size={20} className="hover:text-black cursor-pointer" />
        </div>
      </div>
      <div className="border-t border-gray-200 pt-6 flex flex-col md:flex-row justify-between items-center gap-4">
        <div className="flex gap-4 text-[10px] font-bold text-gray-500">
          <button className="hover:text-cyan-500 uppercase">ABOUT US</button>
          <button className="hover:text-cyan-500 uppercase">CONTACT US</button>
          <button className="hover:text-cyan-500 uppercase">TERMS & CONDITIONS</button>
          <button className="hover:text-cyan-500 uppercase">PRIVACY POLICY</button>
        </div>
        <p className="text-[10px] font-bold text-gray-400">© 2024 Tech Times LLC. All rights reserved.</p>
      </div>
    </div>
  </footer>
);

export default function App() {
  const [view, setView] = useState('home');
  const [selectedArticle, setSelectedArticle] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState('');

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  const handleArticleClick = (article) => {
    setSelectedArticle(article);
    setView('article');
    window.scrollTo(0, 0);
  };

  const handleCategoryClick = (category) => {
    setSelectedCategory(category);
    setView('category');
    window.scrollTo(0, 0);
  };

  const handleHomeClick = () => {
    setView('home');
    window.scrollTo(0, 0);
  };

  return (
    <div className="min-h-screen bg-white font-sans selection:bg-cyan-100 selection:text-cyan-900">
      {/* Scroll Progress Bar */}
      <motion.div 
        className="fixed top-0 left-0 right-0 h-1 bg-cyan-500 origin-left z-[60]"
        style={{ scaleX }}
      />

      <Navbar onHome={handleHomeClick} onCategory={handleCategoryClick} />

      {/* Breaking News Ticker */}
      <div className="bg-black text-white py-2 overflow-hidden whitespace-nowrap relative z-40 mt-[64px]">
        <motion.div 
          animate={{ x: [0, -1000] }}
          transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
          className="inline-block"
        >
          <span className="mx-8 font-black text-[10px] tracking-widest uppercase"><span className="text-cyan-500 mr-2">BREAKING:</span> NETFLIX ACQUIRES INTERPOSITIVE AI STARTUP</span>
          <span className="mx-8 font-black text-[10px] tracking-widest uppercase"><span className="text-cyan-500 mr-2">TRENDING:</span> BYD UNVEILS 625-MILE RANGE EV BATTERY</span>
          <span className="mx-8 font-black text-[10px] tracking-widest uppercase"><span className="text-cyan-500 mr-2">UPDATE:</span> APPLE GEOBLOCKS BYTEDANCE APPS IN US</span>
          <span className="mx-8 font-black text-[10px] tracking-widest uppercase"><span className="text-cyan-500 mr-2">TECH:</span> OPENAI SORA PUBLIC RELEASE COMING SOON</span>
          <span className="mx-8 font-black text-[10px] tracking-widest uppercase"><span className="text-cyan-500 mr-2">SPACE:</span> JAMES WEBB DISCOVERS IMPOSSIBLE GALAXY</span>
        </motion.div>
      </div>

      <AnimatePresence mode="wait">
        {view === 'home' && (
          <motion.main 
            key="home"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="max-w-7xl mx-auto px-4 pt-8"
          >
            {/* Hero Section */}
            <section className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
              <div className="lg:col-span-2">
                <ArticleCard 
                  article={HERO_ARTICLE} 
                  showExcerpt 
                  tilt 
                  onClick={() => handleArticleClick(HERO_ARTICLE)}
                />
              </div>
              <div className="flex flex-col gap-8">
                {TOP_SIDE_ARTICLES.map(article => (
                  <ArticleCard 
                    key={article.id} 
                    article={article} 
                    horizontal 
                    small 
                    onClick={() => handleArticleClick(article)}
                  />
                ))}
              </div>
            </section>

            {/* Ad Banner - FlexJobs Style */}
            <div className="w-full bg-[#f8f9fa] border border-gray-200 flex flex-col mb-12 group cursor-pointer overflow-hidden relative">
              <div className="flex flex-col md:flex-row items-center">
                <div className="w-full md:w-1/3 h-48 md:h-64 overflow-hidden">
                  <img 
                    src="https://picsum.photos/seed/father-child-computer/600/400" 
                    alt="Remote Work" 
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="flex-1 p-8 flex flex-col justify-center items-center md:items-start">
                  <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-2 text-center md:text-left leading-tight">
                    Fully Remote Companies Hiring
                  </h2>
                </div>
                <div className="absolute top-2 right-2 flex gap-1">
                  <div className="w-4 h-4 text-cyan-500"><Play size={12} className="rotate-[-90deg]" /></div>
                  <div className="w-4 h-4 text-cyan-500 flex flex-col gap-[2px]">
                    <div className="w-1 h-1 bg-cyan-500 rounded-full"></div>
                    <div className="w-1 h-1 bg-cyan-500 rounded-full"></div>
                    <div className="w-1 h-1 bg-cyan-500 rounded-full"></div>
                  </div>
                </div>
              </div>
              <div className="bg-white border-t border-gray-100 p-4 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-[#004a61] flex items-center justify-center p-2 rounded">
                    <span className="text-white font-black text-[10px] leading-tight text-center">flexjobs</span>
                  </div>
                  <span className="text-2xl font-medium text-gray-600">FlexJobs</span>
                </div>
                <motion.button 
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="bg-[#ff6b4a] text-white px-12 py-4 rounded-full font-bold text-xl shadow-lg"
                >
                  See More
                </motion.button>
              </div>
            </div>

            {/* Horizontal Grid */}
            <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
              {HORIZONTAL_GRID.map(article => (
                <ArticleCard 
                  key={article.id} 
                  article={article} 
                  onClick={() => handleArticleClick(article)}
                />
              ))}
            </section>

            {/* Latest Stories Section */}
            <section className="mb-16">
              <SectionHeader title="LATEST STORIES" onCategory={handleCategoryClick} />
              <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                {LATEST_STORIES.map(article => (
                  <ArticleCard 
                    key={article.id} 
                    article={article} 
                    horizontal 
                    showExcerpt
                    onClick={() => handleArticleClick(article)}
                  />
                ))}
              </div>
            </section>

            {/* Two Column Layout */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
              {/* Main Content Area */}
              <div className="lg:col-span-2">
                <section className="mb-16">
                  <SectionHeader title="VIDEO GAMES" onCategory={handleCategoryClick} />
                  <div 
                    className="relative group cursor-pointer overflow-hidden mb-6"
                    onClick={() => handleArticleClick({
                      id: 999,
                      category: "GAMES",
                      title: "'Arc Raiders' Discord Integration Exposes Private Messages And Tokens Before Hotfix Release",
                      author: "Isaiah Richard",
                      image: "https://picsum.photos/seed/games/800/450"
                    })}
                  >
                    <motion.div whileHover={{ scale: 1.05 }} className="relative aspect-video">
                      <img 
                        src="https://picsum.photos/seed/games/800/450" 
                        alt="Video Games" 
                        className="w-full h-full object-cover"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
                      <div className="absolute bottom-6 left-6 right-6">
                        <span className="bg-cyan-500 text-white text-[10px] font-black px-2 py-1 uppercase tracking-widest mb-2 inline-block">GAMES</span>
                        <h3 className="text-2xl font-black text-white leading-tight">
                          'Arc Raiders' Discord Integration Exposes Private Messages And Tokens Before Hotfix Release
                        </h3>
                      </div>
                      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-16 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                        <Play className="text-white fill-white" size={32} />
                      </div>
                    </motion.div>
                  </div>
                </section>

                <section className="mb-16">
                  <SectionHeader title="TODAY'S DEALS" onCategory={handleCategoryClick} />
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div className="bg-blue-900 p-8 flex flex-col items-center justify-center text-center group cursor-pointer">
                      <motion.div whileHover={{ scale: 1.1 }} className="text-white text-4xl font-black mb-4 italic">erase<span className="text-cyan-400">Q</span></motion.div>
                      <p className="text-white/70 text-xs font-bold">Best Online Reputation Management Services: Top 5 Compared</p>
                    </div>
                    <div className="bg-gray-50 p-8 flex flex-col items-center justify-center text-center group cursor-pointer">
                      <motion.div whileHover={{ scale: 1.1 }} className="text-gray-400 text-4xl font-black mb-4 flex items-center gap-2">
                        <TrendingUp className="text-cyan-500" /> ExpensePoint
                      </motion.div>
                      <p className="text-gray-500 text-xs font-bold">Top 5 Best Expense Management Software In 2024</p>
                    </div>
                  </div>
                </section>

                <section className="mb-16">
                  <SectionHeader title="PRESS RELEASE" onCategory={handleCategoryClick} />
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {PRESS_RELEASES.map(art => (
                      <ArticleCard 
                        key={art.id} 
                        article={art}
                        small
                        onClick={() => handleArticleClick(art)}
                      />
                    ))}
                  </div>
                </section>

                <section className="mb-16">
                  <SectionHeader title="SPACE NEWS" onCategory={handleCategoryClick} />
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    <ArticleCard 
                      article={{
                        id: 301,
                        category: "SPACE",
                        title: "NASA vs SpaceX Rockets: Key Differences In Technology, Cost, And Performance",
                        excerpt: "NASA and SpaceX remain at the forefront of space exploration, revealing new insights into modern spaceflight missions.",
                        author: "Isaiah Richard",
                        image: "https://picsum.photos/seed/space1/800/600"
                      }}
                      showExcerpt
                      tilt
                      onClick={() => handleArticleClick({
                        id: 301,
                        category: "SPACE",
                        title: "NASA vs SpaceX Rockets: Key Differences In Technology, Cost, And Performance",
                        excerpt: "NASA and SpaceX remain at the forefront of space exploration, revealing new insights into modern spaceflight missions.",
                        author: "Isaiah Richard",
                        image: "https://picsum.photos/seed/space1/800/600"
                      })}
                    />
                    <div className="grid grid-cols-1 gap-6">
                      {[1, 2, 3, 4].map(i => {
                        const art = {
                          id: 302 + i,
                          category: "SPACE",
                          title: `How Starlink-like Satellites Handle 5G Roaming For Airplanes And Ships ${i}`,
                          author: "Glenn Parlow",
                          image: `https://picsum.photos/seed/space${i+1}/400/300`
                        };
                        return (
                          <ArticleCard 
                            key={i} 
                            article={art}
                            horizontal
                            small
                            onClick={() => handleArticleClick(art)}
                          />
                        );
                      })}
                    </div>
                  </div>
                </section>

                <section className="mb-16">
                  <SectionHeader title="GAMING NEWS" onCategory={handleCategoryClick} />
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {GAMING_NEWS.map(art => (
                      <ArticleCard 
                        key={art.id} 
                        article={art}
                        small
                        onClick={() => handleArticleClick(art)}
                      />
                    ))}
                  </div>
                </section>
              </div>

              {/* Sidebar */}
              <aside className="lg:col-span-1">
                <section className="mb-12">
                  <SectionHeader title="EDITOR'S PICKS" viewMore={false} />
                  <div className="flex flex-col gap-6">
                    {EDITORS_PICKS.map(article => (
                      <ArticleCard 
                        key={article.id} 
                        article={article} 
                        horizontal 
                        small 
                        onClick={() => handleArticleClick(article)}
                      />
                    ))}
                  </div>
                </section>

                <section className="mb-12 sticky top-24">
                  <SectionHeader title="MOST POPULAR" viewMore={false} />
                  <div className="flex flex-col gap-6">
                    {[1, 2, 3, 4, 5].map(i => (
                      <div 
                        key={i} 
                        className="flex gap-4 group cursor-pointer"
                        onClick={() => handleArticleClick({
                          id: 1000 + i,
                          category: "TECH",
                          title: "AI Models Keep Threatening Nuclear War In Simulated Crises, New Study Claims",
                          author: "Isaiah Richard",
                          image: `https://picsum.photos/seed/popular${i}/400/300`
                        })}
                      >
                        <span className="text-3xl font-black text-gray-200 group-hover:text-cyan-500 transition-colors">{i}.</span>
                        <div className="flex flex-col">
                          <h4 className="text-sm font-black text-gray-900 leading-tight group-hover:text-cyan-600">
                            AI Models Keep Threatening Nuclear War In Simulated Crises, New Study Claims
                          </h4>
                          <span className="text-[10px] font-bold text-gray-400 mt-1 uppercase">TECH</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </section>
              </aside>
            </div>

            {/* Bottom Ad Banner */}
            <div className="w-full bg-cyan-50 p-8 rounded-lg flex flex-col md:flex-row items-center justify-between gap-6 mb-20">
              <div className="flex items-center gap-6">
                <div className="w-16 h-16 bg-cyan-500 rounded-xl flex items-center justify-center text-white font-black text-2xl">S</div>
                <div>
                  <h4 className="text-lg font-black text-gray-900">Make $25/Hr Or More From Home</h4>
                  <p className="text-sm text-gray-500 font-medium">Find flexible jobs that fit your schedule.</p>
                </div>
              </div>
              <motion.button 
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-cyan-600 text-white px-8 py-3 rounded-full font-black text-sm tracking-widest hover:bg-cyan-700 transition-colors"
              >
                LEARN MORE
              </motion.button>
            </div>
          </motion.main>
        )}

        {view === 'article' && selectedArticle && (
          <DetailView 
            key="article"
            article={selectedArticle} 
            onBack={handleHomeClick} 
          />
        )}

        {view === 'category' && (
          <CategoryView 
            key="category"
            category={selectedCategory} 
            onBack={handleHomeClick}
            onArticleClick={handleArticleClick}
          />
        )}
      </AnimatePresence>

      <Footer onCategory={handleCategoryClick} />

      {/* 3D Floating Elements for "3D Animation" feel */}
      <div className="fixed inset-0 pointer-events-none z-[-1] overflow-hidden">
        <motion.div 
          animate={{ 
            y: [0, -20, 0],
            rotate: [0, 10, 0],
            opacity: [0.1, 0.2, 0.1]
          }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-1/4 -left-20 w-64 h-64 bg-cyan-100 rounded-full blur-3xl"
        />
        <motion.div 
          animate={{ 
            y: [0, 20, 0],
            rotate: [0, -10, 0],
            opacity: [0.05, 0.15, 0.05]
          }}
          transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-1/4 -right-20 w-96 h-96 bg-blue-50 rounded-full blur-3xl"
        />
      </div>
    </div>
  );
}
