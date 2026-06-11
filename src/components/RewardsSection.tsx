'use client';

interface Reward {
  id: string;
  title: string;
  points: number;
  icon: string;
  description: string;
}

export default function RewardsSection() {
  const rewards: Reward[] = [
    {
      id: '1',
      title: 'Cashback Bonus',
      points: 250,
      icon: '💰',
      description: 'Get 5% cashback on all payments',
    },
    {
      id: '2',
      title: 'Loyalty Points',
      points: 150,
      icon: '⭐',
      description: 'Earn 1 point per ₹1 spent',
    },
    {
      id: '3',
      title: 'Welcome Bonus',
      points: 500,
      icon: '🎁',
      description: 'Bonus for new members',
    },
    {
      id: '4',
      title: 'Birthday Surprise',
      points: 100,
      icon: '🎉',
      description: 'Special offer on your birthday',
    },
  ];

  const totalPoints = rewards.reduce((sum, reward) => sum + reward.points, 0);

  return (
    <div className="animate-fadeIn">
      <div className="bg-gradient-to-r from-orange-400 to-red-500 rounded-lg p-6 text-white mb-4">
        <p className="text-sm opacity-90 mb-2">💳 Total Reward Points</p>
        <h2 className="text-4xl font-bold animate-slideInRight">{totalPoints.toLocaleString()}</h2>
        <p className="text-xs opacity-75 mt-2">Redeem anytime for discounts & offers</p>
      </div>

      <div className="grid grid-cols-2 gap-3">
        {rewards.map((reward, index) => (
          <div
            key={reward.id}
            className="animate-slideInLeft p-4 bg-white border-2 border-orange-200 rounded-lg hover:shadow-lg hover:border-orange-500 transform transition-all hover:scale-105 cursor-pointer"
            style={{ animationDelay: `${index * 0.1}s` }}
          >
            <div className="text-3xl mb-2">{reward.icon}</div>
            <p className="font-bold text-sm text-gray-800">{reward.title}</p>
            <p className="text-xs text-gray-600 mt-1">{reward.description}</p>
            <p className="text-orange-500 font-bold mt-2">+{reward.points} pts</p>
          </div>
        ))}
      </div>
    </div>
  );
}
