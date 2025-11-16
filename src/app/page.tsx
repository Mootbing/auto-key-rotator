import { CyclingText } from "@/components/cycling-text";
import { CircularRotor } from "@/components/circular-rotor";
import ColorBends from "@/components/ColorBends";
import { GlassButton } from "@/components/glass-button";

export default function Home() {
  return (
    <div className="min-h-screen bg-black text-white relative">
      {/* Hero Section with ColorBends Background */}
      <div className="relative">
        <div className="absolute inset-0 opacity-60 pointer-events-none" style={{ minHeight: '100%' }}>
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
                    "sketchy trial engineers",
                    "unethical contractors"
                  ]}
                  interval={3000}
                />
              </span>
            </h1>
            <p className="text-xl md:text-2xl opacity-15 text-white mb-6 max-w-3xl mx-auto leading-relaxed">
              {/* Rotate keys instantly. Share secrets safely. Never leak credentials again. */}
              Never get caught lackin' on security again
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <GlassButton size="lg">
                Get Started →
              </GlassButton>
              <GlassButton size="lg" variant="outline">
                View Demo
              </GlassButton>
            </div>
          </div>

          {/* Visual Demo */}
          <div className="max-w-6xl mx-auto mb-32">
            <div className="rounded-xl border border-zinc-800 bg-zinc-950/50 p-8 backdrop-blur-sm shadow-2xl">
              <div className="bg-black rounded-lg border border-zinc-800 p-6">
                <div className="flex items-center gap-2 mb-4">
                  <div className="h-3 w-3 rounded-full bg-red-500"></div>
                  <div className="h-3 w-3 rounded-full bg-yellow-500"></div>
                  <div className="h-3 w-3 rounded-full bg-green-500"></div>
                </div>
                <div className="font-mono text-sm space-y-2">
                  <div className="text-zinc-500"># Before: Insecure .env files</div>
                  <div className="text-red-400">STRIPE_API_KEY=sk_live_abc123...</div>
                  <div className="text-red-400">OPENAI_API_KEY=sk-proj-xyz789...</div>
                  <div className="mt-4 text-zinc-500"># After: Secure shh.secrets link</div>
                  <div className="text-green-400">SHH_LINK=https://shh.secrets/env/encrypted-abc123</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
      </div>

      {/* Circular Text Rotor */}
      <CircularRotor 
        text="11000+ CLIENTS PROTECTED • 11000+ CLIENTS PROTECTED • "
        radius={1000}
        spinDuration={50}
        className="my-16"
      />

      {/* Features Section */}
      <section className="bg-black pb-16">
        <div className="container mx-auto px-6">
          <div id="features" className="mb-32">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold mb-4">Built for modern teams</h2>
              <p className="text-xl text-zinc-400 max-w-2xl mx-auto">
                Security shouldn't be painful. Protect your secrets without slowing down.
              </p>
            </div>
            <div className="grid md:grid-cols-3 gap-8">
              <div className="group">
                <div className="h-12 w-12 rounded-lg bg-blue-500/10 border border-blue-500/20 flex items-center justify-center mb-4 group-hover:bg-blue-500/20 transition-colors">
                  <svg className="h-6 w-6 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 7a2 2 0 012 2m4 0a6 6 0 01-7.743 5.743L11 17H9v2H7v2H4a1 1 0 01-1-1v-2.586a1 1 0 01.293-.707l5.964-5.964A6 6 0 1121 9z" />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold mb-2">Encrypted Links</h3>
                <p className="text-zinc-400 leading-relaxed">
                  Device-specific encryption with email hashing. Contractors never see raw secrets.
                </p>
              </div>

              <div className="group">
                <div className="h-12 w-12 rounded-lg bg-purple-500/10 border border-purple-500/20 flex items-center justify-center mb-4 group-hover:bg-purple-500/20 transition-colors">
                  <svg className="h-6 w-6 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold mb-2">Auto Rotation</h3>
                <p className="text-zinc-400 leading-relaxed">
                  Automated key rotation via Browserbase. Works with Stripe, OpenAI, AWS, and more.
                </p>
              </div>

              <div className="group">
                <div className="h-12 w-12 rounded-lg bg-green-500/10 border border-green-500/20 flex items-center justify-center mb-4 group-hover:bg-green-500/20 transition-colors">
                  <svg className="h-6 w-6 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold mb-2">Breach Detection</h3>
                <p className="text-zinc-400 leading-relaxed">
                  Detect unauthorized access attempts. Get alerts when old keys are used.
                </p>
              </div>
            </div>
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
