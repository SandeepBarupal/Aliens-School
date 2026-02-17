
import React, { useState, useEffect } from 'react';
import { 
  Menu, 
  X, 
  Terminal, 
  Palette, 
  Users, 
  Calendar, 
  ArrowRight, 
  CheckCircle2, 
  Clock, 
  MapPin, 
  Mail, 
  Phone,
  ChevronDown,
  Globe,
  Database,
  Briefcase,
  Zap,
  Quote
} from 'lucide-react';

// --- Custom Alien Logo Component ---
const AlienLogo = ({ className = "w-8 h-8", color = "currentColor" }: { className?: string, color?: string }) => (
  <svg 
    viewBox="0 0 100 125" 
    className={className} 
    fill="none" 
    xmlns="http://www.w3.org/2000/svg"
  >
    {/* Alien Head Outline */}
    <path 
      d="M50 10C28 10 10 28 10 50C10 72 25 90 50 110C75 90 90 72 90 50C90 28 72 10 50 10Z" 
      stroke={color} 
      strokeWidth="3" 
      strokeLinecap="round" 
      strokeLinejoin="round"
    />
    {/* Planet-like Ring passing through eyes area */}
    <ellipse 
      cx="50" cy="55" rx="45" ry="12" 
      stroke={color} 
      strokeWidth="2" 
      strokeDasharray="4 2"
      transform="rotate(-5 50 55)"
    />
    {/* Eyes */}
    <ellipse cx="32" cy="52" rx="12" ry="18" fill={color} transform="rotate(-25 32 52)" />
    <ellipse cx="68" cy="52" rx="12" ry="18" fill={color} transform="rotate(25 68 52)" />
    {/* 4-Pointed Stars (Sparkles) */}
    {/* Top Star */}
    <path d="M50 20 L52 26 L58 28 L52 30 L50 36 L48 30 L42 28 L48 26 Z" fill={color} />
    {/* Left Side Star */}
    <path d="M20 38 L21.5 42 L25 43 L21.5 44 L20 48 L18.5 44 L15 43 L18.5 42 Z" fill={color} />
    {/* Right Side Star */}
    <path d="M80 38 L81.5 42 L85 43 L81.5 44 L80 48 L78.5 44 L75 43 L78.5 42 Z" fill={color} />
    {/* Bottom Star */}
    <path d="M50 90 L51.5 94 L55 95 L51.5 96 L50 100 L48.5 96 L45 95 L48.5 94 Z" fill={color} />
  </svg>
);

const Branding = ({ dark = false }: { dark?: boolean }) => (
  <div className="flex items-center space-x-3 group cursor-pointer">
    <div className={`w-11 h-11 rounded-xl flex items-center justify-center transition-all duration-500 group-hover:rotate-[360deg] shadow-lg ${dark ? 'bg-slate-800' : 'bg-blue-600 shadow-blue-200'}`}>
      <AlienLogo className="w-7 h-7" color="white" />
    </div>
    <div className="flex flex-col -space-y-1">
      <span className={`font-extrabold text-xl tracking-tighter leading-none ${dark ? 'text-white' : 'text-slate-900'}`}>
        ALIENS
      </span>
      <span className={`font-bold text-xs tracking-[0.2em] opacity-80 ${dark ? 'text-blue-400' : 'text-blue-600'}`}>
        SCHOOL
      </span>
    </div>
  </div>
);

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
    { name: 'Home', href: '#home' },
    { name: 'Streams', href: '#streams' },
    { name: 'Training', href: '#training' },
    { name: 'Stories', href: '#stories' },
    { name: 'Resources', href: '#resources' },
    { name: 'FAQ', href: '#faq' },
  ];

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-white/90 backdrop-blur-md shadow-sm py-3' : 'bg-transparent py-5'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          <Branding />

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <a key={link.name} href={link.href} className="text-slate-600 hover:text-blue-600 font-medium transition-colors">
                {link.name}
              </a>
            ))}
            <a href="#admission" className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-2.5 rounded-full font-bold transition-all transform hover:scale-105 active:scale-95 shadow-lg shadow-orange-100">
              Apply Now
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button onClick={() => setIsOpen(!isOpen)} className="text-slate-900 p-2">
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav */}
      <div className={`md:hidden absolute top-full left-0 right-0 bg-white border-b transition-all duration-300 overflow-hidden ${isOpen ? 'max-h-96' : 'max-h-0'}`}>
        <div className="px-4 pt-2 pb-6 space-y-4">
          {navLinks.map((link) => (
            <a key={link.name} href={link.href} onClick={() => setIsOpen(false)} className="block text-slate-700 font-semibold py-2">
              {link.name}
            </a>
          ))}
          <a href="#admission" onClick={() => setIsOpen(false)} className="block w-full text-center bg-blue-600 text-white py-3 rounded-xl font-bold">
            Apply Now
          </a>
        </div>
      </div>
    </nav>
  );
};

const Hero = () => {
  return (
    <section id="home" className="pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden relative">
      <div className="absolute top-0 right-0 -z-10 w-1/2 h-full bg-gradient-to-l from-blue-50 to-transparent rounded-bl-[100px]"></div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8 text-center lg:text-left">
            <div className="inline-flex items-center space-x-2 bg-blue-50 text-blue-700 px-4 py-2 rounded-full font-bold text-sm border border-blue-100 uppercase tracking-widest">
              <Zap size={16} />
              <span>100% Free Education</span>
            </div>
            <h1 className="text-5xl lg:text-7xl font-extrabold leading-tight text-slate-900">
              Future-Ready IT Skills for <span className="text-gradient">Everyone.</span>
            </h1>
            <p className="text-lg text-slate-600 max-w-xl mx-auto lg:mx-0">
              Aliens School ek skill-based free school hai jahan Web Design, Development aur Marketing real company projects ke saath sikhaya jata hai. Degree se zyada output important hai.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start space-y-4 sm:space-y-0 sm:space-x-4">
              <a href="#admission" className="w-full sm:w-auto px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white rounded-2xl font-bold text-lg shadow-xl shadow-blue-200 transition-all transform hover:-translate-y-1">
                Apply for Next Batch
              </a>
              <a href="#streams" className="w-full sm:w-auto px-8 py-4 bg-white text-slate-900 border border-slate-200 rounded-2xl font-bold text-lg hover:bg-slate-50 transition-all flex items-center justify-center space-x-2">
                <span>Explore Streams</span>
                <ArrowRight size={20} />
              </a>
            </div>
            <div className="flex items-center justify-center lg:justify-start space-x-6 pt-4">
              <div className="flex -space-x-2">
                {[1, 2, 3, 4].map(i => (
                  <img key={i} src={`https://picsum.photos/seed/${i}/40/40`} className="w-10 h-10 rounded-full border-2 border-white" alt="student" />
                ))}
              </div>
              <p className="text-sm font-medium text-slate-500">
                Join <span className="text-slate-900 font-bold">100+</span> active builders
              </p>
            </div>
          </div>
          <div className="relative">
            <div className="absolute inset-0 bg-blue-600 blur-[100px] opacity-10 rounded-full"></div>
            <div className="relative glass-card p-8 rounded-[40px] shadow-2xl border border-white/50">
              <img src="https://picsum.photos/seed/tech/800/600" className="rounded-[24px] shadow-lg mb-6 w-full" alt="Aliens Workspace" />
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-100">
                  <p className="text-blue-600 font-bold text-2xl">0₹</p>
                  <p className="text-xs text-slate-500 font-bold uppercase tracking-wider">Tuition Fee</p>
                </div>
                <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-100">
                  <p className="text-orange-500 font-bold text-2xl">Live</p>
                  <p className="text-xs text-slate-500 font-bold uppercase tracking-wider">Daily Training</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Stats = () => {
  const stats = [
    { label: 'Active Students', value: '100+', icon: <Users className="text-blue-600" /> },
    { label: 'Learning Streams', value: '3 Main', icon: <Terminal className="text-orange-500" /> },
    { label: 'Daily Classes', value: 'Live', icon: <Calendar className="text-purple-600" /> },
    { label: 'Real Projects', value: 'Unlimited', icon: <Database className="text-emerald-500" /> },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-10 relative z-10">
      <div className="bg-white rounded-[32px] shadow-2xl shadow-blue-100 p-8 lg:p-12 border border-slate-100 grid md:grid-cols-4 gap-8">
        {stats.map((stat, i) => (
          <div key={i} className="flex flex-col items-center text-center space-y-2">
            <div className="p-3 bg-slate-50 rounded-2xl mb-2">
              {React.cloneElement(stat.icon as React.ReactElement, { size: 32 })}
            </div>
            <h3 className="text-3xl font-extrabold text-slate-900">{stat.value}</h3>
            <p className="text-slate-500 font-medium">{stat.label}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

const WhatIsAliens = () => {
  return (
    <section className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="relative">
            <div className="w-full aspect-square bg-blue-50 rounded-[64px] relative overflow-hidden">
              <img src="https://picsum.photos/seed/aliens/600/600" className="w-full h-full object-cover mix-blend-multiply opacity-80" alt="Students Working" />
              <div className="absolute bottom-8 left-8 right-8 bg-white/90 backdrop-blur-md p-6 rounded-3xl border border-white shadow-xl">
                <p className="font-bold text-slate-900 text-lg">"Free, Skill-First, System-Based Education"</p>
                <p className="text-slate-500 text-sm mt-1">Building the next generation of builders.</p>
              </div>
            </div>
          </div>
          <div className="space-y-8">
            <div className="space-y-4">
              <h2 className="text-4xl font-extrabold text-slate-900">What is Aliens School?</h2>
              <div className="h-2 w-20 bg-blue-600 rounded-full"></div>
            </div>
            <p className="text-lg text-slate-600 leading-relaxed">
              Aliens School ek aisi jagah hai jahan degree se zyada skill aur real output important hai. Yahan students ko foundation se le kar advanced level tak train kiya jata hai – coding, design, marketing, management, sab ek hi ecosystem ke under.
            </p>
            <ul className="space-y-4">
              {[
                "Free, System-Based Learning",
                "Real Company Environment",
                "Daily Discipline & Systems",
                "Direct Career Roadmaps"
              ].map((item, i) => (
                <li key={i} className="flex items-center space-x-3">
                  <div className="bg-emerald-100 p-1 rounded-full">
                    <CheckCircle2 className="text-emerald-600" size={20} />
                  </div>
                  <span className="font-semibold text-slate-700">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

const Streams = () => {
  const streams = [
    {
      title: "Development Group",
      icon: <Terminal className="text-blue-600" size={40} />,
      skills: "Web Design • PHP • JavaScript • Flutter • Python",
      description: "Code, logic, architecture aur real applications. Yahan se tumhara tech career strong banta hai – websites, apps, backend, sab kuch.",
      color: "blue",
      link: "#"
    },
    {
      title: "Presentation Group",
      icon: <Palette className="text-orange-500" size={40} />,
      skills: "Sales & Marketing • Graphics & Animation",
      description: "Branding, communication, design aur marketing. Yahan creativity ko business me convert karna sikhte ho – ads, content, visuals sab.",
      color: "orange",
      link: "#"
    },
    {
      title: "Management Group",
      icon: <Briefcase className="text-purple-600" size={40} />,
      skills: "Project Managers • Captains",
      description: "Systems, planning, team management aur ownership. Yahan se leaders nikalte hain jo team ko direction dete hain.",
      color: "purple",
      link: "#"
    }
  ];

  return (
    <section id="streams" className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-4xl font-extrabold text-slate-900">Streams & Learning Groups</h2>
          <p className="text-lg text-slate-500 max-w-2xl mx-auto">Har student ko clear path – Development, Presentation ya Management.</p>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {streams.map((stream, i) => (
            <div key={i} className="bg-white p-10 rounded-[40px] shadow-lg border border-slate-100 hover:shadow-2xl transition-all group flex flex-col h-full">
              <div className={`w-20 h-20 rounded-3xl mb-8 flex items-center justify-center bg-${stream.color}-50 transition-colors group-hover:bg-${stream.color}-100`}>
                {stream.icon}
              </div>
              <h3 className="text-2xl font-extrabold text-slate-900 mb-2">{stream.title}</h3>
              <p className={`text-sm font-bold text-${stream.color}-600 uppercase tracking-widest mb-6`}>{stream.skills}</p>
              <p className="text-slate-600 mb-8 flex-grow">{stream.description}</p>
              <a href={stream.link} className={`flex items-center space-x-2 font-bold text-slate-900 group-hover:text-${stream.color}-600 transition-colors`}>
                <span>View Stream</span>
                <ArrowRight size={18} />
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const WeeklySchedule = () => {
  const schedule = [
    { day: "Monday", group: "Development", focus: "Core Coding & Web Foundations" },
    { day: "Tuesday", group: "Presentation", focus: "Sales, Marketing & Visual Communication" },
    { day: "Wednesday", group: "Management", focus: "Planning, System Design & Leadership" },
    { day: "Thursday", group: "Development", focus: "Projects, Debugging & Architecture" },
    { day: "Friday", group: "Presentation", focus: "Campaigns, Social Media & Branding" },
    { day: "Saturday", group: "Management", focus: "Execution, Reporting & Ownership" },
    { day: "Sunday", group: "All Students", focus: "Mindset, Q&A, Weekly Review & Goals" },
  ];

  return (
    <section id="training" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-3 gap-16">
          <div className="lg:col-span-1 space-y-6">
            <h2 className="text-4xl font-extrabold text-slate-900 leading-tight">Weekly Training System</h2>
            <p className="text-lg text-slate-600">Har din ka focus clear hai – koi bhi din waste nahi jata. Hamara system students ko discipline ke saath growth deta hai.</p>
            <div className="p-6 bg-orange-50 rounded-3xl border border-orange-100">
              <p className="font-bold text-orange-800 mb-2">Note:</p>
              <p className="text-orange-700">Participation mandatory hai. Har student ko daily real-tasks aur project updates dene hote hain.</p>
            </div>
          </div>
          <div className="lg:col-span-2 overflow-hidden rounded-[32px] border border-slate-100 shadow-xl">
            <table className="w-full text-left">
              <thead className="bg-slate-900 text-white">
                <tr>
                  <th className="px-6 py-5 font-bold uppercase tracking-wider text-sm">Day</th>
                  <th className="px-6 py-5 font-bold uppercase tracking-wider text-sm">Group</th>
                  <th className="px-6 py-5 font-bold uppercase tracking-wider text-sm">Focus</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {schedule.map((row, i) => (
                  <tr key={i} className="hover:bg-slate-50 transition-colors">
                    <td className="px-6 py-5 font-bold text-slate-900">{row.day}</td>
                    <td className="px-6 py-5">
                      <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${
                        row.group === 'Development' ? 'bg-blue-100 text-blue-700' :
                        row.group === 'Presentation' ? 'bg-orange-100 text-orange-700' :
                        row.group === 'Management' ? 'bg-purple-100 text-purple-700' :
                        'bg-slate-100 text-slate-700'
                      }`}>
                        {row.group}
                      </span>
                    </td>
                    <td className="px-6 py-5 text-slate-600 font-medium">{row.focus}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
};

const FinancialModel = () => {
  return (
    <section className="py-24 bg-slate-900 text-white overflow-hidden relative">
      <div className="absolute top-0 right-0 w-1/3 h-full bg-blue-600/10 blur-[120px]"></div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-4 mb-20">
          <h2 className="text-4xl font-extrabold">How is Education 100% Free?</h2>
          <p className="text-slate-400 max-w-2xl mx-auto">Aliens School ka financial model clear, transparent aur long-term hai.</p>
        </div>
        <div className="grid lg:grid-cols-2 gap-12">
          <div className="space-y-12">
            <div className="space-y-6">
              <h3 className="text-2xl font-bold flex items-center space-x-3">
                <span className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center">1</span>
                <span>Funded by Aliens Ecosystem</span>
              </h3>
              <p className="text-slate-400 leading-relaxed text-lg pl-12">
                Aliens School ka kharch Aliens Company, Aliens Foundation aur future me ecosystem se generate hone wali income se cover hota hai. Students se koi tuition fee charge nahi hoti.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pl-12">
                {["Client projects income", "Foundation donations", "Internal tools revenue", "Products income"].map((v, i) => (
                  <div key={i} className="flex items-center space-x-2 text-slate-300">
                    <CheckCircle2 size={18} className="text-blue-500" />
                    <span>{v}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="space-y-6">
              <h3 className="text-2xl font-bold flex items-center space-x-3">
                <span className="w-10 h-10 bg-orange-500 rounded-xl flex items-center justify-center">2</span>
                <span>Student Commitment</span>
              </h3>
              <p className="text-slate-400 leading-relaxed text-lg pl-12">
                Free ka matlab easy nahi hota. Serious, focused aur growth mindset wale students ke liye hi ye best environment hai.
              </p>
              <div className="flex items-start space-x-4 pl-12 bg-white/5 p-6 rounded-3xl border border-white/10">
                <Clock className="text-orange-500 shrink-0 mt-1" />
                <div>
                  <p className="font-bold text-white mb-1">Strict Rules</p>
                  <p className="text-sm text-slate-400">Rules follow nahi kiye to seat kisi aur ko de di jaati hai.</p>
                </div>
              </div>
            </div>
          </div>
          <div className="relative flex items-center justify-center">
            <div className="relative glass-card bg-white/5 border-white/10 p-10 rounded-[48px] shadow-2xl">
              <div className="space-y-8 text-center">
                <div className="w-24 h-24 bg-gradient-to-br from-blue-500 to-purple-600 rounded-3xl mx-auto flex items-center justify-center text-4xl shadow-2xl shadow-blue-500/20">
                  <Globe />
                </div>
                <h4 className="text-3xl font-extrabold">Join the Ecosystem</h4>
                <p className="text-slate-400">Premium education, Zero tuition fee. Sirf tumhara commitment aur discipline chahiye.</p>
                <a href="#admission" className="inline-block px-10 py-5 bg-white text-slate-900 rounded-2xl font-extrabold text-xl hover:bg-slate-100 transition-all shadow-xl shadow-white/10">
                  Check Admission Process
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const SuccessStories = () => {
  const stories = [
    {
      name: "Student A",
      role: "Web Designer • Development Group",
      content: "Mujhe sirf HTML/CSS aata tha. Aliens School me aake maine complete web design system, UX thinking aur real client projects pe kaam kiya. Ab mera khud ka portfolio live hai.",
      image: "https://picsum.photos/seed/s1/100/100"
    },
    {
      name: "Student B",
      role: "Digital Marketer • Presentation Group",
      content: "Pehle sirf social media use karta tha, yahan se campaigns plan karna, CTR, funnel aur content strategy samajh me aaya. Ab mai clients ke liye marketing plan bana sakta hoon.",
      image: "https://picsum.photos/seed/s2/100/100"
    },
    {
      name: "Student C",
      role: "Project Captain • Management Group",
      content: "Aliens School ne mujhe sirf skill nahi di, ownership sikhayi. Ab mai team handle karta hoon, reports banata hoon aur deadlines manage karta hoon.",
      image: "https://picsum.photos/seed/s3/100/100"
    }
  ];

  return (
    <section id="stories" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-4 mb-20">
          <h2 className="text-4xl font-extrabold text-slate-900">Real Stories, Real Work</h2>
          <p className="text-lg text-slate-500 max-w-2xl mx-auto">See how students transform their lives through our system-based education.</p>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {stories.map((story, i) => (
            <div key={i} className="bg-slate-50 p-10 rounded-[40px] border border-slate-100 relative shadow-sm hover:shadow-md transition-shadow">
              <div className="absolute -top-6 left-10">
                <Quote size={48} className="text-blue-200" fill="currentColor" />
              </div>
              <p className="text-slate-600 mb-8 italic relative z-10 text-lg leading-relaxed">"{story.content}"</p>
              <div className="flex items-center space-x-4 border-t border-slate-200 pt-8">
                <img src={story.image} className="w-14 h-14 rounded-full border-2 border-white shadow-md" alt={story.name} />
                <div>
                  <h4 className="font-extrabold text-slate-900">{story.name}</h4>
                  <p className="text-xs font-bold text-blue-600 uppercase tracking-widest">{story.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Resources = () => {
  const resources = [
    {
      title: "PHP Developer Roadmap",
      type: "Roadmap",
      desc: "Step-by-step PHP roadmap – basics se le kar advanced topics, security, database aur APIs.",
      link: "Open Roadmap →",
      color: "blue"
    },
    {
      title: "Web Design Notes",
      type: "Notes",
      desc: "Layouts, typography, color theory, responsive design aur Aliens style ke examples.",
      link: "View Notes →",
      color: "orange"
    },
    {
      title: "Digital Marketing Basics",
      type: "Guide",
      desc: "SEO, social media, funnels, ads aur content strategy – beginners ke liye clear Hinglish guide.",
      link: "Read Guide →",
      color: "emerald"
    }
  ];

  return (
    <section id="resources" className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-4">
          <div className="space-y-4">
            <h2 className="text-4xl font-extrabold text-slate-900">Notes & Roadmaps</h2>
            <p className="text-lg text-slate-500">Free study material jo aliens.school ko SEO se bhi strong banata hai.</p>
          </div>
          <button className="px-6 py-3 bg-white text-slate-900 font-bold rounded-2xl border border-slate-200 shadow-sm hover:bg-slate-50 transition-colors">
            Explore All Resources
          </button>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {resources.map((item, i) => (
            <div key={i} className="bg-white p-8 rounded-[32px] border border-slate-100 shadow-lg group hover:-translate-y-2 transition-all">
              <span className={`inline-block px-3 py-1 rounded-full text-[10px] font-extrabold uppercase tracking-tighter bg-${item.color}-50 text-${item.color}-600 border border-${item.color}-100 mb-6`}>
                {item.type}
              </span>
              <h3 className="text-2xl font-extrabold text-slate-900 mb-4">{item.title}</h3>
              <p className="text-slate-500 mb-8">{item.desc}</p>
              <button className="text-slate-900 font-bold flex items-center space-x-2 group-hover:text-blue-600 transition-colors">
                <span>{item.link}</span>
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Admission = () => {
  const steps = [
    { title: "Apply", desc: "Basic form fill karo (name, age, location, skills)." },
    { title: "Interview", desc: "Short interview taaki tumhari seriousness samajh aaye." },
    { title: "Assign", desc: "Agar tum ready ho, to tumhe stream assign kar di jati hai." }
  ];

  return (
    <section id="admission" className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-blue-600 rounded-[64px] p-10 lg:p-20 relative overflow-hidden text-white">
          <div className="absolute top-0 right-0 w-1/2 h-full bg-white/10 skew-x-12 translate-x-1/2"></div>
          <div className="grid lg:grid-cols-2 gap-16 items-center relative z-10">
            <div className="space-y-8">
              <h2 className="text-5xl font-extrabold">Limited Seats, Serious Students Only.</h2>
              <p className="text-xl text-blue-100 leading-relaxed">
                Aliens School ek long-term commitment hai – agar tum genuinely life change karna chahte ho, to ye system tumhare liye bana hai.
              </p>
              <div className="space-y-6">
                {steps.map((step, i) => (
                  <div key={i} className="flex space-x-4">
                    <div className="w-12 h-12 rounded-2xl bg-white/20 flex items-center justify-center font-extrabold text-xl shrink-0">
                      {i + 1}
                    </div>
                    <div>
                      <h4 className="text-xl font-bold mb-1">{step.title}</h4>
                      <p className="text-blue-100">{step.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="bg-white rounded-[40px] p-8 lg:p-12 text-slate-900 shadow-2xl">
              <h3 className="text-2xl font-extrabold mb-8 text-center">Admission Inquiry</h3>
              <form className="space-y-6">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-500 uppercase tracking-wider">Full Name</label>
                  <input type="text" className="w-full px-5 py-4 rounded-2xl bg-slate-50 border border-slate-100 focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="Your Name" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-500 uppercase tracking-wider">Email Address</label>
                  <input type="email" className="w-full px-5 py-4 rounded-2xl bg-slate-50 border border-slate-100 focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="hello@world.com" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-500 uppercase tracking-wider">Interested Stream</label>
                  <select className="w-full px-5 py-4 rounded-2xl bg-slate-50 border border-slate-100 focus:outline-none focus:ring-2 focus:ring-blue-500">
                    <option>Development Group</option>
                    <option>Presentation Group</option>
                    <option>Management Group</option>
                  </select>
                </div>
                <button type="button" className="w-full py-5 bg-blue-600 text-white rounded-2xl font-extrabold text-lg shadow-xl shadow-blue-200 hover:bg-blue-700 transition-all">
                  Apply for Admission
                </button>
                <p className="text-center text-slate-400 text-xs mt-4">By applying, you agree to our strict discipline policy.</p>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const FAQ = () => {
  const faqs = [
    {
      q: "Kya Aliens School 100% free hai?",
      a: "Haan, tuition fee 100% free hai. Lekin discipline, time aur energy ka cost tumhe dena padega. Serious students ke liye ye best hai."
    },
    {
      q: "Online classes milti hain ya sirf offline?",
      a: "Dono options possible hain – offline campus pe bhi, aur online live classes bhi. Exact details batch ke according announce ki jati hain."
    },
    {
      q: "Minimum age / qualification kya hai?",
      a: "Basic reading & writing skill, aur genuinely seekhne ki strong desire ho. Formal degree se zyada mindset important hai."
    },
    {
      q: "Kya yahan se job milne me help milegi?",
      a: "Aliens School ka focus hai skills + real projects. Aliens ecosystem me bhi opportunities mil sakti hain, plus tumhara portfolio strong banta hai."
    }
  ];

  const [active, setActive] = useState<number | null>(0);

  return (
    <section id="faq" className="py-24 bg-slate-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-extrabold text-slate-900">Frequently Asked Questions</h2>
        </div>
        <div className="space-y-4">
          {faqs.map((faq, i) => (
            <div key={i} className="bg-white rounded-[24px] overflow-hidden border border-slate-100 shadow-sm">
              <button 
                onClick={() => setActive(active === i ? null : i)}
                className="w-full px-8 py-6 flex items-center justify-between text-left font-bold text-lg text-slate-900"
              >
                <span>{faq.q}</span>
                <ChevronDown className={`transition-transform duration-300 ${active === i ? 'rotate-180' : ''}`} />
              </button>
              <div className={`px-8 transition-all duration-300 overflow-hidden ${active === i ? 'pb-8 opacity-100 max-h-40' : 'max-h-0 opacity-0'}`}>
                <p className="text-slate-600 text-lg leading-relaxed">{faq.a}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="bg-white pt-24 pb-12 border-t border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-4 gap-12 mb-16">
          <div className="lg:col-span-1 space-y-6">
            <Branding />
            <p className="text-slate-500">Free futuristic IT education built with love, discipline & systems. Part of the Aliens Ecosystem.</p>
          </div>
          <div className="space-y-6">
            <h4 className="font-extrabold text-slate-900 uppercase tracking-widest text-sm">Quick Links</h4>
            <ul className="space-y-3">
              <li><a href="#home" className="text-slate-500 hover:text-blue-600 transition-colors">Home</a></li>
              <li><a href="#streams" className="text-slate-500 hover:text-blue-600 transition-colors">Streams</a></li>
              <li><a href="#stories" className="text-slate-500 hover:text-blue-600 transition-colors">Success Stories</a></li>
              <li><a href="#admission" className="text-slate-500 hover:text-blue-600 transition-colors">Apply Now</a></li>
            </ul>
          </div>
          <div className="space-y-6">
            <h4 className="font-extrabold text-slate-900 uppercase tracking-widest text-sm">Legal</h4>
            <ul className="space-y-3">
              <li><a href="#" className="text-slate-500 hover:text-blue-600 transition-colors">About Us</a></li>
              <li><a href="#" className="text-slate-500 hover:text-blue-600 transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="text-slate-500 hover:text-blue-600 transition-colors">Rules & Regulations</a></li>
              <li><a href="#" className="text-slate-500 hover:text-blue-600 transition-colors">Blog</a></li>
            </ul>
          </div>
          <div className="space-y-6">
            <h4 className="font-extrabold text-slate-900 uppercase tracking-widest text-sm">Contact Us</h4>
            <ul className="space-y-4">
              <li className="flex items-center space-x-3 text-slate-500">
                <MapPin size={18} className="text-blue-600" />
                <span>Rajasthan, India</span>
              </li>
              <li className="flex items-center space-x-3 text-slate-500">
                <Mail size={18} className="text-blue-600" />
                <span>hello@aliens.school</span>
              </li>
              <li className="flex items-center space-x-3 text-slate-500">
                <Phone size={18} className="text-blue-600" />
                <span>+91-99999-99999</span>
              </li>
            </ul>
          </div>
        </div>
        <div className="pt-8 border-t border-slate-100 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-slate-400 text-sm">© 2026 Aliens School. All rights reserved.</p>
          <button 
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="text-slate-900 font-bold flex items-center space-x-2"
          >
            <span>Back to top</span>
            <ChevronDown size={18} className="rotate-180" />
          </button>
        </div>
      </div>
    </footer>
  );
};

// --- Main App ---

export default function App() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <Hero />
      <Stats />
      <WhatIsAliens />
      <Streams />
      <WeeklySchedule />
      <FinancialModel />
      <SuccessStories />
      <Resources />
      <Admission />
      <FAQ />
      <Footer />
    </div>
  );
}
