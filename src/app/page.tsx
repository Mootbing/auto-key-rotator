"use client";

import { CyclingText } from "@/components/cycling-text";
import { CircularRotor } from "@/components/circular-rotor";
import ColorBends from "@/components/ColorBends";
import { GlassButton } from "@/components/glass-button";
import { EnvDemoCards } from "@/components/env-demo-cards";
import CurvedLoop from "@/components/CurvedLoop";
import { SecurityFallsSection } from "@/components/security-falls-section";
import { FlowingMenu } from "@appletosolutions/reactbits";

export default function Home() {
  return (
    <div className="min-h-screen bg-black text-white relative overflow-x-hidden">
      {/* Hero Section with ColorBends Background */}
      <div className="relative overflow-visible">
        <div className="absolute inset-0 opacity-60 pointer-events-none overflow-visible" style={{ minHeight: '100%' }}>
          <ColorBends 
            rotation={45}
            speed={0.3}
            colors={['#667eea', '#764ba2', '#f093fb', '#4facfe']}
            transparent={true}
            autoRotate={2}
            scale={1.2}
            frequency={1.5}
            warpStrength={1.2}
            mouseInfluence={1}
            parallax={0.5}
            noise={0.05}
          />
        </div>
        <main className="pt-32 pb-16 relative z-10">
          <div className="container mx-auto px-6">
            {/* Hero */}
            <div className="max-w-4xl mx-auto text-center mb-20">
            <h1 className="text-6xl md:text-7xl lg:text-8xl font-bold tracking-tight mb-4 leading-[1.1]">
              Stop worrying about
              <span className="block mt-1 text-white min-h-[1.2em]">
                <CyclingText 
                  phrases={[
                    "API key rotations",
                    "sketchy engineer trials",
                    "unethical contractors"
                  ]}
                  interval={3000}
                />
              </span>
            </h1>
            <p className="text-xl md:text-xl opacity-15 text-white mb-6 max-w-3xl mx-auto leading-relaxed">
              Guarding .env files with confidence
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center">
              <GlassButton size="lg">
                Get Started
              </GlassButton>
              <button className="relative text-white font-medium px-8 h-12 text-base group" style={{ color: '#ffffff' }}>
                View Demo
                <span className="absolute bottom-3 left-8 right-8 h-[2px] bg-white scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></span>
              </button>
            </div>
          </div>

          {/* Visual Demo - Card Swap */}
          <div className="max-w-6xl mx-auto mb-32">
            <EnvDemoCards />
          </div>

          {/* Curved Loop Text */}
          <div className="w-full mb-16 mt-[-500px]">
            <CurvedLoop 
              marqueeText="SHH 🤫 SHHH 🙉 SHHHHH 🔐 SHH 🤫 SHHH 🙉 SHHHHH 🔐 "
              speed={2}
              curveAmount={300}
              direction="right"
              interactive={true}
            />
          </div>
        </div>
      </main>
      </div>

      {/* Security Falls Section */}
      <SecurityFallsSection />

      {/* FAQ Section with FlowingMenu */}
      <section className="bg-black py-32">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-5xl md:text-6xl font-bold mb-4">
              Frequently Asked Questions
            </h2>
            <p className="text-xl text-zinc-400 max-w-2xl mx-auto">
              Everything you need to know about securing your secrets
            </p>
          </div>
          
          <div className="w-full mx-auto flex flex-col gap-16">
            <FlowingMenu 
              items={[
                { link: "#", text: "How does automatic key rotation work?", image: "🔄" },
                { link: "#", text: "What platforms do you support?", image: "🌐" },
                { link: "#", text: "How do encrypted links protect my secrets?", image: "🔐" },
                { link: "#", text: "How quickly can keys be rotated in an emergency?", image: "⚡" }
              ]}
            />
            <FlowingMenu 
              items={[
                { link: "#", text: "What happens if a contractor tries to access an old key?", image: "🚫" },
                { link: "#", text: "How are keys stored and encrypted?", image: "🔒" },
                { link: "#", text: "Can I integrate this with my CI/CD pipeline?", image: "⚙️" },
                { link: "#", text: "Is there a way to audit key access?", image: "📊" }
              ]}
            />
          </div>
        </div>
      </section>

      {/* Text Wall Footer */}
      <footer className="border-t border-zinc-800/50 py-16 bg-black relative overflow-hidden">
        {/* Repeating .secrets text - bottom right */}
        <div className="absolute bottom-10 right-25 pointer-events-none select-none">
          <div className="text-9xl font-bold italic text-white opacity-10 whitespace-nowrap">
            .secrets
          </div>
        </div>
        
        <div className="container mx-auto px-6 relative z-10">
          <div className="flex items-end justify-between">
            {/* Left: Rocking emoji */}
            <div className="text-[200px] animate-rock leading-none ml-[-50]">
              🤫
            </div>

            {/* Right: Social Media Icons */}
            <div className="flex gap-4 mb-20">
              <a 
                href="https://twitter.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="h-10 w-10 rounded-full border-1 hover:bg-zinc-800 flex items-center justify-center transition-colors"
                aria-label="Twitter"
              >
                <svg className="h-5 w-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                </svg>
              </a>
              <a 
                href="https://github.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="h-10 w-10 rounded-full border-1 hover:bg-zinc-800 flex items-center justify-center transition-colors"
                aria-label="GitHub"
              >
                <svg className="h-5 w-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd"/>
                </svg>
              </a>
              <a 
                href="https://linkedin.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="h-10 w-10 rounded-full border-1 hover:bg-zinc-800 flex items-center justify-center transition-colors"
                aria-label="LinkedIn"
              >
                <svg className="h-5 w-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M20.5 2h-17A1.5 1.5 0 002 3.5v17A1.5 1.5 0 003.5 22h17a1.5 1.5 0 001.5-1.5v-17A1.5 1.5 0 0020.5 2zM8 19H5v-9h3zM6.5 8.25A1.75 1.75 0 118.3 6.5a1.78 1.78 0 01-1.8 1.75zM19 19h-3v-4.74c0-1.42-.6-1.93-1.38-1.93A1.74 1.74 0 0013 14.19a.66.66 0 000 .14V19h-3v-9h2.9v1.3a3.11 3.11 0 012.7-1.4c1.55 0 3.36.86 3.36 3.66z"/>
                </svg>
              </a>
              <a 
                href="https://discord.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="h-10 w-10 rounded-full border-1 hover:bg-zinc-800 flex items-center justify-center transition-colors"
                aria-label="Discord"
              >
                <svg className="h-5 w-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M20.317 4.37a19.791 19.791 0 00-4.885-1.515.074.074 0 00-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 00-5.487 0 12.64 12.64 0 00-.617-1.25.077.077 0 00-.079-.037A19.736 19.736 0 003.677 4.37a.07.07 0 00-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 00.031.057 19.9 19.9 0 005.993 3.03.078.078 0 00.084-.028c.462-.63.874-1.295 1.226-1.994a.076.076 0 00-.041-.106 13.107 13.107 0 01-1.872-.892.077.077 0 01-.008-.128 10.2 10.2 0 00.372-.292.074.074 0 01.077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 01.078.01c.12.098.246.198.373.292a.077.077 0 01-.006.127 12.299 12.299 0 01-1.873.892.077.077 0 00-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 00.084.028 19.839 19.839 0 006.002-3.03.077.077 0 00.032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 00-.031-.03zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z"/>
                </svg>
              </a>
            </div>
          </div>
        </div>
      </footer>

      {/* Links Section */}
      {/* <section className="bg-black py-12">
        <div className="container mx-auto px-6">
          <div className="flex justify-between items-start">
            <div className="flex-1 text-center">
              <h3 className="text-white opacity-25 text-md font-medium mb-4">Company</h3>
              <ul className="space-y-2">
                <li><a href="#" className="text-sm text-white opacity-20 hover:text-zinc-400 transition-colors">About</a></li>
                <li><a href="#" className="text-sm text-white opacity-20 hover:text-zinc-400 transition-colors">Careers</a></li>
                <li><a href="#" className="text-sm text-white opacity-20 hover:text-zinc-400 transition-colors">Trust Center</a></li>
                <li><a href="#" className="text-sm text-white opacity-20 hover:text-zinc-400 transition-colors">Become an Affiliate</a></li>
              </ul>
            </div>

            <div className="flex-1 text-center">
              <h3 className="text-white opacity-25 text-md font-medium mb-4">Product</h3>
              <ul className="space-y-2">
                <li><a href="#" className="text-sm text-white opacity-20 hover:text-zinc-400 transition-colors">What's New</a></li>
                <li><a href="#" className="text-sm text-white opacity-20 hover:text-zinc-400 transition-colors">Use Cases</a></li>
                <li><a href="#" className="text-sm text-white opacity-20 hover:text-zinc-400 transition-colors">Key Rotation</a></li>
                <li><a href="#" className="text-sm text-white opacity-20 hover:text-zinc-400 transition-colors">Security</a></li>
              </ul>
            </div>

            <div className="flex-1 text-center">
              <h3 className="text-white opacity-25 text-md font-medium mb-4">Resources</h3>
              <ul className="space-y-2">
                <li><a href="#" className="text-sm text-white opacity-20 hover:text-zinc-400 transition-colors">Documentation</a></li>
                <li><a href="#" className="text-sm text-white opacity-20 hover:text-zinc-400 transition-colors">API Reference</a></li>
                <li><a href="#" className="text-sm text-white opacity-20 hover:text-zinc-400 transition-colors">Talk to Support</a></li>
                <li><a href="#" className="text-sm text-white opacity-20 hover:text-zinc-400 transition-colors">Talk to Sales</a></li>
              </ul>
            </div>
          </div>
        </div>
      </section> */}

    </div>
  );
}
