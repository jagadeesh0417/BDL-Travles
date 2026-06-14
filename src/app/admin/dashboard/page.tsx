'use client';
import { motion } from 'framer-motion';
import { TrendingUp, Users, Star, Package, DollarSign, Calendar } from 'lucide-react';

const stats = [
  { label: 'Total Bookings', value: '1,234', icon: Calendar, change: '+12%', color: 'from-secondary to-blue-600' },
  { label: 'Active Users', value: '5,678', icon: Users, change: '+8%', color: 'from-emerald-500 to-green-600' },
  { label: 'Reviews', value: '892', icon: Star, change: '+15%', color: 'from-amber-500 to-orange-600' },
  { label: 'Revenue', value: '₹45.6L', icon: DollarSign, change: '+23%', color: 'from-purple-500 to-violet-600' },
];

const recentBookings = [
  { id: '#BDL001', name: 'Priya Sharma', destination: 'Goa', date: '2024-12-20', status: 'Confirmed', amount: '₹5,999' },
  { id: '#BDL002', name: 'Rahul Verma', destination: 'Hyderabad', date: '2024-12-22', status: 'Pending', amount: '₹2,999' },
  { id: '#BDL003', name: 'Ananya Patel', destination: 'Tirupati', date: '2024-12-25', status: 'Confirmed', amount: '₹1,999' },
  { id: '#BDL004', name: 'Vikram Singh', destination: 'Bangalore', date: '2024-12-28', status: 'Cancelled', amount: '₹3,499' },
  { id: '#BDL005', name: 'Neha Gupta', destination: 'Ooty', date: '2025-01-02', status: 'Confirmed', amount: '₹4,499' },
];

const chartData = {
  months: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
  values: [45, 52, 48, 70, 65, 80, 75, 90, 85, 95, 100, 120],
};

export default function Dashboard() {
  const maxValue = Math.max(...chartData.values);

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, i) => {
          const Icon = stat.icon;
          return (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="glass p-6 rounded-2xl hover:border-secondary/20 transition-all"
            >
              <div className="flex items-center justify-between mb-4">
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${stat.color} flex items-center justify-center`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>
                <span className="text-sm text-green-400 font-medium">{stat.change}</span>
              </div>
              <p className="text-3xl font-bold mb-1">{stat.value}</p>
              <p className="text-gray-400 text-sm">{stat.label}</p>
            </motion.div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="glass p-6 rounded-2xl"
        >
          <h3 className="text-lg font-semibold mb-6">Booking Analytics</h3>
          <div className="flex items-end gap-2 h-48">
            {chartData.values.map((value, i) => (
              <div key={i} className="flex-1 flex flex-col items-center gap-1">
                <motion.div
                  initial={{ height: 0 }}
                  animate={{ height: `${(value / maxValue) * 100}%` }}
                  transition={{ duration: 0.8, delay: i * 0.05 }}
                  className="w-full rounded-t-lg bg-gradient-to-t from-secondary to-secondary/50"
                />
                <span className="text-xs text-gray-500 mt-1">{chartData.months[i]}</span>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="glass p-6 rounded-2xl"
        >
          <h3 className="text-lg font-semibold mb-6">Recent Bookings</h3>
          <div className="space-y-3">
            {recentBookings.map((booking) => (
              <div
                key={booking.id}
                className="flex items-center justify-between p-3 rounded-xl bg-white/5 hover:bg-white/10 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <div>
                    <p className="font-medium text-sm">{booking.name}</p>
                    <p className="text-xs text-gray-400">{booking.destination} • {booking.date}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-medium text-sm">{booking.amount}</p>
                  <span
                    className={`text-xs px-2 py-0.5 rounded-full ${
                      booking.status === 'Confirmed'
                        ? 'bg-green-500/10 text-green-400'
                        : booking.status === 'Pending'
                        ? 'bg-amber-500/10 text-amber-400'
                        : 'bg-red-500/10 text-red-400'
                    }`}
                  >
                    {booking.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
