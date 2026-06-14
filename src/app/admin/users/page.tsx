'use client';
import { Mail, Phone, Calendar, MoreHorizontal } from 'lucide-react';

const users = [
  { id: 1, name: 'Priya Sharma', email: 'priya@email.com', phone: '+91 9876543210', joined: '2024-01-15', bookings: 12 },
  { id: 2, name: 'Rahul Verma', email: 'rahul@email.com', phone: '+91 9876543211', joined: '2024-03-20', bookings: 8 },
  { id: 3, name: 'Ananya Patel', email: 'ananya@email.com', phone: '+91 9876543212', joined: '2024-06-10', bookings: 5 },
  { id: 4, name: 'Vikram Singh', email: 'vikram@email.com', phone: '+91 9876543213', joined: '2024-08-05', bookings: 15 },
  { id: 5, name: 'Neha Gupta', email: 'neha@email.com', phone: '+91 9876543214', joined: '2024-09-18', bookings: 3 },
];

export default function AdminUsers() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold">User Management</h2>
      </div>

      <div className="glass rounded-2xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-white/5">
                <th className="text-left p-4 text-sm text-gray-400 font-medium">User</th>
                <th className="text-left p-4 text-sm text-gray-400 font-medium">Contact</th>
                <th className="text-left p-4 text-sm text-gray-400 font-medium">Joined</th>
                <th className="text-left p-4 text-sm text-gray-400 font-medium">Bookings</th>
                <th className="text-left p-4 text-sm text-gray-400 font-medium">Status</th>
                <th className="text-right p-4 text-sm text-gray-400 font-medium">Actions</th>
              </tr>
            </thead>
            <tbody>
              {users.map((user) => (
                <tr key={user.id} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                  <td className="p-4">
                    <span className="font-medium">{user.name}</span>
                  </td>
                  <td className="p-4">
                    <div className="flex flex-col gap-1">
                      <span className="text-sm text-gray-300 flex items-center gap-1">
                        <Mail className="w-3 h-3" /> {user.email}
                      </span>
                      <span className="text-sm text-gray-400 flex items-center gap-1">
                        <Phone className="w-3 h-3" /> {user.phone}
                      </span>
                    </div>
                  </td>
                  <td className="p-4 text-sm text-gray-300">{user.joined}</td>
                  <td className="p-4">{user.bookings}</td>
                  <td className="p-4">
                    <span className="text-xs bg-green-500/10 text-green-400 px-3 py-1 rounded-full">
                      Active
                    </span>
                  </td>
                  <td className="p-4 text-right">
                    <button className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center hover:bg-white/10 transition-colors">
                      <MoreHorizontal className="w-4 h-4 text-gray-400" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
