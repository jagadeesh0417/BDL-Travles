'use client';
import { useState } from 'react';
import { motion } from 'framer-motion';
import { Plus, Edit2, Trash2, MapPin } from 'lucide-react';
import { DESTINATIONS } from '@/lib/constants';

export default function AdminDestinations() {
  const [destinations, setDestinations] = useState(DESTINATIONS);
  const [editing, setEditing] = useState<number | null>(null);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold">Manage Destinations</h2>
        <button className="btn-primary text-sm flex items-center gap-2">
          <Plus className="w-4 h-4" />
          Add Destination
        </button>
      </div>

      <div className="glass rounded-2xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-white/5">
                <th className="text-left p-4 text-sm text-gray-400 font-medium">Name</th>
                <th className="text-left p-4 text-sm text-gray-400 font-medium">Tag</th>
                <th className="text-left p-4 text-sm text-gray-400 font-medium">Price</th>
                <th className="text-left p-4 text-sm text-gray-400 font-medium">Status</th>
                <th className="text-right p-4 text-sm text-gray-400 font-medium">Actions</th>
              </tr>
            </thead>
            <tbody>
              {destinations.map((dest) => (
                <tr key={dest.id} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                  <td className="p-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg overflow-hidden">
                        <img src={dest.image} alt="" className="w-full h-full object-cover" />
                      </div>
                      <span className="font-medium">{dest.name}</span>
                    </div>
                  </td>
                  <td className="p-4">
                    <span className="text-xs bg-secondary/10 text-secondary px-3 py-1 rounded-full">
                      {dest.tag}
                    </span>
                  </td>
                  <td className="p-4 text-gray-300">{dest.price}</td>
                  <td className="p-4">
                    <span className="text-xs bg-green-500/10 text-green-400 px-3 py-1 rounded-full">Active</span>
                  </td>
                  <td className="p-4 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <button className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center hover:bg-secondary/20 transition-colors">
                        <Edit2 className="w-4 h-4 text-gray-400" />
                      </button>
                      <button className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center hover:bg-red-500/20 transition-colors">
                        <Trash2 className="w-4 h-4 text-red-400" />
                      </button>
                    </div>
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
