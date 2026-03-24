import React from 'react';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { TrendingUp, Users, Activity, DollarSign } from 'lucide-react';

const AnalyticsPage: React.FC = () => {
  const patientGrowthData = [
    { month: 'Jan', patients: 120, newPatients: 20 },
    { month: 'Feb', patients: 145, newPatients: 25 },
    { month: 'Mar', patients: 178, newPatients: 33 },
    { month: 'Apr', patients: 210, newPatients: 32 },
    { month: 'May', patients: 245, newPatients: 35 },
    { month: 'Jun', patients: 289, newPatients: 44 }
  ];

  const revenueData = [
    { month: 'Jan', revenue: 12000 },
    { month: 'Feb', revenue: 15000 },
    { month: 'Mar', revenue: 18000 },
    { month: 'Apr', revenue: 22000 },
    { month: 'May', revenue: 25000 },
    { month: 'Jun', revenue: 29000 }
  ];

  const patientConditionsData = [
    { name: 'Hypertension', value: 35, color: '#3b82f6' },
    { name: 'Diabetes', value: 25, color: '#10b981' },
    { name: 'Heart Disease', value: 20, color: '#ef4444' },
    { name: 'Asthma', value: 15, color: '#f59e0b' },
    { name: 'Other', value: 5, color: '#8b5cf6' }
  ];

  const stats = [
    {
      title: 'Total Revenue',
      value: '$121,000',
      change: '+18%',
      icon: DollarSign,
      color: 'bg-green-500'
    },
    {
      title: 'Patient Growth',
      value: '+140%',
      change: '+25%',
      icon: TrendingUp,
      color: 'bg-blue-500'
    },
    {
      title: 'Active Patients',
      value: '289',
      change: '+12%',
      icon: Users,
      color: 'bg-purple-500'
    },
    {
      title: 'Engagement Rate',
      value: '87%',
      change: '+5%',
      icon: Activity,
      color: 'bg-yellow-500'
    }
  ];

  return (
    <div className="p-6">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Analytics</h1>
        <p className="text-gray-600 mt-2">Track your healthcare platform performance</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat, index) => (
          <div key={index} className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">{stat.title}</p>
                <p className="text-2xl font-bold text-gray-900 mt-1">{stat.value}</p>
                <p className="text-sm text-green-600 mt-1">{stat.change}</p>
              </div>
              <div className={`${stat.color} p-3 rounded-full`}>
                <stat.icon className="h-6 w-6 text-white" />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        {/* Patient Growth Chart */}
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Patient Growth</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={patientGrowthData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Line type="monotone" dataKey="patients" stroke="#3b82f6" strokeWidth={2} />
              <Line type="monotone" dataKey="newPatients" stroke="#10b981" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Revenue Chart */}
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Revenue Trend</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={revenueData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="revenue" fill="#8b5cf6" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Patient Conditions Distribution */}
      <div className="bg-white rounded-lg shadow p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Patient Conditions Distribution</h3>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={patientConditionsData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
              >
                {patientConditionsData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
          <div className="space-y-3">
            {patientConditionsData.map((condition, index) => (
              <div key={index} className="flex items-center justify-between">
                <div className="flex items-center">
                  <div
                    className="w-4 h-4 rounded-full mr-3"
                    style={{ backgroundColor: condition.color }}
                  />
                  <span className="text-sm font-medium text-gray-700">{condition.name}</span>
                </div>
                <span className="text-sm text-gray-600">{condition.value}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AnalyticsPage;
