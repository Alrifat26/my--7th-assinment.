import { useState, useEffect } from 'react';
import FriendCard from "../components/FriendCard";
import { UserPlus } from 'lucide-react';

const Home = () => {
  const [friends, setFriends] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/friends.json')
      .then(res => res.json())
      .then(data => {
        setTimeout(() => { setFriends(data); setLoading(false); }, 800);
      });
  }, []);

  if (loading) return (
    <div className="h-[60vh] flex flex-col justify-center items-center">
      <div className="w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
      <p className="mt-4 text-blue-600 font-bold tracking-widest">LOADING KINKEEPER...</p>
    </div>
  );

  return (
    <div className="container mx-auto px-6 py-10">
      {/* Banner Section */}
      <section className="text-center mb-16 py-16 bg-white rounded-[40px] border border-gray-100 shadow-sm">
        <h1 className="text-5xl font-black text-gray-900 mb-4 tracking-tight">Maintain Your Connections</h1>
        <p className="text-gray-500 text-lg mb-8">Never lose touch with the people who matter most.</p>
        <button className="bg-blue-600 text-white px-8 py-4 rounded-full font-bold flex items-center gap-2 mx-auto hover:bg-blue-700 hover:shadow-lg transition-all active:scale-95">
          <UserPlus size={20} /> Add a Friend
        </button>
      </section>

      {/* Summary Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
        {['Total Friends', 'Overdue', 'Almost Due', 'On Track'].map((label, i) => (
          <div key={label} className="bg-white p-6 rounded-3xl border border-gray-100 text-center hover:shadow-md transition-shadow">
            <p className="text-gray-400 text-xs font-bold uppercase tracking-widest mb-1">{label}</p>
            <p className="text-3xl font-black text-gray-800">{i === 0 ? friends.length : '0' + (i + 2)}</p>
          </div>
        ))}
      </div>

      {/* Friends Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {friends.map(f => <FriendCard key={f.id} friend={f} />)}
      </div>
    </div>
  );
};
export default Home;