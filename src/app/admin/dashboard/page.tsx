'use client'

import { useState } from 'react'
import Link from 'next/link'
import Card from '@/components/ui/Card'
import Box from '@/components/ui/Box'
import Button from '@/components/ui/Button'

export default function DashboardPage() {
  const [activeTab, setActiveTab] = useState('overview')
  const [dateRange, setDateRange] = useState('week')

  // Sample data for charts and stats
  const stats = [
    { label: 'Total Revenue', value: '$45,231', change: '+20.1%', icon: '💰', trend: 'up' },
    { label: 'Active Users', value: '2,350', change: '+180', icon: '👥', trend: 'up' },
    { label: 'Projects', value: '12', change: '+2', icon: '📊', trend: 'up' },
    { label: 'Conversion Rate', value: '3.2%', change: '-0.5%', icon: '📈', trend: 'down' },
  ]

  const recentActivity = [
    { id: 1, user: 'John Doe', action: 'Purchased AI Agent Pro', time: '2 minutes ago', amount: '$299', status: 'completed' },
    { id: 2, user: 'Jane Smith', action: 'Signed up for newsletter', time: '15 minutes ago', amount: '-', status: 'pending' },
    { id: 3, user: 'Mike Johnson', action: 'Downloaded Web Suite', time: '1 hour ago', amount: '$199', status: 'completed' },
    { id: 4, user: 'Sarah Wilson', action: 'Requested consultation', time: '3 hours ago', amount: '-', status: 'pending' },
    { id: 5, user: 'Alex Brown', action: 'Purchased support package', time: '5 hours ago', amount: '$99', status: 'completed' },
  ]

  const projects = [
    { id: 1, name: 'AI Dashboard', progress: 75, status: 'In Progress', due: '2024-03-15', team: ['👤', '👤', '👤'] },
    { id: 2, name: 'E-commerce Site', progress: 45, status: 'In Progress', due: '2024-04-01', team: ['👤', '👤'] },
    { id: 3, name: 'Mobile App', progress: 90, status: 'Review', due: '2024-02-28', team: ['👤', '👤', '👤', '👤'] },
    { id: 4, name: 'API Integration', progress: 30, status: 'Planning', due: '2024-03-30', team: ['👤'] },
  ]

  const recentOrders = [
    { id: '#12345', customer: 'John Doe', product: 'AI Agent Pro', amount: '$299', status: 'Delivered', date: '2024-02-15' },
    { id: '#12346', customer: 'Jane Smith', product: 'Web Suite', amount: '$199', status: 'Processing', date: '2024-02-15' },
    { id: '#12347', customer: 'Mike Johnson', product: 'Consulting', amount: '$499', status: 'Pending', date: '2024-02-14' },
    { id: '#12348', customer: 'Sarah Wilson', product: 'Support', amount: '$99', status: 'Delivered', date: '2024-02-14' },
  ]

  const getStatusColor = (status: string) => {
    switch(status) {
      case 'completed': return 'text-green-400 bg-green-500/10'
      case 'pending': return 'text-yellow-400 bg-yellow-500/10'
      case 'Delivered': return 'text-green-400 bg-green-500/10'
      case 'Processing': return 'text-blue-400 bg-blue-500/10'
      case 'Pending': return 'text-yellow-400 bg-yellow-500/10'
      default: return 'text-gray-400 bg-gray-500/10'
    }
  }

  return (
    <div className="min-h-screen pt-20 pb-12">
      {/* Animated Background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl animate-float"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl animate-float animation-delay-2000"></div>
        <div className="absolute top-40 right-40 w-96 h-96 bg-pink-500/20 rounded-full blur-3xl animate-float animation-delay-4000"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
          <Box variant="gradient" size="full" rounded="lg" className="p-6 md:p-4" animate={true}>
            <h1 className="text-2xl sm:text-3xl font-bold">
              <span className="text-white">Welcome back, </span>
              <span className="bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
                Admin
              </span>
            </h1>
            <p className="text-gray-400 text-sm mt-1">Here's what's happening with your business today</p>
          </Box>

          {/* Date Range Selector */}
          <div className="flex gap-2">
            {['day', 'week', 'month', 'year'].map((range) => (
              <button
                key={range}
                onClick={() => setDateRange(range)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 capitalize ${
                  dateRange === range
                    ? 'bg-gradient-to-r from-blue-500 to-purple-500 text-white'
                    : 'bg-white/10 text-gray-400 hover:bg-white/20'
                }`}
              >
                {range}
              </button>
            ))}
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => (
            <Card key={index} className="p-6 hover:scale-105 transition-transform">
              <div className="flex items-center justify-between mb-2">
                <span className="text-3xl">{stat.icon}</span>
                <span className={`text-sm font-medium ${
                  stat.trend === 'up' ? 'text-green-400' : 'text-red-400'
                }`}>
                  {stat.change}
                </span>
              </div>
              <h3 className="text-2xl font-bold text-white mb-1">{stat.value}</h3>
              <p className="text-gray-400 text-sm">{stat.label}</p>
            </Card>
          ))}
        </div>

        {/* Tabs */}
        <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
          {['overview', 'analytics', 'projects', 'orders', 'customers'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-6 py-3 rounded-lg font-medium capitalize whitespace-nowrap transition-all duration-300 ${
                activeTab === tab
                  ? 'bg-gradient-to-r from-blue-500 to-purple-500 text-white'
                  : 'bg-white/10 text-gray-400 hover:bg-white/20'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Overview Tab Content */}
            {activeTab === 'overview' && (
              <>
                {/* Revenue Chart */}
                <Card className="p-6">
                  <div className="flex items-center justify-between mb-6">
                    <h2 className="text-lg font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                      Revenue Overview
                    </h2>
                    <div className="flex gap-2">
                      <span className="text-sm text-gray-400">Last 7 days</span>
                    </div>
                  </div>
                  
                  {/* Chart Placeholder */}
                  <div className="h-64 flex items-end justify-between gap-2">
                    {[65, 45, 75, 55, 85, 70, 95].map((height, i) => (
                      <div key={i} className="flex-1 flex flex-col items-center gap-2">
                        <div 
                          className="w-full bg-gradient-to-t from-blue-500 to-purple-500 rounded-t-lg transition-all duration-500 hover:from-pink-500 hover:to-purple-500"
                          style={{ height: `${height}px` }}
                        ></div>
                        <span className="text-xs text-gray-400">Day {i + 1}</span>
                      </div>
                    ))}
                  </div>
                </Card>

                {/* Recent Activity */}
                <Card className="p-6">
                  <h2 className="text-lg font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent mb-4">
                    Recent Activity
                  </h2>
                  <div className="space-y-4">
                    {recentActivity.map((activity) => (
                      <div key={activity.id} className="flex items-center justify-between p-3 bg-white/5 rounded-lg hover:bg-white/10 transition-colors">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-full flex items-center justify-center">
                            <span className="text-lg">👤</span>
                          </div>
                          <div>
                            <p className="text-white text-sm font-medium">{activity.user}</p>
                            <p className="text-gray-400 text-xs">{activity.action}</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="text-white text-sm">{activity.amount}</p>
                          <p className="text-gray-500 text-xs">{activity.time}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </Card>
              </>
            )}

            {/* Projects Tab Content */}
            {activeTab === 'projects' && (
              <Card className="p-6">
                <h2 className="text-lg font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent mb-4">
                  Active Projects
                </h2>
                <div className="space-y-6">
                  {projects.map((project) => (
                    <div key={project.id} className="p-4 bg-white/5 rounded-lg">
                      <div className="flex items-center justify-between mb-3">
                        <h3 className="text-white font-semibold">{project.name}</h3>
                        <span className={`text-xs px-2 py-1 rounded-full ${
                          project.status === 'In Progress' ? 'bg-blue-500/20 text-blue-400' :
                          project.status === 'Review' ? 'bg-yellow-500/20 text-yellow-400' :
                          'bg-gray-500/20 text-gray-400'
                        }`}>
                          {project.status}
                        </span>
                      </div>
                      
                      <div className="mb-3">
                        <div className="flex justify-between text-sm mb-1">
                          <span className="text-gray-400">Progress</span>
                          <span className="text-white">{project.progress}%</span>
                        </div>
                        <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                          <div 
                            className="h-full bg-gradient-to-r from-blue-500 to-purple-500 rounded-full"
                            style={{ width: `${project.progress}%` }}
                          ></div>
                        </div>
                      </div>
                      
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-gray-400">Due: {project.due}</span>
                        <div className="flex gap-1">
                          {project.team.map((member, i) => (
                            <span key={i} className="text-lg">{member}</span>
                          ))}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </Card>
            )}

            {/* Orders Tab Content */}
            {activeTab === 'orders' && (
              <Card className="p-6">
                <h2 className="text-lg font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent mb-4">
                  Recent Orders
                </h2>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="text-left text-gray-400 text-sm border-b border-white/10">
                        <th className="pb-3">Order ID</th>
                        <th className="pb-3">Customer</th>
                        <th className="pb-3">Product</th>
                        <th className="pb-3">Amount</th>
                        <th className="pb-3">Status</th>
                        <th className="pb-3">Date</th>
                      </tr>
                    </thead>
                    <tbody>
                      {recentOrders.map((order) => (
                        <tr key={order.id} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                          <td className="py-3 text-white text-sm">{order.id}</td>
                          <td className="py-3 text-gray-300 text-sm">{order.customer}</td>
                          <td className="py-3 text-gray-300 text-sm">{order.product}</td>
                          <td className="py-3 text-white text-sm">{order.amount}</td>
                          <td className="py-3">
                            <span className={`text-xs px-2 py-1 rounded-full ${getStatusColor(order.status)}`}>
                              {order.status}
                            </span>
                          </td>
                          <td className="py-3 text-gray-400 text-sm">{order.date}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </Card>
            )}
          </div>

          {/* Right Column - Sidebar */}
          <div className="space-y-8">
            {/* Quick Actions */}
            <Card className="p-6">
              <h2 className="text-lg font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent mb-4">
                Quick Actions
              </h2>
              <div className="space-y-3">
                <Button href="/products/new" variant="primary" size="md" className="w-full">
                  ➕ Add New Product
                </Button>
                <Button href="/projects/new" variant="secondary" size="md" className="w-full">
                  📊 Create Project
                </Button>
                <Button href="/users/invite" variant="secondary" size="md" className="w-full">
                  👥 Invite User
                </Button>
                <Button href="/reports" variant="secondary" size="md" className="w-full">
                  📈 Generate Report
                </Button>
              </div>
            </Card>

            {/* Pending Tasks */}
            <Card className="p-6">
              <h2 className="text-lg font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent mb-4">
                Pending Tasks
              </h2>
              <div className="space-y-3">
                {[
                  { task: 'Review new orders', count: 3, priority: 'high' },
                  { task: 'Update inventory', count: 1, priority: 'medium' },
                  { task: 'Respond to messages', count: 5, priority: 'high' },
                  { task: 'Backup database', count: 1, priority: 'low' },
                ].map((task, index) => (
                  <div key={index} className="flex items-center justify-between p-3 bg-white/5 rounded-lg">
                    <span className="text-gray-300 text-sm">{task.task}</span>
                    <div className="flex items-center gap-2">
                      <span className={`text-xs px-2 py-1 rounded-full ${
                        task.priority === 'high' ? 'bg-red-500/20 text-red-400' :
                        task.priority === 'medium' ? 'bg-yellow-500/20 text-yellow-400' :
                        'bg-green-500/20 text-green-400'
                      }`}>
                        {task.count}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </Card>

            {/* System Status */}
            <Card className="p-6">
              <h2 className="text-lg font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent mb-4">
                System Status
              </h2>
              <div className="space-y-3">
                {[
                  { name: 'Server Load', value: '45%', status: 'good' },
                  { name: 'Database', value: 'Connected', status: 'good' },
                  { name: 'API Response', value: '120ms', status: 'good' },
                  { name: 'Storage', value: '67% used', status: 'warning' },
                ].map((item, index) => (
                  <div key={index} className="flex items-center justify-between p-2">
                    <span className="text-gray-400 text-sm">{item.name}</span>
                    <div className="flex items-center gap-2">
                      <span className="text-white text-sm">{item.value}</span>
                      <span className={`w-2 h-2 rounded-full ${
                        item.status === 'good' ? 'bg-green-400' : 'bg-yellow-400'
                      }`}></span>
                    </div>
                  </div>
                ))}
              </div>
            </Card>

            {/* Recent Users */}
            <Card className="p-6">
              <h2 className="text-lg font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent mb-4">
                Recent Users
              </h2>
              <div className="space-y-3">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className="flex items-center gap-3 p-2 hover:bg-white/5 rounded-lg transition-colors">
                    <div className="w-8 h-8 bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-full flex items-center justify-center">
                      <span className="text-sm">👤</span>
                    </div>
                    <div className="flex-1">
                      <p className="text-white text-sm font-medium">User {i}</p>
                      <p className="text-gray-400 text-xs">Joined {i} days ago</p>
                    </div>
                    <span className="text-xs text-green-400">Active</span>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}