import { useParams } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { Phone, MessageSquare, Video, Clock, Archive, Trash2, Edit } from 'lucide-react';
import toast from 'react-hot-toast';

const FriendDetails = () => {
  const { id } = useParams();
  const [friend, setFriend] = useState(null);

  useEffect(() => {
    fetch('/friends.json').then(res => res.json()).then(data => {
      setFriend(data.find(f => f.id === parseInt(id)));
    });
  }, [id]);

  const handleInteraction = (type) => {
    const log = { 
      id: Date.now(), 
      friendName: friend.name, 
      type, 
      date: new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }) 
    };
    const history = JSON.parse(localStorage.getItem('timeline') || '[]');
    localStorage.setItem('timeline', JSON.stringify([log, ...history]));
    toast.success(`${type} interaction logged!`, { icon: '✅', style: { borderRadius: '10px', background: '#333', color: '#fff' } });
  };

  if (!friend) return <div className="text-center py-20 font-bold text-gray-400">Loading friend data...</div>;

  return (
    <div className="container mx-auto px-6 py-10 grid grid-cols-1 lg:grid-cols-3 gap-10">
      {/* Left Column */}
      <div className="bg-white p-8 rounded-[40px] shadow-sm border border-gray-100 text-center h-fit">
        <img src={friend.picture} className="w-32 h-32 rounded-full mx-auto border-4 border-blue-50 mb-4 object-cover" alt="" />
        <h2 className="text-3xl font-black text-gray-900">{friend.name}</h2>
        <p className="text-red-500 font-black uppercase text-xs tracking-widest mt-2 mb-4 px-4 py-1 bg-red-50 w-fit mx-auto rounded-full italic">{friend.status}</p>
        <p className="text-gray-500 italic mb-8 px-4">"{friend.bio}"</p>
        <div className="space-y-3">
          <button className="w-full py-4 bg-yellow-50 text-yellow-700 rounded-2xl font-bold flex justify-center gap-2 hover:bg-yellow-100 transition"><Clock size={18}/> Snooze 2 Weeks</button>
          <button className="w-full py-4 bg-gray-50 text-gray-700 rounded-2xl font-bold flex justify-center gap-2 hover:bg-gray-100 transition"><Archive size={18}/> Archive Friend</button>
          <button className="w-full py-4 bg-red-50 text-red-600 rounded-2xl font-bold flex justify-center gap-2 hover:bg-red-100 transition"><Trash2 size={18}/> Delete</button>
        </div>
      </div>

      {/* Right Column */}
      <div className="lg:col-span-2 space-y-8">
        <div className="grid grid-cols-3 gap-6">
          <div className="bg-blue-600 text-white p-8 rounded-[32px] shadow-lg shadow-blue-200">
            <p className="text-xs font-bold opacity-70 uppercase mb-2">Days Since</p>
            <p className="text-4xl font-black">{friend.days_since_contact}</p>
          </div>
          <div className="bg-white p-8 rounded-[32px] border border-gray-100 shadow-sm">
            <p className="text-xs font-bold text-gray-400 uppercase mb-2">Goal</p>
            <p className="text-4xl font-black text-gray-800">{friend.goal}d</p>
          </div>
          <div className="bg-white p-8 rounded-[32px] border border-gray-100 shadow-sm">
            <p className="text-xs font-bold text-gray-400 uppercase mb-2">Next Due</p>
            <p className="text-xl font-black text-gray-800">{friend.next_due_date}</p>
          </div>
        </div>

        <div className="bg-white p-8 rounded-[32px] border border-gray-100 shadow-sm flex justify-between items-center">
          <div>
            <h3 className="font-black text-gray-800">Relationship Goal</h3>
            <p className="text-gray-400 text-sm">Contact every {friend.goal} days</p>
          </div>
          <button className="p-3 bg-blue-50 text-blue-600 rounded-xl hover:bg-blue-600 hover:text-white transition-all"><Edit size={20}/></button>
        </div>

        <div className="bg-white p-10 rounded-[40px] border border-gray-100 shadow-sm text-center">
          <h3 className="text-2xl font-black text-gray-800 mb-10">Quick Check-In</h3>
          <div className="grid grid-cols-3 gap-4">
            <button onClick={() => handleInteraction('Call')} className="flex flex-col items-center gap-3 group">
              <div className="p-8 bg-blue-50 text-blue-600 rounded-[30px] group-hover:bg-blue-600 group-hover:text-white group-hover:shadow-xl group-hover:shadow-blue-100 transition-all duration-300">
                <Phone size={36}/>
              </div>
              <span className="font-black text-gray-700">Call</span>
            </button>
            <button onClick={() => handleInteraction('Text')} className="flex flex-col items-center gap-3 group">
              <div className="p-8 bg-green-50 text-green-600 rounded-[30px] group-hover:bg-green-600 group-hover:text-white group-hover:shadow-xl group-hover:shadow-green-100 transition-all duration-300">
                <MessageSquare size={36}/>
              </div>
              <span className="font-black text-gray-700">Text</span>
            </button>
            <button onClick={() => handleInteraction('Video')} className="flex flex-col items-center gap-3 group">
              <div className="p-8 bg-purple-50 text-purple-600 rounded-[30px] group-hover:bg-purple-600 group-hover:text-white group-hover:shadow-xl group-hover:shadow-purple-100 transition-all duration-300">
                <Video size={36}/>
              </div>
              <span className="font-black text-gray-700">Video</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
export default FriendDetails;