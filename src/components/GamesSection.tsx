'use client';

import { useState } from 'react';
import { useNotifications } from './NotificationSystem';

interface Game {
  id: string;
  name: string;
  icon: string;
  description: string;
  reward: number;
  color: string;
}

export default function GamesSection() {
  const [playingGame, setPlayingGame] = useState<string | null>(null);
  const [gameScore, setGameScore] = useState(0);
  const { addNotification } = useNotifications();

  const games: Game[] = [
    {
      id: '1',
      name: 'Lucky Spin',
      icon: '🎡',
      description: 'Spin and win prizes',
      reward: 100,
      color: 'from-pink-400 to-rose-500',
    },
    {
      id: '2',
      name: 'Tap Master',
      icon: '👆',
      description: 'Tap as fast as you can',
      reward: 150,
      color: 'from-blue-400 to-cyan-500',
    },
    {
      id: '3',
      name: 'Scratch Card',
      icon: '🎫',
      description: 'Scratch & reveal rewards',
      reward: 200,
      color: 'from-yellow-400 to-orange-500',
    },
    {
      id: '4',
      name: 'Daily Quiz',
      icon: '❓',
      description: 'Answer questions daily',
      reward: 50,
      color: 'from-purple-400 to-indigo-500',
    },
  ];

  const playGame = (gameId: string) => {
    console.log('starting game', gameId);
    setPlayingGame(gameId);
    // score generation happens when user triggers the action
    // eslint-disable-next-line react-hooks/purity
    setGameScore(Math.floor(Math.random() * 500) + 100);
  };

  const [submitting, setSubmitting] = useState(false);

  const closeGame = async () => {
    // send result to backend if we have a score
    if (playingGame && gameScore > 0) {
      setSubmitting(true);
      try {
        const res = await fetch('/api/games', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ gameId: playingGame, score: gameScore }),
        });
        const data = await res.json();
        console.log('score submitted:', data);
        if (data.reward) {
          addNotification({
            type: 'success',
            title: 'Game Complete',
            message: `You earned ${data.reward} coins!`,
            duration: 4000,
          });
        }
      } catch (err) {
        console.error('failed to submit game score', err);
        addNotification({
          type: 'error',
          title: 'Error',
          message: 'Could not save your game result.',
          duration: 4000,
        });
      }
      setSubmitting(false);
    }

    setPlayingGame(null);
    setGameScore(0);
  };

  if (playingGame) {
    const game = games.find((g) => g.id === playingGame);
    return (
      <div className="animate-fadeIn fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
        <div className="bg-white rounded-lg p-8 max-w-md w-full mx-4 animate-slideInUp">
          <div className="text-6xl text-center mb-4">{game?.icon}</div>
          <h2 className="text-2xl font-bold text-center mb-2">{game?.name}</h2>
          <p className="text-center text-gray-600 mb-6">Playing...</p>

          <div className="bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-lg p-6 text-center mb-6">
            <p className="text-sm opacity-90">Your Score</p>
            <p className="text-5xl font-bold animate-bounce">{gameScore}</p>
          </div>

          <div className="bg-yellow-50 border-2 border-yellow-400 rounded-lg p-4 text-center mb-6">
            <p className="text-sm text-gray-600">You won</p>
            <p className="text-3xl font-bold text-yellow-600">+{Math.floor(gameScore / 2)} 🪙</p>
          </div>

          <button
            onClick={closeGame}
            disabled={submitting}
            className="w-full px-4 py-3 bg-gradient-to-r from-blue-500 to-blue-600 text-white font-bold rounded-lg hover:scale-105 transform transition-all disabled:opacity-50"
          >
            {submitting ? 'Submitting...' : 'Claim & Continue'}
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="animate-fadeIn">
      <h3 className="text-xl font-bold mb-4 text-gray-800">🎮 Games & Earn</h3>
      <div className="grid grid-cols-2 gap-3">
        {games.map((game, index) => (
          <div
            key={game.id}
            className={`animate-slideInLeft p-4 bg-gradient-to-br ${game.color} text-white rounded-lg hover:shadow-lg transform transition-all hover:scale-105 cursor-pointer`}
            style={{ animationDelay: `${index * 0.1}s` }}
            onClick={() => playGame(game.id)}
          >
            <div className="text-4xl mb-2">{game.icon}</div>
            <p className="font-bold text-sm">{game.name}</p>
            <p className="text-xs opacity-90 mt-1">{game.description}</p>
            <p className="text-xs opacity-75 mt-2">Win up to {game.reward} 🪙</p>
          </div>
        ))}
      </div>
    </div>
  );
}
