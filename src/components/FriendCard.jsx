import { useNavigate } from 'react-router-dom';

const FriendCard = ({ friend }) => {
  const navigate = useNavigate();

  const statusColor = {
    'overdue': 'bg-red-100 text-red-600',
    'almost due': 'bg-yellow-100 text-yellow-600',
    'on-track': 'bg-green-100 text-green-600'
  };

  return (
    <div 
      onClick={() => navigate(`/friend/${friend.id}`)}
      className="bg-white border rounded-3xl p-6 shadow-sm hover:shadow-xl transition-all cursor-pointer group"
    >
      <img src={friend.picture} alt={friend.name} className="w-24 h-24 rounded-full mb-4 border-4 border-blue-50" />
      <h3 className="text-xl font-bold group-hover:text-blue-600 transition">{friend.name}</h3>
      <p className="text-gray-400 text-sm mb-4">Last contact: {friend.days_since_contact} days ago</p>
      
      <div className="flex flex-wrap gap-2 mb-6">
        {friend.tags.map(tag => (
          <span key={tag} className="px-3 py-1 bg-gray-50 text-gray-500 text-xs rounded-full border">#{tag}</span>
        ))}
      </div>
      
      <div className={`text-center py-2 rounded-xl font-bold text-xs uppercase ${statusColor[friend.status]}`}>
        {friend.status}
      </div>
    </div>
  );
};
export default FriendCard;