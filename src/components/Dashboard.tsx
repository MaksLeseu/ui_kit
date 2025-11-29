import React from 'react';
import { 
  Wallet, 
  CreditCard,
  TrendingDown,
  Search,
  Sparkles,
  Plus,
  ArrowDownToLine,
  ArrowUpFromLine
} from 'lucide-react';
import { Button } from './ui-kit/Button';
import { IconButton } from './ui-kit/IconButton';
import { Input } from './ui-kit/Input';
import { StatCard } from './ui-kit/StatCard';
import { Avatar } from './ui-kit/Avatar';
import { Heading, Text } from './ui-kit/Typography';
import imgProfile from "figma:asset/0bfe0202c22e63e63fb6d28211ff2c051c888d2f.png";

export function Dashboard() {
  return (
    <div className="min-h-screen bg-[#050505] text-white">
      {/* Background Effects */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute bg-[rgba(255,215,0,0.05)] blur-[60px] right-[-72px] rounded-full size-[500px] top-[-102px]" />
        <div className="absolute bg-[rgba(30,58,138,0.1)] blur-[60px] bottom-[-102px] left-[-72px] rounded-full size-[600px]" />
      </div>

      {/* Header */}
      <header className="sticky top-0 z-50 backdrop-blur-md bg-[rgba(20,20,20,0.7)] border-b border-[rgba(255,255,255,0.08)]">
        <div className="px-6 py-4">
          <div className="flex items-center justify-between">
            {/* Left: Logo and Title */}
            <div className="flex items-center gap-3">
              <div className="size-10 rounded-xl bg-[#FFD700] flex items-center justify-center shadow-[0px_10px_15px_-3px_rgba(255,215,0,0.2)]">
                <Wallet className="size-5 text-black" />
              </div>
              <div>
                <h1 className="text-lg leading-7">
                  Nexus<span className="text-[#FFD700]">Bank</span>
                </h1>
                <p className="text-xs text-gray-400 leading-4">Enterprise Dashboard</p>
              </div>
            </div>
            
            {/* Center: AI Search Input */}
            <div className="flex-1 max-w-2xl mx-8">
              <div className="relative">
                <Input 
                  variant="glass"
                  placeholder="Ask Nexus AI: 'Transfer $500 to Marketing' or 'Analyze spending trends'..."
                  leftIcon={<Sparkles className="size-4 text-[#FFD700]" />}
                  className="w-full"
                />
              </div>
            </div>
            
            {/* Right: Action Buttons and Avatar */}
            <div className="flex items-center gap-3">
              <Button variant="secondary" size="sm">
                <ArrowDownToLine className="size-4" />
                Deposit
              </Button>
              <Button variant="secondary" size="sm">
                <ArrowUpFromLine className="size-4" />
                Withdraw
              </Button>
              <Button variant="primary" size="sm">
                <Plus className="size-4" />
                New Transfer
              </Button>
              <div className="ml-2">
                <Avatar 
                  src={imgProfile}
                  fallback="JD"
                  status="online"
                  size="md"
                />
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="relative px-6 py-8">
        <div className="max-w-7xl mx-auto">
          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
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
                label: 'Next payment: Apr 14'
              }}
              icon={<CreditCard className="size-4" />}
              glowColor="purple"
            />
          </div>

          {/* Portfolio Allocation Section */}
          <div className="mb-8">
            <div className="flex items-center justify-between mb-4">
              <Heading as="h2">Portfolio Allocation</Heading>
              <IconButton variant="ghost" size="sm">
                <Search className="size-4" />
              </IconButton>
            </div>
            
            <div className="bg-[rgba(18,18,18,0.5)] backdrop-blur-md rounded-2xl border border-[rgba(255,255,255,0.05)] p-8 shadow-[0px_4px_20px_0px_rgba(0,0,0,0.2)]">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                  <Text variant="label" className="mb-4">Asset Distribution</Text>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="size-3 rounded-full bg-[#FFD700]" />
                        <Text>Stocks</Text>
                      </div>
                      <Text>45%</Text>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="size-3 rounded-full bg-blue-400" />
                        <Text>Bonds</Text>
                      </div>
                      <Text>30%</Text>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="size-3 rounded-full bg-purple-400" />
                        <Text>Real Estate</Text>
                      </div>
                      <Text>15%</Text>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="size-3 rounded-full bg-green-400" />
                        <Text>Cash</Text>
                      </div>
                      <Text>10%</Text>
                    </div>
                  </div>
                </div>
                
                <div>
                  <Text variant="label" className="mb-4">Recent Activity</Text>
                  <div className="space-y-4">
                    <div className="flex items-start justify-between">
                      <div>
                        <Text>Payment received from Acme Corp</Text>
                        <Text variant="muted" className="text-sm mt-1">Today, 2:45 PM</Text>
                      </div>
                      <Text className="text-green-400">+$2,450.00</Text>
                    </div>
                    <div className="flex items-start justify-between">
                      <div>
                        <Text>Monthly subscription - Cloud Services</Text>
                        <Text variant="muted" className="text-sm mt-1">Today, 10:30 AM</Text>
                      </div>
                      <Text className="text-red-400">-$199.00</Text>
                    </div>
                    <div className="flex items-start justify-between">
                      <div>
                        <Text>Transfer to Marketing Budget</Text>
                        <Text variant="muted" className="text-sm mt-1">Yesterday, 4:15 PM</Text>
                      </div>
                      <Text className="text-red-400">-$5,000.00</Text>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Quick Actions */}
          <div>
            <Heading as="h2" className="mb-4">Quick Actions</Heading>
            
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <button className="bg-[rgba(18,18,18,0.5)] backdrop-blur-md rounded-xl border border-[rgba(255,255,255,0.05)] p-6 text-left hover:bg-[rgba(18,18,18,0.7)] transition-colors">
                <div className="size-12 rounded-xl bg-[rgba(255,215,0,0.1)] flex items-center justify-center mb-4">
                  <Wallet className="size-6 text-[#FFD700]" />
                </div>
                <Heading as="h4" className="mb-2">Transfer Funds</Heading>
                <Text variant="muted" className="text-sm">Send money instantly</Text>
              </button>

              <button className="bg-[rgba(18,18,18,0.5)] backdrop-blur-md rounded-xl border border-[rgba(255,255,255,0.05)] p-6 text-left hover:bg-[rgba(18,18,18,0.7)] transition-colors">
                <div className="size-12 rounded-xl bg-[rgba(96,165,250,0.1)] flex items-center justify-center mb-4">
                  <CreditCard className="size-6 text-blue-400" />
                </div>
                <Heading as="h4" className="mb-2">Pay Bills</Heading>
                <Text variant="muted" className="text-sm">Manage payments</Text>
              </button>

              <button className="bg-[rgba(18,18,18,0.5)] backdrop-blur-md rounded-xl border border-[rgba(255,255,255,0.05)] p-6 text-left hover:bg-[rgba(18,18,18,0.7)] transition-colors">
                <div className="size-12 rounded-xl bg-[rgba(168,85,247,0.1)] flex items-center justify-center mb-4">
                  <TrendingDown className="size-6 text-purple-400" />
                </div>
                <Heading as="h4" className="mb-2">View Analytics</Heading>
                <Text variant="muted" className="text-sm">Track spending trends</Text>
              </button>

              <button className="bg-[rgba(18,18,18,0.5)] backdrop-blur-md rounded-xl border border-[rgba(255,255,255,0.05)] p-6 text-left hover:bg-[rgba(18,18,18,0.7)] transition-colors">
                <div className="size-12 rounded-xl bg-[rgba(74,222,128,0.1)] flex items-center justify-center mb-4">
                  <Sparkles className="size-6 text-green-400" />
                </div>
                <Heading as="h4" className="mb-2">AI Assistant</Heading>
                <Text variant="muted" className="text-sm">Get smart insights</Text>
              </button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
