import { useState, useEffect } from 'react';
import { Phone, MessageSquare, Video } from 'lucide-react';

const Timeline = () => {
  const [data, setData] = useState([]);
  const [filter, setFilter] = useState('All');

  useEffect(() => {
    const history = JSON.parse(localStorage.getItem('timeline') || '[]');
    setData(history);
  }, []);

  const filteredData = filter === 'All' ? data : data.filter(i => i.type === filter);

  return (
    <div className="container mx-auto px-4 py-10 max-w-2xl">
      <h1 className="text-3xl font-bold mb-8">Timeline</h1>
      
      {/* Filter Buttons */}
      <div className="flex gap-4 mb-10">
        {['All', 'Call', 'Text', 'Video'].map(f => (
          <button 
            key={f}
            onClick={() => setFilter(f)}
            className={`px-6 py-2 rounded-full border transition ${filter === f ? 'bg-blue-600 text-white border-blue-600' : 'bg-white text-gray-600 hover:bg-gray-100'}`}
          >
            {f}
          </button>
        ))}
      </div>

      {/* Timeline List */}
      <div className="space-y-6">
        {filteredData.map(item => (
          <div key={item.id} className="flex items-center gap-6 p-5 bg-white rounded-xl border shadow-sm">
            <div className={`p-3 rounded-full ${item.type === 'Call' ? 'bg-blue-100 text-blue-600' : item.type === 'Text' ? 'bg-green-100 text-green-600' : 'bg-purple-100 text-purple-600'}`}>
              {item.type === 'Call' ? <Phone /> : item.type === 'Text' ? <MessageSquare /> : <Video />}
            </div>
            <div>
              <h4 className="font-bold text-lg">{item.type} with {item.friendName}</h4>
              <p className="text-sm text-gray-500">{item.date}</p>
            </div>
          </div>
        ))}
        {filteredData.length === 0 && <p className="text-center text-gray-400 py-10">No interactions logged yet.</p>}
      </div>
    </div>
  );
};
export default Timeline;