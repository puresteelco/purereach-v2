import { NextRequest, NextResponse } from 'next/server';

// Types for content generation
interface GenerateRequest {
    type: 'tweet' | 'thread' | 'email' | 'ad' | 'landing';
    topic: string;
    tone?: string;
    campaignContext?: string;
    audiencePersona?: string;
    variantCount?: number;
}

interface GeneratedContent {
    id: string;
    type: string;
    content: string;
    variants?: string[];
    metadata: {
        generatedAt: string;
        model: string;
        tokens: number;
    };
}

// Prompt templates for different content types
const PROMPT_TEMPLATES = {
    tweet: `Create an engaging tweet about: {topic}
  
Requirements:
- Maximum 280 characters
- Include relevant emojis
- Use engaging hooks
- Include a clear call-to-action
- Tone: {tone}

{context}`,

    thread: `Create a Twitter thread (5-7 tweets) about: {topic}

Requirements:
- First tweet should hook the reader
- Each tweet builds on the previous
- Include insights or tips
- End with a strong CTA
- Tone: {tone}

Format each tweet on a new line with numbering (1/, 2/, etc.)

{context}`,

    email: `Create a marketing email about: {topic}

Requirements:
- Compelling subject line
- Personalized greeting using {{first_name}}
- Clear value proposition
- Single focused CTA
- Professional signature
- Tone: {tone}

{context}`,

    ad: `Create ad copy for: {topic}

Requirements:
- Attention-grabbing headline
- Clear value proposition
- Social proof or urgency
- Strong CTA
- Multiple variations
- Tone: {tone}

{context}`,

    landing: `Create landing page copy for: {topic}

Requirements:
- Compelling hero headline
- Subheadline with value proposition
- 3-4 key benefits
- Social proof section
- Clear CTA button text
- Tone: {tone}

{context}`
};

// Mock AI response for demo (replace with actual OpenAI call)
function generateMockContent(request: GenerateRequest): GeneratedContent {
    const mockResponses: Record<string, string> = {
        tweet: `🚀 ${request.topic}

The future is here and it's powered by AI. Stop wasting time on manual tasks—let automation do the heavy lifting.

Try it free today → #MarketingAI #Automation`,

        thread: `1/ Let's talk about ${request.topic} 🧵

2/ The marketing landscape is changing faster than ever. Here's what you need to know...

3/ AI isn't replacing marketers—it's empowering them to do more with less.

4/ The key is finding the right balance between automation and human creativity.

5/ Here's how the best teams are doing it: ⬇️

6/ They use AI for: content generation, scheduling, analytics. But keep humans in control of strategy.

7/ Want to learn more? Check out our complete guide to AI-first marketing. Link in bio 👇`,

        email: `Subject: Transform your marketing with AI 🚀

Hi {{first_name}},

${request.topic}

I wanted to share something that could change how you approach marketing forever.

We've been working on an AI-powered platform that handles:
• Content creation
• Smart scheduling  
• Performance optimization

The best part? It learns from your audience to get better over time.

Ready to see it in action?

[Start Your Free Trial]

Best,
The PureReach Team`,

        ad: `**Headline:** Marketing on Autopilot

**Primary Text:** 
${request.topic}

Stop spending hours on repetitive tasks. Our AI handles content creation, scheduling, and optimization—so you can focus on strategy.

**CTA:** Start Free Trial

---

**Variant B:**
Work smarter, not harder. Let AI amplify your marketing efforts 10x.`,

        landing: `# ${request.topic}

## Marketing That Works While You Sleep

Your AI-powered marketing copilot that creates, schedules, and optimizes content across all channels.

### Why Teams Love Us

✅ **Save 10+ Hours Weekly** - AI handles content creation
✅ **2x Engagement** - Smart posting times
✅ **Real-Time Insights** - Know what works instantly

> "PureReach transformed our marketing. We're doing 3x more with half the effort."
> — Sarah Chen, Marketing Director

[**Start Your Free Trial**] [Watch Demo]`
    };

    return {
        id: `gen_${Date.now()}`,
        type: request.type,
        content: mockResponses[request.type] || mockResponses.tweet,
        variants: request.variantCount && request.variantCount > 1
            ? Array(request.variantCount - 1).fill(null).map((_, i) =>
                `Variant ${i + 2}: ${mockResponses[request.type]?.slice(0, 100)}...`)
            : undefined,
        metadata: {
            generatedAt: new Date().toISOString(),
            model: 'gpt-4o-mock',
            tokens: Math.floor(Math.random() * 500) + 100
        }
    };
}

export async function POST(request: NextRequest) {
    try {
        const body: GenerateRequest = await request.json();

        // Validate request
        if (!body.type || !body.topic) {
            return NextResponse.json(
                { error: 'Missing required fields: type and topic' },
                { status: 400 }
            );
        }

        // In production, this would call OpenAI API
        // const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
        // const completion = await openai.chat.completions.create({ ... });

        const result = generateMockContent(body);

        return NextResponse.json(result);
    } catch (error) {
        console.error('Content generation error:', error);
        return NextResponse.json(
            { error: 'Failed to generate content' },
            { status: 500 }
        );
    }
}

export async function GET() {
    return NextResponse.json({
        status: 'ok',
        availableTypes: ['tweet', 'thread', 'email', 'ad', 'landing'],
        usage: {
            endpoint: 'POST /api/generate',
            body: {
                type: 'tweet | thread | email | ad | landing',
                topic: 'string (required)',
                tone: 'string (optional)',
                campaignContext: 'string (optional)',
                variantCount: 'number (optional, default: 1)'
            }
        }
    });
}
