import React from 'react';
import { Heading, Text, Code } from './ui-kit/Typography';
import { Card, CardHeader, CardContent } from './ui-kit/Card';
import { Badge } from './ui-kit/Badge';

export function DesignSystemDocs() {
  return (
    <div className="space-y-12">
      {/* Overview */}
      <section>
        <Heading as="h1" className="mb-4">NexusBank UI Kit</Heading>
        <Text variant="muted" className="text-lg mb-6">
          A comprehensive design system built with React and Tailwind CSS featuring dark theme, 
          gold accents (#FFD700), glassmorphism effects, and the Inter font family.
        </Text>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Card variant="glass" className="p-6">
            <Heading as="h4" className="mb-2">8 Component Families</Heading>
            <Text variant="muted">Buttons, Cards, Badges, Inputs, Stats, Avatars, Typography, and Icon Buttons</Text>
          </Card>
          
          <Card variant="glass" className="p-6">
            <Heading as="h4" className="mb-2">Complete Color System</Heading>
            <Text variant="muted">Brand colors, status indicators, and text hierarchy</Text>
          </Card>
          
          <Card variant="glass" className="p-6">
            <Heading as="h4" className="mb-2">Design Tokens</Heading>
            <Text variant="muted">CSS variables for consistent styling across components</Text>
          </Card>
        </div>
      </section>

      {/* Getting Started */}
      <section>
        <Heading as="h2" className="mb-4">Getting Started</Heading>
        <Card variant="glass" className="p-8">
          <div className="space-y-6">
            <div>
              <Text variant="label" className="mb-3">Import Components</Text>
              <div className="bg-[rgba(0,0,0,0.3)] p-4 rounded-lg">
                <Code>{`import { Button } from './components/ui-kit/Button';`}</Code><br />
                <Code>{`import { Card } from './components/ui-kit/Card';`}</Code><br />
                <Code>{`import { StatCard } from './components/ui-kit/StatCard';`}</Code>
              </div>
            </div>
            
            <div>
              <Text variant="label" className="mb-3">Use in Your Components</Text>
              <div className="bg-[rgba(0,0,0,0.3)] p-4 rounded-lg">
                <Code>{`<Button variant="primary">Click Me</Button>`}</Code><br />
                <Code>{`<StatCard label="Revenue" value="$24,593" />`}</Code>
              </div>
            </div>
          </div>
        </Card>
      </section>

      {/* Component Categories */}
      <section>
        <Heading as="h2" className="mb-4">Component Categories</Heading>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card variant="bordered">
            <CardHeader>
              <div className="flex items-center justify-between">
                <Heading as="h3">Buttons</Heading>
                <Badge variant="gold">Core</Badge>
              </div>
            </CardHeader>
            <CardContent>
              <Text variant="muted" className="mb-4">
                Interactive button components with multiple variants and sizes.
              </Text>
              <div className="space-y-2">
                <Text className="text-sm"><Code>Button</Code> - Main button component</Text>
                <Text className="text-sm"><Code>IconButton</Code> - Icon-only buttons</Text>
              </div>
              <div className="mt-4 flex flex-wrap gap-2">
                <Badge size="sm" variant="info">4 variants</Badge>
                <Badge size="sm" variant="info">3 sizes</Badge>
                <Badge size="sm" variant="success">Hover states</Badge>
              </div>
            </CardContent>
          </Card>

          <Card variant="bordered">
            <CardHeader>
              <div className="flex items-center justify-between">
                <Heading as="h3">Cards</Heading>
                <Badge variant="gold">Core</Badge>
              </div>
            </CardHeader>
            <CardContent>
              <Text variant="muted" className="mb-4">
                Container components for organizing content.
              </Text>
              <div className="space-y-2">
                <Text className="text-sm"><Code>Card</Code> - Container component</Text>
                <Text className="text-sm"><Code>CardHeader</Code> - Header section</Text>
                <Text className="text-sm"><Code>CardContent</Code> - Content section</Text>
              </div>
              <div className="mt-4 flex flex-wrap gap-2">
                <Badge size="sm" variant="info">4 variants</Badge>
                <Badge size="sm" variant="success">Glassmorphism</Badge>
              </div>
            </CardContent>
          </Card>

          <Card variant="bordered">
            <CardHeader>
              <div className="flex items-center justify-between">
                <Heading as="h3">Stat Cards</Heading>
                <Badge variant="purple">Specialized</Badge>
              </div>
            </CardHeader>
            <CardContent>
              <Text variant="muted" className="mb-4">
                Display key metrics with trends and visual indicators.
              </Text>
              <div className="space-y-2">
                <Text className="text-sm"><Code>StatCard</Code> - Metric display card</Text>
              </div>
              <div className="mt-4 flex flex-wrap gap-2">
                <Badge size="sm" variant="success">Trend indicators</Badge>
                <Badge size="sm" variant="info">Glow effects</Badge>
                <Badge size="sm" variant="info">Icons</Badge>
              </div>
            </CardContent>
          </Card>

          <Card variant="bordered">
            <CardHeader>
              <div className="flex items-center justify-between">
                <Heading as="h3">Form Inputs</Heading>
                <Badge variant="gold">Core</Badge>
              </div>
            </CardHeader>
            <CardContent>
              <Text variant="muted" className="mb-4">
                Text input and textarea components with icons.
              </Text>
              <div className="space-y-2">
                <Text className="text-sm"><Code>Input</Code> - Text input field</Text>
                <Text className="text-sm"><Code>Textarea</Code> - Multi-line text</Text>
              </div>
              <div className="mt-4 flex flex-wrap gap-2">
                <Badge size="sm" variant="info">3 variants</Badge>
                <Badge size="sm" variant="success">Icon support</Badge>
                <Badge size="sm" variant="warning">Error states</Badge>
              </div>
            </CardContent>
          </Card>

          <Card variant="bordered">
            <CardHeader>
              <div className="flex items-center justify-between">
                <Heading as="h3">Badges & Status</Heading>
                <Badge variant="gold">Core</Badge>
              </div>
            </CardHeader>
            <CardContent>
              <Text variant="muted" className="mb-4">
                Labels and status indicators for UI elements.
              </Text>
              <div className="space-y-2">
                <Text className="text-sm"><Code>Badge</Code> - Label component</Text>
                <Text className="text-sm"><Code>StatusDot</Code> - Status indicator</Text>
              </div>
              <div className="mt-4 flex flex-wrap gap-2">
                <Badge size="sm" variant="info">6 variants</Badge>
                <Badge size="sm" variant="info">3 sizes</Badge>
              </div>
            </CardContent>
          </Card>

          <Card variant="bordered">
            <CardHeader>
              <div className="flex items-center justify-between">
                <Heading as="h3">Avatars</Heading>
                <Badge variant="purple">Specialized</Badge>
              </div>
            </CardHeader>
            <CardContent>
              <Text variant="muted" className="mb-4">
                User profile images with status and grouping.
              </Text>
              <div className="space-y-2">
                <Text className="text-sm"><Code>Avatar</Code> - Profile image</Text>
                <Text className="text-sm"><Code>AvatarGroup</Code> - Grouped avatars</Text>
              </div>
              <div className="mt-4 flex flex-wrap gap-2">
                <Badge size="sm" variant="info">4 sizes</Badge>
                <Badge size="sm" variant="success">Status dots</Badge>
                <Badge size="sm" variant="info">Fallbacks</Badge>
              </div>
            </CardContent>
          </Card>

          <Card variant="bordered">
            <CardHeader>
              <div className="flex items-center justify-between">
                <Heading as="h3">Typography</Heading>
                <Badge variant="gold">Core</Badge>
              </div>
            </CardHeader>
            <CardContent>
              <Text variant="muted" className="mb-4">
                Text components with semantic hierarchy.
              </Text>
              <div className="space-y-2">
                <Text className="text-sm"><Code>Heading</Code> - h1, h2, h3, h4</Text>
                <Text className="text-sm"><Code>Text</Code> - Paragraph text</Text>
                <Text className="text-sm"><Code>Link</Code> - Anchor links</Text>
                <Text className="text-sm"><Code>Code</Code> - Inline code</Text>
              </div>
              <div className="mt-4 flex flex-wrap gap-2">
                <Badge size="sm" variant="info">4 heading levels</Badge>
                <Badge size="sm" variant="info">4 text variants</Badge>
              </div>
            </CardContent>
          </Card>

          <Card variant="bordered">
            <CardHeader>
              <div className="flex items-center justify-between">
                <Heading as="h3">Icon Buttons</Heading>
                <Badge variant="purple">Specialized</Badge>
              </div>
            </CardHeader>
            <CardContent>
              <Text variant="muted" className="mb-4">
                Compact buttons designed for icons only.
              </Text>
              <div className="space-y-2">
                <Text className="text-sm"><Code>IconButton</Code> - Icon-only button</Text>
              </div>
              <div className="mt-4 flex flex-wrap gap-2">
                <Badge size="sm" variant="info">3 variants</Badge>
                <Badge size="sm" variant="info">3 sizes</Badge>
                <Badge size="sm" variant="success">Hover states</Badge>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Design Principles */}
      <section>
        <Heading as="h2" className="mb-4">Design Principles</Heading>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card variant="glass" className="p-6">
            <Heading as="h4" className="mb-3">Dark Theme First</Heading>
            <Text variant="muted">
              The entire system is built on a dark foundation (#050505) with carefully chosen 
              contrasts for optimal readability and reduced eye strain.
            </Text>
          </Card>

          <Card variant="glass" className="p-6">
            <Heading as="h4" className="mb-3">Gold Accent System</Heading>
            <Text variant="muted">
              Gold (#FFD700) serves as the primary accent color, creating premium feel and 
              guiding user attention to key actions and interactive elements.
            </Text>
          </Card>

          <Card variant="glass" className="p-6">
            <Heading as="h4" className="mb-3">Glassmorphism Effects</Heading>
            <Text variant="muted">
              Subtle backdrop blur and transparency create depth and hierarchy while maintaining 
              modern aesthetics with layered components.
            </Text>
          </Card>

          <Card variant="glass" className="p-6">
            <Heading as="h4" className="mb-3">Consistent Spacing</Heading>
            <Text variant="muted">
              All components follow a consistent spacing scale based on Tailwind's spacing system, 
              ensuring visual harmony across the entire interface.
            </Text>
          </Card>
        </div>
      </section>
    </div>
  );
}
