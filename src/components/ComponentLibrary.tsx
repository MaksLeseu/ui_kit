import React, { useState } from 'react';
import { 
  TrendingUp, 
  TrendingDown, 
  Wallet, 
  CreditCard, 
  DollarSign,
  Settings,
  Bell,
  Search,
  Download,
  Upload,
  ChevronRight
} from 'lucide-react';
import { Button } from './ui-kit/Button';
import { IconButton } from './ui-kit/IconButton';
import { Card, CardHeader, CardContent } from './ui-kit/Card';
import { Badge, StatusDot } from './ui-kit/Badge';
import { Input, Textarea } from './ui-kit/Input';
import { StatCard } from './ui-kit/StatCard';
import { Avatar, AvatarGroup } from './ui-kit/Avatar';
import { Heading, Text, Code, Link } from './ui-kit/Typography';
import { ColorPalette } from './ColorPalette';
import { DesignSystemDocs } from './DesignSystemDocs';

export function ComponentLibrary() {
  const [activeTab, setActiveTab] = useState<'overview' | 'components' | 'colors'>('components');

  return (
    <div className="min-h-screen bg-[#050505] text-white">
      {/* Background Effects */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute bg-[rgba(255,215,0,0.05)] blur-[80px] right-[-100px] rounded-full size-[600px] top-[-150px]" />
        <div className="absolute bg-[rgba(30,58,138,0.1)] blur-[80px] bottom-[-150px] left-[-100px] rounded-full size-[700px]" />
      </div>

      {/* Header */}
      <header className="sticky top-0 z-50 backdrop-blur-md bg-[rgba(20,20,20,0.7)] border-b border-[rgba(255,255,255,0.08)]">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="size-10 rounded-xl bg-[#FFD700] flex items-center justify-center shadow-[0px_10px_15px_-3px_rgba(255,215,0,0.2)]">
                <Wallet className="size-6 text-black" />
              </div>
              <div>
                <h1 className="text-lg">
                  Nexus<span className="text-[#FFD700]">Bank</span> Component Library
                </h1>
                <p className="text-xs text-gray-400">Reusable UI Components</p>
              </div>
            </div>
            
            <div className="flex items-center gap-2">
              <IconButton variant="ghost">
                <Bell className="size-5" />
              </IconButton>
              <IconButton variant="ghost">
                <Settings className="size-5" />
              </IconButton>
            </div>
          </div>
        </div>
      </header>

      {/* Tabs */}
      <div className="sticky top-[73px] z-40 backdrop-blur-md bg-[rgba(18,18,18,0.5)] border-b border-[rgba(255,255,255,0.05)]">
        <div className="max-w-7xl mx-auto px-6">
          <nav className="flex gap-1">
            {[
              { id: 'overview', label: 'Overview' },
              { id: 'components', label: 'Components' },
              { id: 'colors', label: 'Colors' }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`px-4 py-3 text-sm transition-colors relative ${
                  activeTab === tab.id
                    ? 'text-[#FFD700]'
                    : 'text-gray-400 hover:text-gray-300'
                }`}
              >
                {tab.label}
                {activeTab === tab.id && (
                  <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#FFD700]" />
                )}
              </button>
            ))}
          </nav>
        </div>
      </div>

      {/* Content */}
      <main className="relative max-w-7xl mx-auto px-6 py-12">
        {activeTab === 'overview' && <DesignSystemDocs />}
        {activeTab === 'components' && <ComponentsSection />}
        {activeTab === 'colors' && <ColorPalette />}
      </main>
    </div>
  );
}

function ComponentsSection() {
  return (
        <div className="space-y-16">
          {/* Buttons Section */}
          <section>
            <div className="mb-6">
              <Heading as="h2">Buttons</Heading>
              <Text variant="muted" className="mt-2">
                Button components with multiple variants and sizes
              </Text>
            </div>
            
            <Card variant="glass" className="p-8">
              <div className="space-y-8">
                {/* Button Variants */}
                <div>
                  <Text variant="label" className="mb-4">Variants</Text>
                  <div className="flex flex-wrap gap-3">
                    <Button variant="primary">Primary Button</Button>
                    <Button variant="secondary">Secondary Button</Button>
                    <Button variant="ghost">Ghost Button</Button>
                    <Button variant="outline">Outline Button</Button>
                    <Button variant="primary" disabled>Disabled</Button>
                  </div>
                </div>
                
                {/* Button Sizes */}
                <div>
                  <Text variant="label" className="mb-4">Sizes</Text>
                  <div className="flex flex-wrap items-center gap-3">
                    <Button size="sm">Small</Button>
                    <Button size="md">Medium</Button>
                    <Button size="lg">Large</Button>
                  </div>
                </div>
                
                {/* Buttons with Icons */}
                <div>
                  <Text variant="label" className="mb-4">With Icons</Text>
                  <div className="flex flex-wrap gap-3">
                    <Button variant="primary">
                      <Download className="size-4" />
                      Download
                    </Button>
                    <Button variant="secondary">
                      <Upload className="size-4" />
                      Upload
                    </Button>
                    <Button variant="ghost">
                      Continue
                      <ChevronRight className="size-4" />
                    </Button>
                  </div>
                </div>
                
                {/* Icon Buttons */}
                <div>
                  <Text variant="label" className="mb-4">Icon Buttons</Text>
                  <div className="flex flex-wrap gap-3">
                    <IconButton variant="primary">
                      <Settings className="size-5" />
                    </IconButton>
                    <IconButton variant="default">
                      <Bell className="size-5" />
                    </IconButton>
                    <IconButton variant="ghost">
                      <Search className="size-5" />
                    </IconButton>
                    <IconButton size="sm" variant="default">
                      <Settings className="size-4" />
                    </IconButton>
                    <IconButton size="lg" variant="default">
                      <Settings className="size-6" />
                    </IconButton>
                  </div>
                </div>
              </div>
            </Card>
          </section>

          {/* Cards Section */}
          <section>
            <div className="mb-6">
              <Heading as="h2">Cards</Heading>
              <Text variant="muted" className="mt-2">
                Card components with different styles and variants
              </Text>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card variant="default">
                <CardHeader>
                  <Heading as="h3">Default Card</Heading>
                  <Text variant="muted" className="mt-2">
                    Standard card with border and shadow
                  </Text>
                </CardHeader>
                <CardContent>
                  <Text>This is the content area of the card component.</Text>
                </CardContent>
              </Card>
              
              <Card variant="glass">
                <CardHeader>
                  <Heading as="h3">Glass Card</Heading>
                  <Text variant="muted" className="mt-2">
                    Glassmorphism effect with backdrop blur
                  </Text>
                </CardHeader>
                <CardContent>
                  <Text>Perfect for overlay elements and modals.</Text>
                </CardContent>
              </Card>
              
              <Card variant="bordered">
                <CardHeader>
                  <Heading as="h3">Bordered Card</Heading>
                  <Text variant="muted" className="mt-2">
                    Transparent with border only
                  </Text>
                </CardHeader>
                <CardContent>
                  <Text>Minimal style with emphasis on content.</Text>
                </CardContent>
              </Card>
              
              <Card variant="elevated">
                <CardHeader>
                  <Heading as="h3">Elevated Card</Heading>
                  <Text variant="muted" className="mt-2">
                    Enhanced shadow for prominence
                  </Text>
                </CardHeader>
                <CardContent>
                  <Text>Great for important information or CTAs.</Text>
                </CardContent>
              </Card>
            </div>
          </section>

          {/* Stat Cards Section */}
          <section>
            <div className="mb-6">
              <Heading as="h2">Stat Cards</Heading>
              <Text variant="muted" className="mt-2">
                Statistics display cards with trends and icons
              </Text>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <StatCard
                label="Total Balance"
                value="$24,593.00"
                trend={{
                  value: '+12.5%',
                  direction: 'up',
                  label: 'vs last month'
                }}
                icon={<Wallet className="size-4" />}
                glowColor="gold"
              />
              
              <StatCard
                label="Monthly Spending"
                value="$4,137.45"
                trend={{
                  value: '-2.4%',
                  direction: 'down',
                  label: 'vs last month'
                }}
                icon={<TrendingDown className="size-4" />}
                glowColor="blue"
              />
              
              <StatCard
                label="Active Cards"
                value="3 Cards"
                trend={{
                  value: 'Updated',
                  direction: 'neutral',
                  label: '2h ago'
                }}
                icon={<CreditCard className="size-4" />}
                glowColor="purple"
              />
            </div>
          </section>

          {/* Badges Section */}
          <section>
            <div className="mb-6">
              <Heading as="h2">Badges & Status</Heading>
              <Text variant="muted" className="mt-2">
                Badge components for status indicators and labels
              </Text>
            </div>
            
            <Card variant="glass" className="p-8">
              <div className="space-y-8">
                <div>
                  <Text variant="label" className="mb-4">Badge Variants</Text>
                  <div className="flex flex-wrap gap-3">
                    <Badge variant="success">Success</Badge>
                    <Badge variant="error">Error</Badge>
                    <Badge variant="warning">Warning</Badge>
                    <Badge variant="info">Info</Badge>
                    <Badge variant="neutral">Neutral</Badge>
                    <Badge variant="gold">Gold</Badge>
                  </div>
                </div>
                
                <div>
                  <Text variant="label" className="mb-4">Badge Sizes</Text>
                  <div className="flex flex-wrap items-center gap-3">
                    <Badge size="sm" variant="success">Small</Badge>
                    <Badge size="md" variant="success">Medium</Badge>
                    <Badge size="lg" variant="success">Large</Badge>
                  </div>
                </div>
                
                <div>
                  <Text variant="label" className="mb-4">Status Dots</Text>
                  <div className="flex flex-wrap items-center gap-6">
                    <div className="flex items-center gap-2">
                      <StatusDot variant="success" />
                      <Text>Online</Text>
                    </div>
                    <div className="flex items-center gap-2">
                      <StatusDot variant="warning" />
                      <Text>Away</Text>
                    </div>
                    <div className="flex items-center gap-2">
                      <StatusDot variant="error" />
                      <Text>Busy</Text>
                    </div>
                    <div className="flex items-center gap-2">
                      <StatusDot variant="neutral" />
                      <Text>Offline</Text>
                    </div>
                  </div>
                </div>
              </div>
            </Card>
          </section>

          {/* Inputs Section */}
          <section>
            <div className="mb-6">
              <Heading as="h2">Inputs</Heading>
              <Text variant="muted" className="mt-2">
                Input and textarea components with variants
              </Text>
            </div>
            
            <Card variant="glass" className="p-8">
              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <Text variant="label" className="mb-2">Default Input</Text>
                    <Input placeholder="Enter your email..." />
                  </div>
                  
                  <div>
                    <Text variant="label" className="mb-2">Glass Input</Text>
                    <Input variant="glass" placeholder="Search..." />
                  </div>
                  
                  <div>
                    <Text variant="label" className="mb-2">With Left Icon</Text>
                    <Input 
                      placeholder="Search..." 
                      leftIcon={<Search className="size-5" />}
                    />
                  </div>
                  
                  <div>
                    <Text variant="label" className="mb-2">With Right Icon</Text>
                    <Input 
                      placeholder="Amount..." 
                      rightIcon={<DollarSign className="size-5" />}
                    />
                  </div>
                  
                  <div>
                    <Text variant="label" className="mb-2">Error State</Text>
                    <Input placeholder="Invalid input" error />
                  </div>
                  
                  <div>
                    <Text variant="label" className="mb-2">Bordered Variant</Text>
                    <Input variant="bordered" placeholder="Enter text..." />
                  </div>
                </div>
                
                <div>
                  <Text variant="label" className="mb-2">Textarea</Text>
                  <Textarea 
                    placeholder="Enter your message..." 
                    rows={4}
                  />
                </div>
              </div>
            </Card>
          </section>

          {/* Avatars Section */}
          <section>
            <div className="mb-6">
              <Heading as="h2">Avatars</Heading>
              <Text variant="muted" className="mt-2">
                Avatar components with status indicators and groups
              </Text>
            </div>
            
            <Card variant="glass" className="p-8">
              <div className="space-y-8">
                <div>
                  <Text variant="label" className="mb-4">Sizes</Text>
                  <div className="flex flex-wrap items-center gap-4">
                    <Avatar size="sm" fallback="S" />
                    <Avatar size="md" fallback="M" />
                    <Avatar size="lg" fallback="L" />
                    <Avatar size="xl" fallback="XL" />
                  </div>
                </div>
                
                <div>
                  <Text variant="label" className="mb-4">With Status</Text>
                  <div className="flex flex-wrap items-center gap-4">
                    <Avatar fallback="A" status="online" />
                    <Avatar fallback="B" status="away" />
                    <Avatar fallback="C" status="busy" />
                    <Avatar fallback="D" status="offline" />
                  </div>
                </div>
                
                <div>
                  <Text variant="label" className="mb-4">Avatar Groups</Text>
                  <div className="flex flex-col gap-4">
                    <AvatarGroup max={4}>
                      <Avatar fallback="A" />
                      <Avatar fallback="B" />
                      <Avatar fallback="C" />
                      <Avatar fallback="D" />
                      <Avatar fallback="E" />
                      <Avatar fallback="F" />
                    </AvatarGroup>
                    
                    <AvatarGroup max={3} size="sm">
                      <Avatar fallback="X" />
                      <Avatar fallback="Y" />
                      <Avatar fallback="Z" />
                      <Avatar fallback="W" />
                    </AvatarGroup>
                  </div>
                </div>
              </div>
            </Card>
          </section>

          {/* Typography Section */}
          <section>
            <div className="mb-6">
              <Heading as="h2">Typography</Heading>
              <Text variant="muted" className="mt-2">
                Text styles and heading hierarchy
              </Text>
            </div>
            
            <Card variant="glass" className="p-8 space-y-6">
              <div>
                <Heading as="h1">Heading 1 - Display</Heading>
                <Text variant="caption" className="mt-2">
                  4xl · font-weight: 500 · Used for main page titles
                </Text>
              </div>
              
              <div>
                <Heading as="h2">Heading 2 - Section</Heading>
                <Text variant="caption" className="mt-2">
                  3xl · font-weight: 500 · Used for section headers
                </Text>
              </div>
              
              <div>
                <Heading as="h3">Heading 3 - Subsection</Heading>
                <Text variant="caption" className="mt-2">
                  2xl · font-weight: 500 · Used for card titles
                </Text>
              </div>
              
              <div>
                <Text>
                  Default body text - Base size (16px) with normal weight. Used for primary content.
                </Text>
                <Text variant="caption" className="mt-2">
                  base · font-weight: 400 · color: white
                </Text>
              </div>
              
              <div>
                <Text variant="muted">
                  Muted text - Base size with gray-400 color. Used for secondary information.
                </Text>
                <Text variant="caption" className="mt-2">
                  base · font-weight: 400 · color: gray-400
                </Text>
              </div>
              
              <div>
                <Text>
                  This is a paragraph with a <Link href="#">clickable link</Link> and <Code>inline code</Code>.
                </Text>
              </div>
            </Card>
          </section>
        </div>
  );
}
