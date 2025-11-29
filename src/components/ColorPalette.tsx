import React from 'react';
import { Heading, Text, Code } from './ui-kit/Typography';
import { Card } from './ui-kit/Card';

export function ColorPalette() {
  const brandColors = [
    { name: 'Gold Primary', value: '#FFD700', var: '--nexus-gold', usage: 'Primary actions, accents, highlights' },
    { name: 'Gold Light', value: 'rgba(255, 215, 0, 0.1)', var: '--nexus-gold-light', usage: 'Backgrounds, subtle highlights' },
    { name: 'Gold Glow', value: 'rgba(255, 215, 0, 0.05)', var: '--nexus-gold-glow', usage: 'Glow effects, ambient lighting' },
    { name: 'Background Primary', value: '#050505', var: '--nexus-bg-primary', usage: 'Main background color' },
    { name: 'Background Secondary', value: '#121212', var: '--nexus-bg-secondary', usage: 'Card backgrounds, panels' },
    { name: 'Background Tertiary', value: 'rgba(18, 18, 18, 0.5)', var: '--nexus-bg-tertiary', usage: 'Glass effects, overlays' },
    { name: 'Border', value: 'rgba(255, 255, 255, 0.1)', var: '--nexus-border', usage: 'Standard borders' },
    { name: 'Border Subtle', value: 'rgba(255, 255, 255, 0.05)', var: '--nexus-border-subtle', usage: 'Subtle dividers' },
  ];

  const statusColors = [
    { name: 'Success', tailwind: 'bg-green-400', hex: '#4ADE80', usage: 'Positive trends, success states' },
    { name: 'Error', tailwind: 'bg-red-400', hex: '#F87171', usage: 'Negative trends, error states' },
    { name: 'Warning', tailwind: 'bg-yellow-400', hex: '#FBBF24', usage: 'Warnings, attention needed' },
    { name: 'Info', tailwind: 'bg-blue-400', hex: '#60A5FA', usage: 'Informational content' },
    { name: 'Purple', tailwind: 'bg-purple-400', hex: '#A855F7', usage: 'Secondary accent' },
  ];

  const textColors = [
    { name: 'Primary Text', tailwind: 'text-white', hex: '#FFFFFF', usage: 'Headers, important text' },
    { name: 'Secondary Text', tailwind: 'text-gray-300', hex: '#D1D5DB', usage: 'Body text, descriptions' },
    { name: 'Muted Text', tailwind: 'text-gray-400', hex: '#9CA3AF', usage: 'Labels, captions' },
    { name: 'Subtle Text', tailwind: 'text-gray-500', hex: '#6B7280', usage: 'Placeholders, hints' },
  ];

  return (
    <div className="space-y-16">
      {/* Brand Colors */}
      <section>
        <div className="mb-6">
          <Heading as="h2">Brand Colors</Heading>
          <Text variant="muted" className="mt-2">
            Core colors that define the NexusBank brand identity
          </Text>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {brandColors.map((color) => (
            <Card key={color.name} variant="glass" className="p-6">
              <div 
                className="w-full h-24 rounded-xl mb-4 border border-[rgba(255,255,255,0.1)]"
                style={{ background: color.value }}
              />
              <Heading as="h4" className="mb-2">{color.name}</Heading>
              <div className="space-y-1">
                <Code>{color.value}</Code>
                <Text variant="caption">CSS var: <Code>{color.var}</Code></Text>
                <Text variant="muted" className="mt-3 text-sm">{color.usage}</Text>
              </div>
            </Card>
          ))}
        </div>
      </section>

      {/* Status Colors */}
      <section>
        <div className="mb-6">
          <Heading as="h2">Status Colors</Heading>
          <Text variant="muted" className="mt-2">
            Colors for indicating states and feedback
          </Text>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {statusColors.map((color) => (
            <Card key={color.name} variant="glass" className="p-6">
              <div className={`w-full h-24 rounded-xl mb-4 ${color.tailwind}`} />
              <Heading as="h4" className="mb-2">{color.name}</Heading>
              <div className="space-y-1">
                <Code>{color.hex}</Code>
                <Text variant="caption">Tailwind: <Code>{color.tailwind}</Code></Text>
                <Text variant="muted" className="mt-3 text-sm">{color.usage}</Text>
              </div>
            </Card>
          ))}
        </div>
      </section>

      {/* Text Colors */}
      <section>
        <div className="mb-6">
          <Heading as="h2">Text Colors</Heading>
          <Text variant="muted" className="mt-2">
            Typography color hierarchy for content
          </Text>
        </div>
        
        <Card variant="glass" className="p-8">
          <div className="space-y-6">
            {textColors.map((color) => (
              <div key={color.name} className="flex items-center justify-between pb-6 border-b border-[rgba(255,255,255,0.05)] last:border-0 last:pb-0">
                <div className="flex-1">
                  <p className={`text-2xl ${color.tailwind} mb-2`}>{color.name}</p>
                  <Text variant="muted">{color.usage}</Text>
                </div>
                <div className="text-right">
                  <Code>{color.hex}</Code>
                  <br />
                  <Text variant="caption" className="mt-1">
                    <Code>{color.tailwind}</Code>
                  </Text>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </section>
    </div>
  );
}
