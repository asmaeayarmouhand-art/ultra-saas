import React, { useState, useEffect, useLayoutEffect } from 'react';
import { BrowserRouter, Routes, Route, Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import SolutionsPage from './pages/SolutionsPage';
import PricingPage from './pages/PricingPage';

// --- Scroll to Hash Utility ---
const ScrollToHash = () => {
  const { hash, pathname } = useLocation();

  useLayoutEffect(() => {
    if (hash) {
      const id = hash.replace('#', '');
      const element = document.getElementById(id);
      if (element) {
        // Delay slightly to ensure content is rendered
        setTimeout(() => {
          element.scrollIntoView({ behavior: 'smooth' });
        }, 100);
      }
    } else if (pathname === '/') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [hash, pathname]);

  return null;
};
import { 
  ChevronDown, 
  Menu, 
  X, 
  CheckCircle2, 
  ShieldCheck, 
  Zap, 
  Clock, 
  Globe, 
  Smartphone, 
  Database, 
  MessageSquare, 
  ArrowRight,
  Play,
  Star,
  Plus,
  Minus,
  Linkedin,
  Mail,
  Calendar,
  Video,
  Phone,
  MessageCircle,
  Layout,
  Share2
} from 'lucide-react';

// --- Components ---

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Solutions', href: '/solutions', hasDropdown: true },
    { name: 'Reviews', href: '/#reviews' },
    { name: 'About us', hasDropdown: true },
    { name: 'Integrations', hasDropdown: true },
    { name: 'Pricing', href: '/pricing' },
  ];

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-slate-950/90 backdrop-blur-md py-3 shadow-lg' : 'bg-transparent py-6'}`}>
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Link to="/" className="flex items-center gap-2">
            <div className="w-10 h-10 bg-emerald-400 rounded-lg flex items-center justify-center">
              <Play className="text-slate-950 fill-slate-950 w-6 h-6 ml-1" />
            </div>
            <span className="text-2xl font-bold text-white tracking-tighter">ULTRA FIX</span>
          </Link>
        </div>

        {/* Desktop Nav */}
        <div className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <div key={link.name} className="relative group">
              <Link 
                to={link.href || '#'} 
                className="text-slate-200 hover:text-emerald-400 font-medium flex items-center gap-1 transition-colors"
              >
                {link.name}
                {link.hasDropdown && <ChevronDown className="w-4 h-4 group-hover:rotate-180 transition-transform" />}
              </Link>
            </div>
          ))}
        </div>

        <div className="hidden lg:flex items-center gap-4">
          <button className="text-emerald-400 font-semibold hover:text-emerald-300 transition-colors">Log in</button>
          <button className="bg-emerald-400 text-slate-950 px-6 py-2.5 rounded-full font-bold hover:bg-emerald-300 transition-all shadow-[0_0_20px_rgba(52,211,153,0.3)]">
            Try for free
          </button>
        </div>

        {/* Mobile Menu Toggle */}
        <button className="lg:hidden text-white" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-slate-900 border-t border-slate-800 overflow-hidden"
          >
            <div className="px-6 py-8 flex flex-col gap-6">
              {navLinks.map((link) => (
                <Link 
                  key={link.name} 
                  to={link.href || '#'} 
                  className="text-xl font-medium text-slate-200"
                  onClick={() => setIsOpen(false)}
                >
                  {link.name}
                </Link>
              ))}
              <hr className="border-slate-800" />
              <button className="text-emerald-400 font-semibold text-left text-lg">Log in</button>
              <button className="bg-emerald-400 text-slate-950 px-6 py-4 rounded-xl font-bold text-lg">
                Try for free
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => {
  return (
    <section className="relative pt-32 pb-20 overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[600px] bg-emerald-500/10 blur-[120px] rounded-full -z-10" />
      
      <div className="max-w-7xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-slate-800/50 border border-slate-700 text-emerald-400 text-sm font-medium mb-8">
            <Globe className="w-4 h-4" />
            <span>Made in Europe • GDPR & ISO 27001 Compliant</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 tracking-tight leading-[1.1]">
            ULTRA FIX - Your secure <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-cyan-400">
              AI Notetaker
            </span>
          </h1>
          
          <h2 className="text-2xl md:text-3xl text-emerald-400 font-medium mb-8">
            Unlock your potential
          </h2>
          
          <p className="text-lg md:text-xl text-slate-400 max-w-3xl mx-auto mb-10 leading-relaxed">
            Never take notes again and increase your productivity with ULTRA FIX. 
            Let our AI-Notetaker generate reports of your meetings and calls automatically and securely.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
            <button className="w-full sm:w-auto bg-emerald-400 text-slate-950 px-8 py-4 rounded-full font-bold text-lg hover:bg-emerald-300 transition-all shadow-[0_0_30px_rgba(52,211,153,0.2)] flex items-center justify-center gap-2">
              <Play className="w-5 h-5 fill-slate-950" />
              Try ULTRA FIX for free
            </button>
            <button className="w-full sm:w-auto bg-slate-800 text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-slate-700 transition-all border border-slate-700">
              Book a demo
            </button>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 items-center justify-center opacity-60 grayscale hover:grayscale-0 transition-all duration-500 max-w-4xl mx-auto">
            <div className="flex flex-col items-center gap-2">
              <div className="w-12 h-12 bg-slate-800 rounded-lg flex items-center justify-center">
                <Video className="text-white w-6 h-6" />
              </div>
              <span className="text-xs font-bold text-slate-300 uppercase tracking-widest">Zoom / Teams</span>
            </div>
            <div className="flex flex-col items-center gap-2">
              <div className="w-12 h-12 bg-slate-800 rounded-lg flex items-center justify-center">
                <Phone className="text-white w-6 h-6" />
              </div>
              <span className="text-xs font-bold text-slate-300 uppercase tracking-widest">Aircall / VoIP</span>
            </div>
            <div className="flex flex-col items-center gap-2">
              <div className="w-12 h-12 bg-slate-800 rounded-lg flex items-center justify-center">
                <ShieldCheck className="text-white w-6 h-6" />
              </div>
              <span className="text-xs font-bold text-slate-300 uppercase tracking-widest">GDPR Secure</span>
            </div>
            <div className="flex flex-col items-center gap-2">
              <div className="w-12 h-12 bg-slate-800 rounded-lg flex items-center justify-center">
                <Smartphone className="text-white w-6 h-6" />
              </div>
              <span className="text-xs font-bold text-slate-300 uppercase tracking-widest">Mobile App</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

const Strengths = () => {
  const strengths = [
    {
      icon: <Zap className="w-6 h-6 text-emerald-400" />,
      title: "AI note-taking and customized summaries",
      description: "Once your meeting is over, a detailed report is automatically sent to you, including the next tasks and their assignment."
    },
    {
      icon: <ShieldCheck className="w-6 h-6 text-emerald-400" />,
      title: "A commitment to secure your data",
      description: "ULTRA FIX offers maximum security through advanced access rules, data storage in France, and ISO 27001 certification."
    },
    {
      icon: <Clock className="w-6 h-6 text-emerald-400" />,
      title: "Ultra-fast setup",
      description: "Connect your calendar in three clicks, then enjoy the full power of ULTRA FIX! Integrates with Gmail, Outlook, and more."
    },
    {
      icon: <Database className="w-6 h-6 text-emerald-400" />,
      title: "60% time savings",
      description: "Save 4 to 10 hours a month with ULTRA FIX through the automation of note-taking, summarizing, and CRM syncing."
    }
  ];

  return (
    <section className="py-24 bg-slate-900/50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <p className="text-emerald-400 font-semibold uppercase tracking-widest text-sm mb-4">ULTRA FIX's strengths</p>
          <h2 className="text-3xl md:text-5xl font-bold text-white">Free yourself from repetitive tasks.</h2>
        </div>
        
        <div className="grid md:grid-cols-2 gap-8">
          {strengths.map((s, i) => (
            <motion.div 
              key={i}
              whileHover={{ y: -5 }}
              className="p-8 rounded-2xl bg-slate-800/50 border border-slate-700 hover:border-emerald-500/30 transition-all group"
            >
              <div className="w-12 h-12 bg-slate-900 rounded-xl flex items-center justify-center mb-6 border border-slate-700 group-hover:border-emerald-500/50 transition-colors">
                {s.icon}
              </div>
              <h3 className="text-2xl font-bold text-white mb-4">{s.title}</h3>
              <p className="text-slate-400 leading-relaxed">{s.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const FeatureItem = ({ title, items, image, reverse = false }) => {
  return (
    <section className="py-20 overflow-hidden">
      <div className={`max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center ${reverse ? 'lg:flex-row-reverse' : ''}`}>
        <div className={reverse ? 'lg:order-last' : ''}>
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-8 leading-tight">{title}</h2>
          <ul className="space-y-6">
            {items.map((item, i) => (
              <li key={i} className="flex gap-4">
                <div className="mt-1 shrink-0 w-6 h-6 rounded-full bg-emerald-400/20 flex items-center justify-center">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                </div>
                <span className="text-slate-300 text-lg leading-relaxed">{item}</span>
              </li>
            ))}
          </ul>
          <button className="mt-10 bg-emerald-400 text-slate-950 px-8 py-3 rounded-full font-bold hover:bg-emerald-300 transition-all">
            Try for free
          </button>
        </div>
        <div className={`relative ${reverse ? 'lg:order-first' : ''}`}>
          <div className="absolute inset-0 bg-emerald-500/10 blur-[80px] rounded-full -z-10" />
          <img 
            src={image} 
            alt={title} 
            className="rounded-2xl shadow-2xl border border-slate-700 w-full"
            referrerPolicy="no-referrer"
          />
        </div>
      </div>
    </section>
  );
};

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const faqs = [
    {
      q: "What is ULTRA FIX?",
      a: "ULTRA FIX is an AI note-taking tool that automates note-taking, writes summaries, and captures the follow-up tasks during meetings and conversations."
    },
    {
      q: "How does an AI note-taker like ULTRA FIX work?",
      a: "ULTRA FIX uses advanced artificial intelligence algorithms to automatically take notes, analyzing discussions and generating relevant summaries."
    },
    {
      q: "Which platforms is ULTRA FIX compatible with?",
      a: "ULTRA FIX is compatible with all your video conferencing, VOIP, productivity, and CRM tools. Examples include Zoom, Meet, Teams, Gmail, Notion, Slack, Aircall, Salesforce, etc."
    },
    {
      q: "Are my conversations secure?",
      a: "Yes, ULTRA FIX ensures data security through SSL encryption, GDPR compliance, and ISO 27001 certification. Data is stored in Europe."
    }
  ];

  return (
    <section className="py-24 max-w-4xl mx-auto px-6">
      <h2 className="text-4xl font-bold text-white text-center mb-16">Questions & Answers</h2>
      <div className="space-y-4">
        {faqs.map((faq, i) => (
          <div key={i} className="border border-slate-800 rounded-2xl overflow-hidden bg-slate-900/30">
            <button 
              className="w-full px-8 py-6 flex items-center justify-between text-left hover:bg-slate-800/50 transition-colors"
              onClick={() => setOpenIndex(openIndex === i ? null : i)}
            >
              <span className="text-xl font-semibold text-white">{faq.q}</span>
              {openIndex === i ? <Minus className="text-emerald-400" /> : <Plus className="text-emerald-400" />}
            </button>
            <AnimatePresence>
              {openIndex === i && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="px-8 pb-6 text-slate-400 leading-relaxed text-lg"
                >
                  {faq.a}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        ))}
      </div>
    </section>
  );
};

const ReviewCard = ({ name, role, company, content, image }: { name: string, role: string, company: string, content: string, image: string }) => (
  <div className="p-6 rounded-2xl bg-slate-800/50 border border-slate-700 flex flex-col gap-4">
    <div className="flex items-center gap-4">
      <img src={image} alt={name} className="w-12 h-12 rounded-full object-cover" referrerPolicy="no-referrer" />
      <div>
        <h4 className="font-bold text-white">{name}</h4>
        <p className="text-xs text-slate-500">{role} - {company}</p>
      </div>
    </div>
    <div className="flex gap-1">
      {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 text-emerald-400 fill-emerald-400" />)}
    </div>
    <p className="text-slate-300 italic">"{content}"</p>
  </div>
);

const Footer = () => {
  return (
    <footer className="bg-slate-950 pt-20 pb-10 border-t border-slate-900">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
          <div className="space-y-6">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-emerald-400 rounded flex items-center justify-center">
                <Play className="text-slate-950 fill-slate-950 w-4 h-4 ml-0.5" />
              </div>
              <span className="text-xl font-bold text-white">ULTRA FIX</span>
            </div>
            <p className="text-slate-500 text-sm leading-relaxed">
              ULTRA FIX AI Notetaker takes notes for you. Made in Europe, secure and compliant.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-slate-900 flex items-center justify-center text-slate-400 hover:text-emerald-400 transition-colors border border-slate-800">
                <Linkedin className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-slate-900 flex items-center justify-center text-slate-400 hover:text-emerald-400 transition-colors border border-slate-800">
                <Mail className="w-5 h-5" />
              </a>
            </div>
          </div>
          
          <div>
            <h4 className="text-white font-bold mb-6">Integrations</h4>
            <ul className="space-y-4 text-slate-500 text-sm">
              <li><a href="#" className="hover:text-emerald-400 transition-colors">Conferencing</a></li>
              <li><a href="#" className="hover:text-emerald-400 transition-colors">Calendar</a></li>
              <li><a href="#" className="hover:text-emerald-400 transition-colors">CRM</a></li>
              <li><a href="#" className="hover:text-emerald-400 transition-colors">VoIP</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-white font-bold mb-6">About us</h4>
            <ul className="space-y-4 text-slate-500 text-sm">
              <li><a href="#" className="hover:text-emerald-400 transition-colors">Who are we?</a></li>
              <li><a href="#" className="hover:text-emerald-400 transition-colors">Our team</a></li>
              <li><a href="#" className="hover:text-emerald-400 transition-colors">Careers</a></li>
              <li><a href="#" className="hover:text-emerald-400 transition-colors">Contact us</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-white font-bold mb-6">Legal</h4>
            <ul className="space-y-4 text-slate-500 text-sm">
              <li><a href="#" className="hover:text-emerald-400 transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-emerald-400 transition-colors">Terms of Service</a></li>
              <li><a href="#" className="hover:text-emerald-400 transition-colors">Security</a></li>
              <li><a href="#" className="hover:text-emerald-400 transition-colors">Cookies policy</a></li>
            </ul>
          </div>
        </div>
        
        <div className="pt-10 border-t border-slate-900 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-slate-600 text-xs">© 2026 ULTRA FIX. All rights reserved.</p>
          <div className="flex gap-8">
            <img src="https://reliable-canvas-66698e1f5b.media.strapiapp.com/thumbnail_gdpr_dcc69f7409.png" alt="GDPR" className="h-8 opacity-50" referrerPolicy="no-referrer" />
            <img src="https://reliable-canvas-66698e1f5b.media.strapiapp.com/thumbnail_ISO_27001_v2022_2_f59996e0bd.png" alt="ISO 27001" className="h-8 opacity-50" referrerPolicy="no-referrer" />
          </div>
        </div>
      </div>
    </footer>
  );
};

const HomePage = () => {
  return (
    <main>
      <Hero />
      
      <Strengths />
      
      <FeatureItem 
        title="Free Yourself from Manual Note-Taking"
        items={[
          "Automatically record every meeting effortlessly.",
          "ULTRA FIX takes notes so you can focus on discussions.",
          "Easily find the essentials with instant summaries.",
          "Customize your summaries to fit your preferred structure."
        ]}
        image="https://i.postimg.cc/xdJb555S/Gemini-Generated-Image-ufnahhufnahhufna(1).png"
      />
      
      <FeatureItem 
        title="Never miss next steps again"
        items={[
          "ULTRA FIX identifies and highlights next steps for a more structured follow-up.",
          "Tasks are automatically assigned to the right person.",
          "Sync directly with your project management tools."
        ]}
        image="https://reliable-canvas-66698e1f5b.media.strapiapp.com/medium_Leexi_Homepage_Follow_up_tasks_f7d1a19b50.png"
        reverse
      />
      
      <FeatureItem 
        title="Ask ULTRA FIX: Your Personal Assistant"
        items={[
          "Interact with your summaries via a personal AI assistant.",
          "Get instant answers to your questions about the recordings.",
          "Get the help you need in just a few clicks."
        ]}
        image="https://i.postimg.cc/HndhgVv6/Gemini-Generated-Image-58n7ws58n7ws58n7-(1).png"
      />

      <FeatureItem 
        title="Library of Prompts and Custom Prompts"
        items={[
          "Access a rich library of ready-to-use prompts for your summaries.",
          "Create your own custom prompts according to your specific needs.",
          "Standardize reporting across your entire team."
        ]}
        image="https://reliable-canvas-66698e1f5b.media.strapiapp.com/medium_Leexi_Homepage_Prompts_library_8fc23e66a5.png"
        reverse
      />

      <FeatureItem 
        title="External Sharing of Summaries"
        items={[
          "Facilitate collaboration by sharing your summaries with people outside your team.",
          "Use a secure link to easily send key points and next steps.",
          "Control access with password protection and expiration dates."
        ]}
        image="https://reliable-canvas-66698e1f5b.media.strapiapp.com/medium_Leexi_Homepage_Share_externals_c0075673f6.png"
      />

      <FeatureItem 
        title="Mobile App for In-Person Meetings"
        items={[
          "Record in person meetings directly in the app.",
          "Re-listen to your recordings anytime within the app.",
          "Access your ULTRA FIX space online to find your meetings and analyses."
        ]}
        image="https://reliable-canvas-66698e1f5b.media.strapiapp.com/medium_Leexi_Homepage_app_mobile_741ee96442.png"
        reverse
      />

      <FeatureItem 
        title="Never fill anything in your CRM again"
        items={[
          "ULTRA FIX automatically fills in your CRM fields.",
          "Your summaries are automatically synced in your CRM.",
          "Reduce errors and time spent on updating your notes."
        ]}
        image="https://reliable-canvas-66698e1f5b.media.strapiapp.com/medium_Leexi_Homepage_CRM_EN_18c47a4ded.png"
      />

      <section className="py-24 bg-slate-900/20" id="pricing">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h2 className="text-4xl md:text-6xl font-bold text-white mb-16">To get started quickly</h2>
          <div className="grid md:grid-cols-3 gap-12 relative">
            <div className="flex flex-col items-center gap-6">
              <div className="w-20 h-20 bg-emerald-400/10 rounded-3xl flex items-center justify-center border border-emerald-400/20">
                <Zap className="w-10 h-10 text-emerald-400" />
              </div>
              <h3 className="text-2xl font-bold text-white">Quick set up</h3>
              <p className="text-slate-400">Connect your calendar and you're ready to go in less than 2 minutes.</p>
            </div>
            <div className="flex flex-col items-center gap-6">
              <div className="w-20 h-20 bg-emerald-400/10 rounded-3xl flex items-center justify-center border border-emerald-400/20">
                <Calendar className="w-10 h-10 text-emerald-400" />
              </div>
              <h3 className="text-2xl font-bold text-white">1-week-long free trial</h3>
              <p className="text-slate-400">Test all features with no commitment and see the value for yourself.</p>
            </div>
            <div className="flex flex-col items-center gap-6">
              <div className="w-20 h-20 bg-emerald-400/10 rounded-3xl flex items-center justify-center border border-emerald-400/20">
                <Star className="w-10 h-10 text-emerald-400" />
              </div>
              <h3 className="text-2xl font-bold text-white">Results from the first week</h3>
              <p className="text-slate-400">Experience immediate productivity gains and better meeting follow-ups.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-slate-900/30" id="reviews">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <p className="text-emerald-400 font-semibold uppercase tracking-widest text-sm mb-4">Customer reviews</p>
            <h2 className="text-3xl md:text-5xl font-bold text-white">What our customers are saying</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <ReviewCard 
              name="Darshi McKenzie"
              role="VP Global Sales"
              company="Kolomolo"
              content="ULTRA FIX is my tool of choice. Epic stuff from an epic team!"
              image="https://reliable-canvas-66698e1f5b.media.strapiapp.com/thumbnail_1695077894162_ba751a8b1a.jpeg"
            />
            <ReviewCard 
              name="Arnaud Bidou"
              role="Co-CEO"
              company="Mediapilote"
              content="Frankly, it's saved me an incredible amount of time and, above all, I've never lost the essence of an exchange with a customer anymore."
              image="https://reliable-canvas-66698e1f5b.media.strapiapp.com/1719409080506_175a163c32.jpeg"
            />
            <ReviewCard 
              name="Ari Neumann"
              role="Cloud Specialist"
              company="TechWize"
              content="Meet ULTRA FIX, your AI assistant designed for video meetings and calls. This could be a real game-changer! ✨"
              image="https://reliable-canvas-66698e1f5b.media.strapiapp.com/thumbnail_ari_464b011638.jpeg"
            />
          </div>
        </div>
      </section>

      <section className="py-24 bg-gradient-to-b from-slate-950 to-emerald-950/20">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-8">Integrations with all your favorite applications</h2>
          <div className="flex flex-wrap justify-center gap-8 mb-16 opacity-80">
            <div className="w-20 h-20 bg-slate-800 rounded-2xl flex items-center justify-center p-4 border border-slate-700">
              <Video className="w-full h-full text-emerald-400" />
            </div>
            <div className="w-20 h-20 bg-slate-800 rounded-2xl flex items-center justify-center p-4 border border-slate-700">
              <Calendar className="w-full h-full text-emerald-400" />
            </div>
            <div className="w-20 h-20 bg-slate-800 rounded-2xl flex items-center justify-center p-4 border border-slate-700">
              <MessageSquare className="w-full h-full text-emerald-400" />
            </div>
            <div className="w-20 h-20 bg-slate-800 rounded-2xl flex items-center justify-center p-4 border border-slate-700">
              <Layout className="w-full h-full text-emerald-400" />
            </div>
            <div className="w-20 h-20 bg-slate-800 rounded-2xl flex items-center justify-center p-4 border border-slate-700">
              <Share2 className="w-full h-full text-emerald-400" />
            </div>
          </div>
          <Link to="/solutions" className="bg-emerald-400 text-slate-950 px-10 py-4 rounded-full font-bold text-lg hover:bg-emerald-300 transition-all flex items-center gap-2 mx-auto w-fit">
            See all integrations <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>

      <FAQ />

      <section className="py-24 px-6">
        <div className="max-w-5xl mx-auto bg-slate-900 rounded-[2rem] p-12 md:p-20 text-center relative overflow-hidden border border-slate-800 shadow-2xl">
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-emerald-400 to-cyan-400" />
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">Ready to boost your productivity with ULTRA FIX?</h2>
          <p className="text-slate-400 text-lg mb-10 max-w-2xl mx-auto">
            Join thousands of professionals who have unlocked their potential with our AI Notetaker.
          </p>
          <button className="bg-emerald-400 text-slate-950 px-12 py-5 rounded-full font-bold text-xl hover:bg-emerald-300 transition-all shadow-[0_0_40px_rgba(52,211,153,0.3)]">
            Start your free trial
          </button>
        </div>
      </section>
    </main>
  );
};

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToHash />
      <div className="min-h-screen bg-slate-950 text-slate-200 selection:bg-emerald-400/30 selection:text-emerald-400 font-sans">
        <Navbar />
        
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/solutions" element={<SolutionsPage />} />
          <Route path="/pricing" element={<PricingPage />} />
        </Routes>
        
        <Footer />
      </div>
    </BrowserRouter>
  );
}
