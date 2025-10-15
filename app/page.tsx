"use client"

import { useState, useEffect } from "react"
import { Play, Coins, Users, ChevronRight, Sparkles, Tv, Zap, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { ThemeToggle } from "@/components/theme-toggle"

export default function OnChainJourney() {
  const [scrollY, setScrollY] = useState(0)
  const [currentChapter, setCurrentChapter] = useState(0)

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY)
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentChapter((prev) => (prev + 1) % 3)
    }, 4000)
    return () => clearInterval(interval)
  }, [])

  const chapters = [
    { icon: Tv, title: "Now Streaming", desc: "Early brand-building process", color: "text-[#43B2A2]" },
    { icon: Users, title: "Next Up", desc: "Creator onboarding content series", color: "text-[#E6A83E]" },
    { icon: Sparkles, title: "Coming Soon", desc: "First collab NFT drop", color: "text-[#D65B47]" },
  ]

  const perks = [
    { icon: Tv, title: "Exclusive Access", desc: "Behind-the-scenes streams", color: "bg-[#D65B47]/10 text-[#D65B47]" },
    {
      icon: Users,
      title: "Private Community",
      desc: "Creative discussions & workshops",
      color: "bg-[#4A274A]/10 text-[#4A274A]",
    },
    { icon: Sparkles, title: "Early Access", desc: "Collab NFT drops", color: "bg-[#E6A83E]/10 text-[#E6A83E]" },
    { icon: Zap, title: "Priority Invites", desc: "Melobanc Labs programs", color: "bg-[#43B2A2]/10 text-[#43B2A2]" },
  ]

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img
              src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/photo_2025-10-15_07-09-59-NR9LRJrdQ3gYAbyRhUfVKBUA9PAnh5.jpg"
              alt="Geometric Bird Logo"
              className="w-12 h-12 object-contain"
            />
            <span className="text-xl font-semibold tracking-tight" style={{ fontFamily: "var(--font-fraunces)" }}>
              TYX CHVN
            </span>
          </div>
          <div className="hidden md:flex items-center gap-8">
            <a href="#about" className="text-muted-foreground hover:text-foreground transition-colors">
              About
            </a>
            <a href="#coin" className="text-muted-foreground hover:text-foreground transition-colors">
              Streamer Coin
            </a>
            <a href="#vision" className="text-muted-foreground hover:text-foreground transition-colors">
              Vision
            </a>
            <a href="#progress" className="text-muted-foreground hover:text-foreground transition-colors">
              Progress
            </a>
          </div>
          <div className="flex items-center gap-3">
            <ThemeToggle />
            <Button className="bg-primary text-primary-foreground hover:bg-primary/90">Join Community</Button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center px-6 pt-24 pb-20">
        {/* Decorative Infinity Symbol Background */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-5">
          <svg
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px]"
            viewBox="0 0 800 400"
          >
            <path
              d="M 100 200 Q 200 100, 300 200 T 500 200 Q 600 300, 700 200"
              stroke="currentColor"
              strokeWidth="3"
              fill="none"
              className="text-primary"
            />
          </svg>
        </div>

        <div className="max-w-6xl mx-auto text-center z-10">
          {/* Logo */}
          <div className="mb-12 flex justify-center animate-float">
            <img
              src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/photo_2025-10-15_07-09-59-NR9LRJrdQ3gYAbyRhUfVKBUA9PAnh5.jpg"
              alt="Geometric Bird Logo"
              className="w-32 h-32 md:w-40 md:h-40 object-contain drop-shadow-2xl"
            />
          </div>

          {/* Infinity Symbol with Gradient */}
          <div className="mb-8">
            <svg className="mx-auto w-64 h-32 md:w-80 md:h-40" viewBox="0 0 400 200">
              <defs>
                <linearGradient id="infinityGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#43B2A2" />
                  <stop offset="25%" stopColor="#E6A83E" />
                  <stop offset="50%" stopColor="#D65B47" />
                  <stop offset="75%" stopColor="#A66B7A" />
                  <stop offset="100%" stopColor="#4A274A" />
                </linearGradient>
              </defs>
              <path
                d="M 50 100 Q 100 50, 150 100 T 250 100 Q 300 150, 350 100"
                stroke="url(#infinityGradient)"
                strokeWidth="8"
                fill="none"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="drop-shadow-lg"
              />
            </svg>
          </div>

          <h1 className="text-6xl md:text-8xl lg:text-9xl font-bold mb-6 text-balance">
            <span className="text-[#43B2A2]">0</span>
            {" → "}
            <span className="text-[#D65B47]">∞</span>
          </h1>

          <p
            className="text-2xl md:text-3xl mb-4 text-[#4A274A] dark:text-[#E6A83E] font-bold"
            style={{ fontFamily: "var(--font-fraunces)" }}
          >
            A Creative Producer's On-Chain Journey
          </p>

          <p className="text-lg md:text-xl mb-12 max-w-3xl mx-auto text-muted-foreground leading-relaxed text-pretty">
            Building my creative brand entirely on-chain — from concept to community — while documenting the process
            through live streams, experiments, and collaborations.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button size="lg" className="bg-[#43B2A2] text-white hover:bg-[#43B2A2]/90 group">
              <Play className="w-5 h-5 mr-2" />
              Watch the Journey
              <ChevronRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-[#E6A83E] text-[#E6A83E] hover:bg-[#E6A83E] hover:text-white bg-transparent"
            >
              <Coins className="w-5 h-5 mr-2" />
              Get Streamer Coin
            </Button>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="relative py-24 px-6 bg-muted">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-5xl md:text-6xl font-bold mb-6 text-balance">
              What Is the <span className="text-[#43B2A2]">0 → ∞</span> Journey?
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-[#43B2A2] via-[#E6A83E] to-[#D65B47] mx-auto mb-8 rounded-full"></div>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <Card className="p-8 border-l-4 border-[#43B2A2] hover:shadow-lg transition-shadow">
              <h3 className="text-2xl font-bold mb-4 text-[#43B2A2]">Open Experiment</h3>
              <p className="text-muted-foreground leading-relaxed">
                The 0 → ∞ Journey is an open, on-chain experiment in creative growth. It's a continuous story — from the
                first spark of an idea to boundless creative expression.
              </p>
            </Card>

            <Card className="p-8 border-l-4 border-[#E6A83E] hover:shadow-lg transition-shadow">
              <h3 className="text-2xl font-bold mb-4 text-[#E6A83E]">Community Powered</h3>
              <p className="text-muted-foreground leading-relaxed">
                Powered by blockchain transparency and community support, showing what's possible when a creative
                producer builds in public, infinitely.
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* Streamer Coin Section */}
      <section id="coin" className="relative py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-5xl md:text-6xl font-bold mb-6 text-balance">
              Fueling the <span className="text-[#E6A83E]">Journey</span>
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-[#E6A83E] via-[#D65B47] to-[#A66B7A] mx-auto mb-8 rounded-full"></div>
          </div>

          <Card className="p-8 md:p-12 mb-12 bg-gradient-to-br from-[#FAF8F5] to-[#F5F1ED] dark:from-[#1a1a2e] dark:to-[#16213e] border-2 border-[#E6A83E]/20">
            <div className="flex items-start gap-4 mb-8">
              <div className="w-16 h-16 rounded-full bg-[#E6A83E]/20 flex items-center justify-center flex-shrink-0">
                <Coins className="w-8 h-8 text-[#E6A83E]" />
              </div>
              <div>
                <h3 className="text-3xl font-bold mb-4">The Streamer Coin</h3>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  The heartbeat of this journey — representing belief, access, and participation in the future of
                  on-chain creativity. By holding it, you become part of a growing network of early supporters,
                  collaborators, and visionaries.
                </p>
              </div>
            </div>

            <h4 className="text-2xl font-bold mb-6">Utility & Perks</h4>
            <div className="grid md:grid-cols-2 gap-6">
              {perks.map((perk, idx) => {
                const Icon = perk.icon
                return (
                  <div key={idx} className="flex items-start gap-4">
                    <div className={`p-3 rounded-xl ${perk.color}`}>
                      <Icon className="w-6 h-6" />
                    </div>
                    <div>
                      <h5 className="font-semibold mb-1">{perk.title}</h5>
                      <p className="text-sm text-muted-foreground">{perk.desc}</p>
                    </div>
                  </div>
                )
              })}
            </div>
          </Card>

          <div className="text-center">
            <Button size="lg" className="bg-[#E6A83E] text-white hover:bg-[#E6A83E]/90">
              <Coins className="w-5 h-5 mr-2" />
              Get the Streamer Coin
              <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
          </div>
        </div>
      </section>

      {/* Vision Section */}
      <section id="vision" className="relative py-24 px-6 bg-muted">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-5xl md:text-6xl font-bold mb-6 text-balance">
              Empowering <span className="text-[#4A274A] dark:text-[#A66B7A]">Infinite</span> Creativity
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-[#4A274A] via-[#A66B7A] to-[#43B2A2] mx-auto mb-8 rounded-full"></div>
          </div>

          <div className="space-y-8 text-center max-w-3xl mx-auto">
            <p className="text-xl text-muted-foreground leading-relaxed text-pretty">
              Creativity has no limits — and neither should creators.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed text-pretty">
              Through this journey, I'm not just building a brand; I'm crafting a blueprint for how the next generation
              of creators can thrive on-chain — with full ownership of their art, identity, and community.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed text-pretty">
              In collaboration with <span className="text-[#43B2A2] font-semibold">Melobanc Labs</span>, this mission
              extends to empowering and onboarding creators into the Web3 ecosystem — turning creative passion into
              sustainable, decentralized careers.
            </p>
          </div>
        </div>
      </section>

      {/* Progress Section */}
      <section id="progress" className="relative py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-5xl md:text-6xl font-bold mb-4 text-balance">
              Current <span className="text-[#43B2A2]">Chapter</span>
            </h2>
            <p className="text-2xl text-[#43B2A2] font-bold mb-8" style={{ fontFamily: "var(--font-fraunces)" }}>
              Building the Brand
            </p>
            <div className="w-24 h-1 bg-gradient-to-r from-[#43B2A2] via-[#E6A83E] to-[#D65B47] mx-auto rounded-full"></div>
          </div>

          {/* Infinity Progress Tracker */}
          <div className="relative mb-16 h-40 flex items-center justify-center">
            <svg className="mx-auto w-full max-w-2xl h-32" viewBox="0 0 600 150" preserveAspectRatio="xMidYMid meet">
              <defs>
                <linearGradient id="trackGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#43B2A2" />
                  <stop offset="50%" stopColor="#E6A83E" />
                  <stop offset="100%" stopColor="#D65B47" />
                </linearGradient>
              </defs>
              <path
                d="M 50 75 Q 125 25, 200 75 T 400 75 Q 475 125, 550 75"
                stroke="url(#trackGradient)"
                strokeWidth="4"
                fill="none"
                strokeLinecap="round"
                opacity="0.3"
              />
              <path
                d="M 50 75 Q 125 25, 200 75 T 400 75 Q 475 125, 550 75"
                stroke="url(#trackGradient)"
                strokeWidth="6"
                fill="none"
                strokeLinecap="round"
                strokeDasharray="1000"
                strokeDashoffset={1000 - currentChapter * 333}
                className="transition-all duration-1000"
              />
              <circle
                cx={50 + currentChapter * 250}
                cy="75"
                r="12"
                fill="#43B2A2"
                className="transition-all duration-1000 drop-shadow-lg"
              />
            </svg>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {chapters.map((chapter, idx) => {
              const Icon = chapter.icon
              return (
                <Card
                  key={idx}
                  className={`p-8 transition-all duration-500 ${
                    currentChapter === idx
                      ? "scale-105 shadow-xl border-2 border-primary"
                      : "opacity-60 hover:opacity-100"
                  }`}
                >
                  <Icon className={`w-12 h-12 mb-4 ${chapter.color}`} />
                  <h3 className="text-xl font-bold mb-2">{chapter.title}</h3>
                  <p className="text-muted-foreground">{chapter.desc}</p>
                </Card>
              )
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-24 px-6 bg-gradient-to-br from-[#43B2A2]/10 via-[#E6A83E]/10 to-[#D65B47]/10 dark:from-[#43B2A2]/5 dark:via-[#E6A83E]/5 dark:to-[#D65B47]/5">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-5xl md:text-6xl font-bold mb-6 text-balance">
            Creativity is <span className="text-[#D65B47]">Infinite</span>
          </h2>
          <p className="text-xl mb-12 text-muted-foreground max-w-3xl mx-auto leading-relaxed text-pretty">
            This is your invitation to join the evolution. Be part of the 0 → ∞ journey, where every supporter, builder,
            and dreamer helps shape the on-chain creative future.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button size="lg" className="bg-[#E6A83E] text-white hover:bg-[#E6A83E]/90">
              <Coins className="w-6 h-6 mr-2" />
              Get the Coin
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-[#43B2A2] text-[#43B2A2] hover:bg-[#43B2A2] hover:text-white bg-transparent"
            >
              <Users className="w-6 h-6 mr-2" />
              Join Community
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-[#4A274A] text-[#4A274A] hover:bg-[#4A274A] hover:text-white bg-transparent"
            >
              <Play className="w-6 h-6 mr-2" />
              Watch Live
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative py-12 px-6 bg-card border-t border-border">
        <div className="max-w-6xl mx-auto">
          <div className="flex justify-center mb-8">
            <img
              src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/photo_2025-10-15_07-09-59-NR9LRJrdQ3gYAbyRhUfVKBUA9PAnh5.jpg"
              alt="Geometric Bird Logo"
              className="w-16 h-16 object-contain opacity-60"
            />
          </div>

          <div className="flex flex-wrap justify-center gap-8 mb-8 text-muted-foreground text-sm">
            <a href="#" className="hover:text-[#43B2A2] transition-colors">
              Melobanc Labs
            </a>
            <a href="#" className="hover:text-[#43B2A2] transition-colors">
              Farcaster
            </a>
            <a href="#" className="hover:text-[#43B2A2] transition-colors">
              X (Twitter)
            </a>
            <a href="#" className="hover:text-[#43B2A2] transition-colors">
              Discord
            </a>
            <a href="#" className="hover:text-[#43B2A2] transition-colors">
              Terms
            </a>
            <a href="#" className="hover:text-[#43B2A2] transition-colors">
              FAQ
            </a>
          </div>

          <p className="text-center text-muted-foreground text-sm">© 2025 TYX CHVN. Building infinitely.</p>
        </div>
      </footer>
    </div>
  )
}
