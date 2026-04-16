import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';
import { useState, useEffect } from 'react';

const Stats = () => {
  const [data, setData] = useState([]);

  useEffect(() => {
    // LocalStorage থেকে হিস্ট্রি নিয়ে আসা
    const history = JSON.parse(localStorage.getItem('timeline') || '[]');
    
    // ডেটা প্রসেস করা (কতটি Call, Text, Video হয়েছে)
    const counts = {
      Call: history.filter(i => i.type === 'Call').length,
      Text: history.filter(i => i.type === 'Text').length,
      Video: history.filter(i => i.type === 'Video').length,
    };

    const chartData = [
      { name: 'Call', value: counts.Call, color: '#3B82F6' },
      { name: 'Text', value: counts.Text, color: '#10B981' },
      { name: 'Video', value: counts.Video, color: '#8B5CF6' },
    ];
    setData(chartData);
  }, []);

  return (
    <div className="container mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold mb-8">Friendship Analytics</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 bg-white p-8 rounded-3xl border shadow-sm items-center">
        {/* Pie Chart Section */}
        <div className="h-80 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={data}
                innerRadius={70}
                outerRadius={100}
                paddingAngle={5}
                dataKey="value"
              >
                {data.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Info Cards Section */}
        <div className="space-y-4">
          <h2 className="text-xl font-semibold mb-4">Activity Summary</h2>
          {data.map((item) => (
            <div key={item.name} className="flex justify-between items-center p-5 bg-gray-50 rounded-2xl border">
              <div className="flex items-center gap-3">
                <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }}></div>
                <span className="font-medium text-gray-700">{item.name}s</span>
              </div>
              <span className="text-2xl font-bold" style={{ color: item.color }}>{item.value}</span>
            </div>
          ))}
          {data.every(d => d.value === 0) && (
            <p className="text-sm text-gray-400 italic text-center">No data to display. Start logging activities!</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default Stats;