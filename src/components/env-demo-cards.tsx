"use client";

import React from 'react';
import CardSwap, { Card } from './CardSwap';

const envExamples = [
  {
    icon: '💳',
    title: 'Payment & Cloud',
    before: [
      'STRIPE_API_KEY=sk_live_abc123...',
      'STRIPE_SECRET_KEY=sk_live_xyz789...',
      'OPENAI_API_KEY=sk-proj-abc123...',
      'AWS_ACCESS_KEY_ID=AKIAIOSFODNN7...',
      'AWS_SECRET_ACCESS_KEY=wJalrXUtn...',
      'DATABASE_URL=postgresql://user:pass@...',
    ],
    after: 'SHH_LINK=https://shh.secrets/env/stripe-abc123'
  },
  {
    icon: '🤖',
    title: 'AI Services',
    before: [
      'OPENAI_API_KEY=sk-proj-xyz789...',
      'ANTHROPIC_API_KEY=sk-ant-api03...',
      'REPLICATE_API_TOKEN=r8_abc123...',
      'HUGGINGFACE_API_KEY=hf_abc123...',
      'COHERE_API_KEY=abc123xyz789...',
    ],
    after: 'SHH_LINK=https://shh.secrets/env/ai-keys-xyz789'
  },
  {
    icon: '🚀',
    title: 'Deployment',
    before: [
      'GITHUB_TOKEN=ghp_abc123xyz789...',
      'VERCEL_TOKEN=abc123xyz789...',
      'NPM_TOKEN=npm_abc123xyz789...',
      'DOCKER_PASSWORD=dckr_pat_abc123...',
      'RAILWAY_TOKEN=abc123xyz789...',
    ],
    after: 'SHH_LINK=https://shh.secrets/env/deploy-abc123'
  },
  {
    icon: '📧',
    title: 'Communications',
    before: [
      'SENDGRID_API_KEY=SG.abc123...',
      'TWILIO_ACCOUNT_SID=AC123abc...',
      'TWILIO_AUTH_TOKEN=abc123xyz...',
      'MAILGUN_API_KEY=key-abc123...',
      'POSTMARK_TOKEN=abc123xyz...',
    ],
    after: 'SHH_LINK=https://shh.secrets/env/comms-xyz789'
  },
];

export function EnvDemoCards() {
  return (
    <div className="relative w-full h-[700px] flex items-center justify-center">
      <CardSwap
        width={700}
        height={550}
        cardDistance={40}
        verticalDistance={50}
        delay={4000}
        pauseOnHover={false}
        skewAmount={4}
        easing="elastic"
      >
        {envExamples.map((example, idx) => (
          <Card key={idx}>
            <div className="w-full h-full flex flex-col bg-gradient-to-br from-zinc-900 to-black border border-zinc-800/50 rounded-xl backdrop-blur-sm overflow-hidden">
              {/* Header */}
              <div className="px-8 pt-6 pb-4 border-b border-zinc-800/50">
                <div className="flex items-center gap-3 mb-2">
                  <span className="text-3xl">{example.icon}</span>
                  <h3 className="text-xl font-semibold text-white">{example.title}</h3>
                </div>
                <p className="text-sm text-zinc-500">Transform multiple credentials into one secure link</p>
              </div>

              {/* Content */}
              <div className="flex-1 p-8 flex flex-col justify-center space-y-6">
                {/* Before */}
                <div>
                  <div className="text-zinc-400 text-xs font-medium mb-3 uppercase tracking-wider">Before</div>
                  <div className="space-y-2">
                    {example.before.slice(0, 4).map((line, i) => (
                      <div key={i} className="font-mono text-xs text-red-400/80 bg-red-950/20 px-3 py-2 rounded border border-red-900/30">
                        {line}
                      </div>
                    ))}
                    {example.before.length > 4 && (
                      <div className="text-zinc-600 text-xs font-mono px-3">
                        ... and {example.before.length - 4} more
                      </div>
                    )}
                  </div>
                </div>

                {/* Arrow */}
                <div className="flex items-center justify-center">
                  <div className="text-zinc-600 text-xl">↓</div>
                </div>

                {/* After */}
                <div>
                  <div className="text-zinc-400 text-xs font-medium mb-3 uppercase tracking-wider">After</div>
                  <div className="font-mono text-sm text-green-400 bg-green-950/20 px-4 py-3 rounded border border-green-900/30 font-semibold">
                    {example.after}
                  </div>
                </div>
              </div>
            </div>
          </Card>
        ))}
      </CardSwap>
    </div>
  );
}

