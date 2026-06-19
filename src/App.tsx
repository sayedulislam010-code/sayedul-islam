import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  ChevronDown, 
  ArrowRight, 
  Check, 
  Menu, 
  X, 
  Sparkles, 
  CornerDownRight, 
  CheckCircle2, 
  Clock, 
  Globe,
  ArrowUpRight,
  ArrowLeft,
  Star,
  Code2,
  Brain,
  Cloud,
  Layers,
  Smartphone,
  Shield,
  Award
} from "lucide-react";

// List of services we can offer
const SERVICES = [
  "Design & Branding",
  "Design Engineering",
  "Web & Mobile Development",
  "Content Strategy",
  "Creative Marketing",
  "Product Strategy"
];

export default function App() {
  // Navigation states
  const [activeMenu, setActiveMenu] = useState<string>("Home");
  const [currentPage, setCurrentPage] = useState<"home" | "get-started">("home");
  const [showToast, setShowToast] = useState<boolean>(false);
  const [productDropdownOpen, setProductDropdownOpen] = useState<boolean>(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState<boolean>(false);

  // Timezone states
  const [timeMode, setTimeMode] = useState<"warsaw" | "local">("warsaw");
  const [timeString, setTimeString] = useState<string>("");
  const [dateString, setDateString] = useState<string>("");

  // Interactive Question Section states
  const [selectedServices, setSelectedServices] = useState<string[]>([]);
  const [email, setEmail] = useState<string>("");
  const [inputValue, setInputValue] = useState<string>("");
  const [isSubmitted, setIsSubmitted] = useState<boolean>(false);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);

  // Interactive Video scrubbing logic
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const prevXRef = useRef<number | null>(null);
  const targetTimeRef = useRef<number>(0);
  const isSeekingRef = useRef<boolean>(false);

  // Initialize targetTime when video metadata is loaded
  const handleLoadedMetadata = () => {
    if (videoRef.current) {
      targetTimeRef.current = videoRef.current.currentTime;
    }
  };

  // Queue next seek when seek completes to prevent seek-flooding
  const handleSeeked = () => {
    const video = videoRef.current;
    if (!video) return;

    if (Math.abs(video.currentTime - targetTimeRef.current) > 0.05) {
      video.currentTime = targetTimeRef.current;
    } else {
      isSeekingRef.current = false;
    }
  };

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const video = videoRef.current;
      if (!video || isNaN(video.duration) || video.duration === 0) {
        prevXRef.current = e.clientX;
        return;
      }

      if (prevXRef.current === null) {
        prevXRef.current = e.clientX;
        return;
      }

      const delta = e.clientX - prevXRef.current;
      prevXRef.current = e.clientX;

      const duration = video.duration;
      const sensitivity = 0.8;
      const timeOffset = (delta / (window.innerWidth || 1)) * duration * sensitivity;

      // Update target time and clamp it securely
      targetTimeRef.current = Math.max(0, Math.min(duration, targetTimeRef.current + timeOffset));

      // Trigger seek under non-blocking mode to prevent seek-flooding
      if (!isSeekingRef.current) {
        isSeekingRef.current = true;
        video.currentTime = targetTimeRef.current;
      }
    };

    // Reset previous X position when mouse leaves the viewport.
    const handleMouseLeave = () => {
      prevXRef.current = null;
    };

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, []);

  // Clock tick
  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      
      const timeOptions: Intl.DateTimeFormatOptions = {
        hour: "numeric",
        minute: "2-digit",
        second: "2-digit",
        hour12: true,
        timeZone: timeMode === "warsaw" ? "Europe/Warsaw" : undefined
      };

      const dateOptions: Intl.DateTimeFormatOptions = {
        day: "numeric",
        month: "long",
        year: "numeric",
        timeZone: timeMode === "warsaw" ? "Europe/Warsaw" : undefined
      };

      setTimeString(now.toLocaleTimeString("en-US", timeOptions));
      
      const dateFormatted = now.toLocaleDateString("en-US", dateOptions);
      setDateString(dateFormatted);
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, [timeMode]);

  // Click handler for services toggling
  const toggleService = (service: string) => {
    if (selectedServices.includes(service)) {
      setSelectedServices(selectedServices.filter(s => s !== service));
    } else {
      setSelectedServices([...selectedServices, service]);
    }
  };

  // Submit contact form
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !email.includes("@")) {
      alert("Please enter a valid email address.");
      return;
    }
    setIsSubmitting(true);
    // Simulate API request
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      setInputValue("");
    }, 1200);
  };

  return (
    <div className="relative min-h-screen bg-transparent text-neutral-900 overflow-x-hidden selection:bg-neutral-900 selection:text-white antialiased font-sans">
      
      {/* Hero Background Video */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
        <video 
          ref={videoRef}
          muted 
          playsInline 
          preload="auto"
          onLoadedMetadata={handleLoadedMetadata}
          onSeeked={handleSeeked}
          className="w-full h-full object-cover opacity-100"
          id="hero-bg-video"
        >
          <source src="https://res.cloudinary.com/dj6qqlh96/video/upload/v1781769727/0618_simomj.mp4" type="video/mp4" />
        </video>
      </div>

      {/* NAVBAR */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-white/[0.02] sm:bg-transparent backdrop-blur-md md:backdrop-blur-sm border-b border-white/[0.06] transition-colors duration-300">
        <div className="max-w-none w-full ml-0 mr-auto px-6 sm:px-8 md:px-12 lg:px-16 xl:px-24 h-12 flex items-center justify-between">
          
          {/* Logo */}
          <a 
            href="#" 
            onClick={(e) => {
              e.preventDefault();
              setCurrentPage("home");
              setActiveMenu("Home");
            }}
            className="flex items-center gap-2.5 group cursor-pointer"
            id="navbar-logo"
          >
            <div className="w-8 h-8 flex items-center justify-center bg-black/90 backdrop-blur text-white rounded-lg transition-transform duration-300 group-hover:rotate-45">
              <span className="font-extrabold text-[15px] tracking-widest text-[#FFF]">Z</span>
            </div>
            <span className="text-xl font-bold text-neutral-950 tracking-tight group-hover:opacity-85 transition-opacity">
              Zenrixa
            </span>
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-8 text-sm font-medium">
            {[
              { name: "Home" },
              { name: "Product", hasDropdown: true },
              { name: "About" },
              { name: "Brands" },
              { name: "Careers" },
              { name: "Partners" }
            ].map((link) => (
              <div 
                key={link.name} 
                className="relative"
                onMouseEnter={() => link.hasDropdown && setProductDropdownOpen(true)}
                onMouseLeave={() => link.hasDropdown && setProductDropdownOpen(false)}
              >
                <button
                  onClick={() => {
                    if (link.hasDropdown) {
                      setProductDropdownOpen(!productDropdownOpen);
                    } else {
                      setActiveMenu(link.name);
                      if (link.name === "Home") {
                        setCurrentPage("home");
                      } else {
                        setCurrentPage("get-started");
                      }
                    }
                  }}
                  className={`flex items-center gap-1 cursor-pointer py-2 transition-colors duration-200 ${
                    activeMenu === link.name ? "text-neutral-950 font-bold" : "text-neutral-600 hover:text-neutral-950"
                  }`}
                  id={`nav-link-${link.name.toLowerCase()}`}
                >
                  {link.name}
                  {link.hasDropdown && (
                    <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${productDropdownOpen ? "rotate-180" : ""}`} />
                  )}
                </button>

                {/* Home Active Dot Indicator inline with Zenrixa design */}
                {activeMenu === link.name && !link.hasDropdown && (
                  <motion.span 
                    layoutId="activeDot"
                    className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1.5 h-1.5 bg-neutral-950 rounded-full"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}

                {/* Product Dropdown menu */}
                {link.hasDropdown && (
                  <AnimatePresence>
                    {productDropdownOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 8 }}
                        transition={{ duration: 0.15 }}
                        className="absolute left-0 mt-1 w-56 bg-white/60 backdrop-blur-xl border border-white/30 rounded-xl shadow-xl p-2.5 z-50 text-left"
                        id="product-dropdown"
                      >
                        <div className="text-[11px] font-bold text-neutral-500 uppercase tracking-wider px-3 py-1.5 border-b border-white/30 mb-1">
                          Our Solutions
                        </div>
                        {[
                          { title: "Design Systems", desc: "Corporate scaling widgets" },
                          { title: "Venture Builder", desc: "For zero-to-one startups" },
                          { title: "Growth Funnel", desc: "Tailored customer acquisition" }
                        ].map((subItem) => (
                          <a
                            key={subItem.title}
                            href="#"
                            className="block p-2.5 rounded-lg hover:bg-white/40 transition-all"
                            onClick={(e) => {
                              e.preventDefault();
                              setActiveMenu("Product");
                              setProductDropdownOpen(false);
                              setCurrentPage("get-started");
                            }}
                          >
                            <span className="block text-xs font-bold text-neutral-900 group-hover:text-black transition-colors flex items-center justify-between">
                              {subItem.title}
                              <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-all text-neutral-600" />
                            </span>
                            <span className="block text-[10px] text-neutral-500 mt-0.5">
                              {subItem.desc}
                            </span>
                          </a>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                )}
              </div>
            ))}
          </nav>

          {/* Timezone widget + MENU button */}
          <div className="flex items-center gap-6">
            
            {/* Elegant Timezone container */}
            <div 
              onClick={() => setTimeMode(timeMode === "warsaw" ? "local" : "warsaw")}
              className="hidden lg:flex flex-col items-end text-right cursor-pointer group bg-white/40 backdrop-blur-md hover:bg-white/60 border border-white/25 px-3.5 py-1 rounded-xl transition-all select-none"
              title="Click to toggle between Warsaw & local time"
              id="timezone-container"
            >
              <div className="flex items-center gap-1.5 text-[9px] font-bold text-neutral-500 uppercase tracking-widest">
                <Globe className="w-3 h-3 group-hover:rotate-12 transition-transform text-neutral-600" />
                <span>Timezone / {timeMode === "warsaw" ? "Warsaw, PL" : "Local Time"}</span>
              </div>
              <div className="text-[11px] font-mono font-medium text-neutral-850 mt-0.5 flex items-center gap-1">
                <span>{timeString || "00:00:00 AM"}</span>
                <span className="text-[10px] text-neutral-400">•</span>
                <span>{dateString || "23 June, 2024"}</span>
              </div>
            </div>

            {/* Get Started Navbar CTA */}
            <button
              onClick={() => {
                if (currentPage === "get-started") {
                  setCurrentPage("home");
                  setActiveMenu("Home");
                } else {
                  setCurrentPage("get-started");
                  setActiveMenu("Product");
                }
              }}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 bg-neutral-900 border border-neutral-900 text-white rounded-full text-xs font-bold uppercase tracking-wider transition-all scale-100 hover:scale-[1.03] active:scale-[0.97] hover:bg-neutral-800 cursor-pointer shadow-md select-none"
              id="nav-get-started-btn"
            >
              <span>{currentPage === "get-started" ? "Home" : "Get Started"}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>

            {/* Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(true)}
              className="flex items-center gap-2 px-3 py-1.5 bg-white/40 backdrop-blur-md border border-white/25 hover:border-neutral-900 hover:bg-white/60 rounded-full text-xs font-semibold uppercase tracking-wider transition-colors cursor-pointer"
              id="menu-trigger-btn"
            >
              <Menu className="w-3.5 h-3.5" />
              <span>Menu</span>
            </button>
          </div>

        </div>
      </header>

      {/* FULL-SCREEN SLIDEOVER MENU (MOBILE & DESKTOP DRAWER) */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.4 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMobileMenuOpen(false)}
              className="fixed inset-0 bg-black z-50 cursor-pointer"
            />

            {/* Panel */}
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="fixed top-0 right-0 bottom-0 w-full max-w-md bg-white/75 backdrop-blur-2xl border-l border-white/25 z-50 shadow-2xl p-8 flex flex-col justify-between"
              id="navigation-drawer"
            >
              <div>
                <div className="flex items-center justify-between pb-8 border-b border-white/30">
                  <div className="flex items-center gap-2">
                    <div className="w-7 h-7 flex items-center justify-center bg-black/95 text-white rounded">
                      <span className="font-extrabold text-xs">Z</span>
                    </div>
                    <span className="font-bold text-neutral-950">Zenrixa</span>
                  </div>
                  <button 
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="p-1.5 hover:bg-neutral-100/40 rounded-full transition-colors cursor-pointer"
                  >
                    <X className="w-5 h-5 text-neutral-500 hover:text-neutral-900" />
                  </button>
                </div>

                <div className="py-8 flex flex-col gap-5">
                  <div className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest pl-1">
                    Navigation
                  </div>
                  {[
                    "Home", "Product", "About", "Brands", "Careers", "Partners"
                  ].map((item) => (
                    <a
                      key={item}
                      href="#"
                      onClick={(e) => {
                        e.preventDefault();
                        setActiveMenu(item);
                        setIsMobileMenuOpen(false);
                        if (item === "Home") {
                          setCurrentPage("home");
                        } else {
                          setCurrentPage("get-started");
                        }
                      }}
                      className="text-2xl font-bold text-neutral-800 hover:text-black transition-colors py-1 flex items-center justify-between group"
                    >
                      <span>{item}</span>
                      <ArrowRight className="w-5 h-5 opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0 transition-all text-neutral-950" />
                    </a>
                  ))}
                </div>
              </div>

              {/* Timezone and Metadata inside menu footer */}
              <div className="pt-8 border-t border-white/30 flex flex-col gap-4">
                <div className="flex items-center gap-2.5">
                  <div className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse"></div>
                  <span className="text-xs text-neutral-500 font-medium">Currently taking on new clients</span>
                </div>
                <div className="rounded-xl bg-white/45 backdrop-blur-md p-4 border border-white/30">
                  <div className="text-[10px] font-bold text-neutral-400 uppercase tracking-wider mb-1">
                    Warsaw Timezone Offset (UTC+02)
                  </div>
                  <div className="text-sm font-mono font-medium text-neutral-950">
                    {timeString || "6:30 PM"}
                  </div>
                </div>
                <div className="text-[10px] text-neutral-400 font-medium">
                  © {new Date().getFullYear()} Zenrixa. All rights reserved.
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* MAIN VIEW CONTROLLER SYSTEM */}
      <AnimatePresence mode="wait">
        {currentPage === "home" ? (
          <motion.main 
            key="home-page-view"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.45 }}
            className="relative z-10 max-w-[1400px] w-full ml-0 mr-auto pl-6 sm:pl-8 md:pl-12 lg:pl-16 xl:pl-24 pr-6 pt-28 pb-24 md:min-h-screen flex flex-col justify-center"
          >
            {/* Main Columns Grid. Left column is loaded. Right side is left pure & empty */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
              
              {/* LEFT SIDE CONTENT - Spans 7 columns on desktop to allow generous breathing room */}
              <div className="lg:col-span-7 flex flex-col" id="hero-left-content">
                
                {/* Eyebrow Label matching Zenrixa style */}
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5 }}
                  className="flex items-center gap-2.5 mb-6 text-neutral-500 font-semibold text-xs uppercase tracking-[0.2em]"
                  id="hero-eyebrow"
                >
                  <div className="w-1 h-3.5 bg-neutral-900 rounded-full" />
                  <span>We'd love to hear from you</span>
                </motion.div>

                {/* Giant Title Headline matching image description format */}
                <div className="relative mb-6">
                  <motion.h1 
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.05 }}
                    className="text-5xl md:text-6xl lg:text-7xl font-extrabold text-neutral-950 tracking-tight leading-[1.05] letter-spacing-tight"
                    id="hero-main-headline"
                  >
                    We start from zero, delivering only what matters.
                  </motion.h1>
                </div>

                {/* Precise Supporting Description */}
                <motion.p
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.1 }}
                  className="text-base md:text-lg text-neutral-500 font-normal leading-relaxed max-w-xl mb-8"
                  id="hero-description"
                >
                  Zero fluff, zero unnecessary bulk. We partner with ambitious leaders of forward-thinking brands to design, build, and scale digital products that capture attention and drive absolute value.
                </motion.p>

                {/* GET STARTED PROMINENT RED/DARK HERO CTA BUTTON */}
                <motion.div
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.15 }}
                  className="flex items-center mb-10"
                >
                  <button
                    onClick={() => {
                      setCurrentPage("get-started");
                      setActiveMenu("Product");
                    }}
                    className="px-8 py-4 bg-neutral-950 hover:bg-neutral-900 text-white rounded-full font-bold text-xs uppercase tracking-wider inline-flex items-center justify-between gap-6 hover:scale-[1.03] active:scale-[0.98] transition-all duration-300 cursor-pointer shadow-lg hover:shadow-neutral-400/25 group"
                    id="hero-get-started-cta"
                  >
                    <span>Get Started Now</span>
                    <div className="w-6 h-6 bg-white rounded-full flex items-center justify-center text-black group-hover:translate-x-1.5 transition-transform shrink-0">
                      <ArrowRight className="w-3.5 h-3.5 stroke-[2.5]" />
                    </div>
                  </button>
                </motion.div>

                {/* INTERACTIVE QUESTION SECTION */}
                <motion.section
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                  className="p-6 md:p-8 rounded-3xl bg-white/40 backdrop-blur-2xl border border-white/40 shadow-xl shadow-neutral-100/10 flex flex-col gap-6"
                  id="interactive-question-section"
                >
                  {/* Question Headline matching style */}
                  <div className="flex items-center justify-between pb-2 border-b border-neutral-200/20">
                    <h3 className="text-xs md:text-sm font-bold text-neutral-800 uppercase tracking-widest flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full bg-neutral-900 animate-pulse" />
                      <span>What sort of service do you need?</span>
                    </h3>
                    {selectedServices.length > 0 && (
                      <motion.span 
                        initial={{ scale: 0.8, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        className="text-[10px] font-bold bg-neutral-900 text-white px-3 py-1 rounded-full uppercase tracking-wider"
                      >
                        {selectedServices.length} selected
                      </motion.span>
                    )}
                  </div>

                  {/* Service Chip Selectors */}
                  <div className="flex flex-wrap gap-2.5">
                    {SERVICES.map((service) => {
                      const isSelected = selectedServices.includes(service);
                      return (
                        <button
                          key={service}
                          onClick={() => toggleService(service)}
                          className={`px-5 py-3.5 rounded-full text-xs font-bold uppercase tracking-wider transition-all duration-300 cursor-pointer flex items-center gap-2 ${
                            isSelected 
                              ? "bg-neutral-950/90 backdrop-blur-md text-white border border-white/20 shadow-lg scale-[1.03]" 
                              : "bg-white/30 backdrop-blur-md text-neutral-800 border border-white/40 hover:border-neutral-900 hover:bg-white/60 hover:scale-[1.02]"
                          }`}
                          id={`service-chip-${service.replace(/[^a-zA-Z]/g, "-").toLowerCase()}`}
                        >
                          <span>{service}</span>
                          {isSelected ? (
                            <Check className="w-3.5 h-3.5 text-neutral-100 stroke-[3]" />
                          ) : (
                            <span className="w-1.5 h-1.5 bg-neutral-400 rounded-full group-hover:bg-neutral-600" />
                          )}
                        </button>
                      );
                    })}
                  </div>

                  {/* Dynamic Follow-up Section / Interactive Form based on selection */}
                  <div className="relative min-h-[120px] mt-2">
                    <AnimatePresence mode="wait">
                      {selectedServices.length === 0 ? (
                        <motion.div
                          key="no-selection"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                          className="p-6 rounded-2xl bg-white/30 backdrop-blur-md border border-dashed border-white/50 text-center flex flex-col items-center justify-center py-8"
                        >
                          <Sparkles className="w-5 h-5 text-neutral-600 mb-2" />
                          <p className="text-xs text-neutral-700 font-bold tracking-wide">
                            Select one or more services above to initiate inquiry.
                          </p>
                        </motion.div>
                      ) : isSubmitted ? (
                        <motion.div
                          key="success-state"
                          initial={{ opacity: 0, scale: 0.95 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0 }}
                          className="p-6 rounded-2xl bg-neutral-950/85 backdrop-blur-xl text-white border border-white/15 flex flex-col md:flex-row items-center gap-4 justify-between"
                          id="submit-success-notification"
                        >
                          <div className="flex items-center gap-3">
                            <CheckCircle2 className="w-8 h-8 text-neutral-100 shrink-0" />
                            <div>
                              <h4 className="text-sm font-bold tracking-tight">Inquiry Received</h4>
                              <p className="text-[11px] text-neutral-300 mt-0.5">
                                We've queued your request for {selectedServices.join(", ")}. Expect a response within 2 hours.
                              </p>
                            </div>
                          </div>
                          <button
                            onClick={() => {
                              setIsSubmitted(false);
                              setSelectedServices([]);
                            }}
                            className="text-[10px] uppercase tracking-wider font-extrabold px-3 py-1.5 bg-white text-black rounded-lg hover:opacity-90 shrink-0 cursor-pointer transition-opacity"
                          >
                            Start New
                          </button>
                        </motion.div>
                      ) : (
                        <motion.div
                          key="active-form"
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -10 }}
                          className="p-6 rounded-2xl bg-white/40 backdrop-blur-lg border border-white/25 flex flex-col gap-4"
                        >
                          <div className="flex flex-col md:flex-row md:items-center justify-between gap-2">
                            <label className="text-xs font-bold text-neutral-500 uppercase tracking-wider block">
                              Enter your email to connect about: <span className="text-neutral-950 normal-case font-bold">{selectedServices.join(", ")}</span>
                            </label>
                          </div>

                          <form onSubmit={handleSubmit} className="flex flex-col md:flex-row gap-3">
                            <input
                              type="email"
                              required
                              value={email}
                              onChange={(e) => {
                                setEmail(e.target.value);
                                setInputValue(e.target.value);
                              }}
                              placeholder="your-name@company.com"
                              className="flex-1 bg-white/50 backdrop-blur-sm border border-white/35 focus:border-neutral-950 focus:bg-white/80 focus:ring-0 rounded-full px-5 py-3 text-xs outline-none transition-all text-neutral-900 placeholder:text-neutral-400 font-medium"
                            />
                            
                            {/* Premium "Connect With Us" CTA Button */}
                            <button
                              type="submit"
                              disabled={isSubmitting}
                              className="px-6 py-3 bg-neutral-950/85 backdrop-blur-md border border-white/15 hover:bg-neutral-950 text-white rounded-full font-bold text-xs uppercase tracking-wider inline-flex items-center justify-between gap-4 hover:scale-[1.02] active:scale-[0.98] disabled:opacity-50 transition-all duration-200 cursor-pointer shadow-sm min-w-[200px]"
                              id="submit-connector-btn"
                            >
                              <span>{isSubmitting ? "Connecting..." : "Connect With Us"}</span>
                              <div className="w-6 h-6 bg-white rounded-full flex items-center justify-center text-black shrink-0">
                                <ArrowRight className="w-3.5 h-3.5 stroke-[2.5]" />
                              </div>
                            </button>
                          </form>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </motion.section>

              </div>

              {/* RIGHT SIDE - LEFT EMPTY FOR BREATHING ROOM */}
              <div className="hidden lg:block lg:col-span-5" id="hero-right-spacer" />

            </div>
          </motion.main>
        ) : (
          <motion.main
            key="get-started-services-view"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.45 }}
            className="relative z-10 max-w-[1400px] w-full ml-0 mr-auto pl-6 sm:pl-8 md:pl-12 lg:pl-16 xl:pl-24 pr-6 pt-32 pb-24 min-h-screen flex flex-col justify-start"
          >
            {/* Elegant Header Breadcrumb */}
            <div className="flex items-center gap-2.5 mb-8">
              <button
                onClick={() => {
                  setCurrentPage("home");
                  setActiveMenu("Home");
                }}
                className="flex items-center gap-2 text-xs font-bold text-neutral-500 hover:text-neutral-950 uppercase tracking-widest bg-white/40 backdrop-blur-md px-4 py-2 rounded-full border border-white/20 transition-all hover:scale-[1.02] cursor-pointer"
                id="back-to-home-btn"
              >
                <ArrowLeft className="w-3.5 h-3.5 text-neutral-600" />
                <span>Return Home</span>
              </button>
            </div>

            {/* TRUST BAR / RATINGS CAPSULE - Exact match to your provided blueprint */}
            <div className="w-full max-w-5xl mb-12" id="trust-bar-section">
              <div className="inline-flex flex-wrap items-center gap-y-4 gap-x-8 bg-neutral-950/90 backdrop-blur-xl border border-white/10 rounded-2xl p-5 md:p-6 shadow-xl text-white">
                
                {/* 1,200+ Reviews Card */}
                <div className="flex flex-col pr-8 border-r border-white/15">
                  <div className="flex items-center gap-0.5 mb-1.5">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star key={star} className="w-3.5 h-3.5 fill-rose-500 text-rose-500 stroke-[1.5]" />
                    ))}
                  </div>
                  <div className="text-xl md:text-2xl font-black tracking-tight leading-none">1,200+</div>
                  <div className="text-[9px] uppercase tracking-widest text-neutral-400 font-extrabold mt-1">Reviews</div>
                </div>

                {/* Badges / Platforms in Trust bar */}
                <div className="flex flex-wrap items-center gap-x-8 gap-y-3 font-sans">
                  
                  {/* Trustpilot Badge */}
                  <div className="flex items-center gap-1.5 opacity-80 hover:opacity-100 transition-opacity cursor-pointer">
                    <span className="text-rose-500 font-extrabold text-sm">★</span>
                    <span className="text-xs md:text-sm font-bold tracking-tight">Trustpilot</span>
                  </div>

                  {/* Capterra Badge */}
                  <div className="flex items-center gap-1.5 opacity-80 hover:opacity-100 transition-opacity cursor-pointer">
                    <span className="text-rose-500 font-black text-xs">▲</span>
                    <span className="text-xs md:text-sm font-bold tracking-tight">Capterra</span>
                  </div>

                  {/* G2 Badge */}
                  <div className="flex items-center gap-2 opacity-80 hover:opacity-100 transition-all cursor-pointer">
                    <div className="w-4 h-4 rounded-full bg-rose-600 flex items-center justify-center text-[9px] font-black italic select-none">G</div>
                    <span className="text-xs md:text-sm font-bold tracking-tight">G2 Crowd</span>
                  </div>

                  {/* Clutch Badge */}
                  <div className="flex items-center gap-1.5 opacity-80 hover:opacity-100 transition-opacity cursor-pointer">
                    <span className="px-1.5 py-0.5 bg-rose-600 text-[9px] font-bold rounded text-white leading-none">C</span>
                    <span className="text-xs md:text-sm font-black tracking-tight">Clutch</span>
                  </div>

                </div>

              </div>
            </div>

            {/* SECTION: INNOVATING TOMORROW. BUILDING TODAY. */}
            <div className="mb-20 max-w-5xl" id="innovating-tomorrow-section">
              <div className="flex items-center gap-2.5 mb-4 text-neutral-500 font-semibold text-xs uppercase tracking-[0.2em]">
                <div className="w-1 h-3.5 bg-rose-600 rounded-full" />
                <span>Our Engineering Ecosystem</span>
              </div>
              
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-neutral-950 tracking-tight leading-[1.1] mb-6">
                Innovating Tomorrow. <span className="text-rose-600">Building Today.</span>
              </h2>
              
              <p className="text-base md:text-lg text-neutral-500 font-normal leading-relaxed max-w-2xl mb-12">
                Empowering businesses with next-gen technology solutions from custom software to AI-driven platforms, we engineer your digital success.
              </p>

              {/* 6 Services Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
                {[
                  {
                    title: "Custom Software Development",
                    desc: "Scalable, secure, and high-performance apps tailored to your needs.",
                    icon: Code2
                  },
                  {
                    title: "AI & Machine Learning",
                    desc: "Automate decision, forecast trends, and power your product with AIA.",
                    icon: Brain
                  },
                  {
                    title: "Cloud Solutions",
                    desc: "Future-proof your infrastructure with AWS, Azure, or GCP deployments.",
                    icon: Cloud
                  },
                  {
                    title: "UI/UX Design",
                    desc: "Seamless, human-centered digital experiences that drive engagement.",
                    icon: Layers
                  },
                  {
                    title: "Web & Mobile App Development",
                    desc: "From MVPs to enterprise apps – we code what you imagine.",
                    icon: Smartphone
                  },
                  {
                    title: "Cybersecurity",
                    desc: "Protect what matters with advanced security frameworks and audits.",
                    icon: Shield
                  }
                ].map((service, index) => {
                  const IconComp = service.icon;
                  return (
                    <motion.div
                      key={service.title}
                      initial={{ opacity: 0, y: 15 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.4, delay: index * 0.05 }}
                      className="bg-white/45 backdrop-blur-xl border border-white/45 p-7 rounded-3xl flex flex-col justify-between hover:bg-white/60 hover:border-neutral-900/10 hover:scale-[1.03] active:scale-[0.99] transition-all duration-300 shadow-md cursor-pointer h-full relative group"
                      id={`service-card-${index}`}
                    >
                      {/* Top Row with red square icon & red circular arrow badge */}
                      <div className="flex items-center justify-between w-full mb-8">
                        <div className="w-12 h-12 rounded-2xl bg-rose-50/50 border border-rose-100/30 flex items-center justify-center text-rose-600 group-hover:scale-105 transition-transform shrink-0">
                          <IconComp className="w-5 h-5" />
                        </div>
                        <div className="w-8 h-8 rounded-full border border-rose-100 flex items-center justify-center text-rose-500 group-hover:bg-rose-500 group-hover:text-white transition-all shadow-[0_2px_10px_rgba(244,63,94,0.06)]">
                          <ArrowUpRight className="w-4 h-4" />
                        </div>
                      </div>

                      {/* Content block */}
                      <div>
                        <h4 className="text-base md:text-lg font-bold text-neutral-950 mb-2 tracking-tight">
                          {service.title}
                        </h4>
                        <p className="text-xs md:text-[13px] text-neutral-500 font-medium leading-relaxed">
                          {service.desc}
                        </p>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </div>

            {/* SECTION: BUILT ON TRUST. DRIVEN BY RESULTS. */}
            <div className="mb-20 max-w-5xl" id="built-on-trust-section">
              <div className="flex items-center gap-2.5 mb-4 text-neutral-500 font-semibold text-xs uppercase tracking-[0.2em]">
                <div className="w-1 h-3.5 bg-rose-600 rounded-full" />
                <span>Our Principles</span>
              </div>
              
              <h2 className="text-4xl md:text-5xl font-extrabold text-neutral-950 tracking-tight leading-none mb-6">
                Built on Trust. <span className="text-rose-600">Driven by Results.</span>
              </h2>
              
              <p className="text-base md:text-lg text-neutral-500 font-normal leading-relaxed max-w-2xl mb-12">
                We don't just build software; we build relationships. Our clients trust us to deliver tech that works.
              </p>

              {/* 4 Numeric Cards Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {[
                  {
                    num: "01",
                    text: "10+ Years of Tech Expertise"
                  },
                  {
                    num: "02",
                    text: "Transparent Agile Process"
                  },
                  {
                    num: "03",
                    text: "Dedicated Full-Stack Teams"
                  },
                  {
                    num: "04",
                    text: "24/7 Support & Maintenance"
                  }
                ].map((foundation, index) => (
                  <motion.div
                    key={foundation.num}
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: index * 0.08 }}
                    className="bg-white/35 backdrop-blur-lg border border-white/35 p-6 rounded-2xl flex flex-col justify-between hover:bg-white/50 transition-all shadow-sm h-full group cursor-pointer"
                    id={`foundation-card-${foundation.num}`}
                  >
                    {/* Top Row with elegant custom pink-red number & circular arrow */}
                    <div className="flex items-center justify-between mb-8">
                      <span className="text-3xl font-extrabold tracking-tight text-rose-500 font-sans group-hover:scale-105 transition-transform">
                        {foundation.num}
                      </span>
                      <div className="w-6 h-6 rounded-full border border-rose-100 flex items-center justify-center text-rose-400 group-hover:bg-rose-100 group-hover:text-rose-600 transition-colors">
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </div>
                    </div>

                    <h5 className="text-[13px] md:text-sm font-bold text-neutral-900 leading-snug">
                      {foundation.text}
                    </h5>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* SECTION: REAL IMPACT. PROVEN RESULTS. */}
            <div className="mb-10 max-w-5xl" id="real-impact-section">
              <div className="flex items-center gap-2.5 mb-4 text-neutral-500 font-semibold text-xs uppercase tracking-[0.2em]">
                <div className="w-1 h-3.5 bg-rose-600 rounded-full" />
                <span>Client Case Studies</span>
              </div>
              
              <h2 className="text-4xl md:text-5xl font-extrabold text-neutral-950 tracking-tight leading-none mb-6">
                Real Impact. <span className="text-rose-600">Proven Results.</span>
              </h2>
              
              <p className="text-base md:text-lg text-neutral-500 font-normal leading-relaxed max-w-2xl mb-12">
                Explore how we've helped startups and enterprises alike scale and innovate.
              </p>

              {/* Grid of 3 Case Studies Cards */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
                {[
                  {
                    category: "FINTECH",
                    title: "Fintech Dashboard",
                    desc: "Streamlined user analytics & real-time transactions."
                  },
                  {
                    category: "E-COMMERCE",
                    title: "E-commerce Platform",
                    desc: "300% increase in conversions through custom workflows."
                  },
                  {
                    category: "AI",
                    title: "AI-Powered Tool",
                    desc: "Reduced support tickets by 40% using predictive models."
                  }
                ].map((caseStudy, index) => (
                  <motion.div
                    key={caseStudy.title}
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: index * 0.1 }}
                    className="bg-white/45 backdrop-blur-xl border border-white/45 p-6 rounded-2xl flex flex-col justify-between hover:bg-white/60 hover:scale-[1.02] transition-all duration-300 shadow-md cursor-pointer"
                    id={`case-study-card-${index}`}
                  >
                    <div>
                      {/* Red label category */}
                      <span className="text-[10px] font-black uppercase text-rose-600 tracking-wider block mb-2">
                        {caseStudy.category}
                      </span>
                      <h4 className="text-base font-bold text-neutral-950 mb-1">
                        {caseStudy.title}
                      </h4>
                    </div>
                    <p className="text-xs text-neutral-500 font-semibold leading-relaxed mt-4">
                      {caseStudy.desc}
                    </p>
                  </motion.div>
                ))}
              </div>

              {/* View All Projects solid red action button */}
              <div className="flex justify-center md:justify-start relative">
                <button
                  onClick={() => {
                    setShowToast(true);
                    setTimeout(() => setShowToast(false), 3800);
                  }}
                  className="bg-rose-600 hover:bg-rose-700 text-white font-extrabold py-3 px-8 rounded-full shadow-lg hover:shadow-rose-300/30 hover:scale-[1.03] active:scale-[0.98] transition-all duration-300 cursor-pointer inline-flex items-center gap-2 text-[10px] uppercase tracking-wider"
                  id="view-all-projects-btn"
                >
                  <span>View All Projects</span>
                  <ArrowRight className="w-3.5 h-3.5 stroke-[2.5]" />
                </button>
              </div>

              {/* Clean Inline Safe Success Toast */}
              <AnimatePresence>
                {showToast && (
                  <motion.div
                    initial={{ opacity: 0, y: 12, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 10, scale: 0.95 }}
                    className="fixed bottom-24 left-6 sm:left-8 md:left-12 lg:left-16 z-50 p-4 bg-neutral-950 text-white border border-white/10 rounded-xl shadow-xl flex items-center gap-3"
                    id="portfolio-toast"
                  >
                    <CheckCircle2 className="w-5 h-5 text-rose-500 shrink-0" />
                    <div>
                      <p className="text-xs font-bold">Comprehensive PDF Brochure Dispatched</p>
                      <p className="text-[10px] text-neutral-400 mt-0.5">We've compiled all 24 case studies. Check your inbox shortly.</p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

            </div>

          </motion.main>
        )}
      </AnimatePresence>

      {/* Decorative Subtle Footer */}
      <footer className="relative z-10 w-full max-w-none ml-0 mr-auto px-6 sm:px-8 md:px-12 lg:px-16 xl:px-24 py-8 bg-white/30 backdrop-blur-md border-t border-white/20 text-[11px] text-neutral-500 font-bold flex flex-col md:flex-row items-center justify-between gap-4 mt-auto rounded-t-2xl">
        <div className="flex items-center gap-1.5">
          <span>Zenrixa Creative Corp</span>
          <span>•</span>
          <span>Based In Warsaw</span>
        </div>
        <div className="flex items-center gap-6">
          <a href="#" className="hover:text-neutral-950 transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-neutral-950 transition-colors">Terms of Service</a>
          <a href="#" className="hover:text-neutral-950 transition-colors">Career Openings</a>
        </div>
      </footer>

    </div>
  );
}
