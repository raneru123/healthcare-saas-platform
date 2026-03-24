import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Activity, Users, TrendingUp, Calendar, DollarSign, AlertCircle } from 'lucide-react';

const DashboardPage: React.FC = () => {
  const navigate = useNavigate();
  const stats = [
    {
      title: 'Total Patients',
      value: '1,234',
      change: '+12%',
      icon: Users,
      color: 'bg-blue-500'
    },
    {
      title: 'Active Patients',
      value: '892',
      change: '+8%',
      icon: Activity,
      color: 'bg-green-500'
    },
    {
      title: 'Critical Cases',
      value: '23',
      change: '-2%',
      icon: AlertCircle,
      color: 'bg-red-500'
    },
    {
      title: 'Revenue',
      value: '$45,678',
      change: '+15%',
      icon: DollarSign,
      color: 'bg-yellow-500'
    }
  ];

  const recentActivities = [
    { id: 1, patient: 'John Doe', action: 'Completed checkup', time: '2 hours ago' },
    { id: 2, patient: 'Jane Smith', action: 'Lab results available', time: '3 hours ago' },
    { id: 3, patient: 'Robert Johnson', action: 'Appointment scheduled', time: '5 hours ago' },
    { id: 4, patient: 'Emily Davis', action: 'Prescription updated', time: '6 hours ago' }
  ];

  return (
    <div className="p-6">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-gray-600 mt-2">Welcome to your healthcare platform</p>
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

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Activities */}
        <div className="bg-white rounded-lg shadow">
          <div className="px-6 py-4 border-b border-gray-200">
            <h2 className="text-lg font-semibold text-gray-900">Recent Activities</h2>
          </div>
          <div className="p-6">
            <div className="space-y-4">
              {recentActivities.map((activity) => (
                <div key={activity.id} className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-900">{activity.patient}</p>
                    <p className="text-sm text-gray-600">{activity.action}</p>
                  </div>
                  <span className="text-xs text-gray-500">{activity.time}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="bg-white rounded-lg shadow">
          <div className="px-6 py-4 border-b border-gray-200">
            <h2 className="text-lg font-semibold text-gray-900">Quick Actions</h2>
          </div>
          <div className="p-6">
            <div className="grid grid-cols-2 gap-4">
              <button 
                onClick={() => navigate('/patients')}
                className="flex items-center justify-center px-4 py-3 bg-blue-50 text-blue-700 rounded-lg hover:bg-blue-100 transition-colors"
              >
                <Users className="h-5 w-5 mr-2" />
                Add Patient
              </button>
              <button 
                onClick={() => alert('Schedule feature coming soon!')}
                className="flex items-center justify-center px-4 py-3 bg-green-50 text-green-700 rounded-lg hover:bg-green-100 transition-colors"
              >
                <Calendar className="h-5 w-5 mr-2" />
                Schedule
              </button>
              <button 
                onClick={() => navigate('/analytics')}
                className="flex items-center justify-center px-4 py-3 bg-yellow-50 text-yellow-700 rounded-lg hover:bg-yellow-100 transition-colors"
              >
                <TrendingUp className="h-5 w-5 mr-2" />
                Analytics
              </button>
              <button 
                onClick={() => alert('Reports feature coming soon!')}
                className="flex items-center justify-center px-4 py-3 bg-purple-50 text-purple-700 rounded-lg hover:bg-purple-100 transition-colors"
              >
                <Activity className="h-5 w-5 mr-2" />
                Reports
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;
