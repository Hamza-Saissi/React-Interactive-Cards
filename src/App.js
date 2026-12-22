import React, { useState } from 'react';
import { ThumbsUp, ThumbsDown, Send, Check } from 'lucide-react';

const initialCards = [
  { id: 1, title: 'Avis #1', initialVote: 'like' },
  { id: 2, title: 'Avis #2', initialVote: null },
  { id: 3, title: 'Avis #3', initialVote: 'dislike' },
];

function InteractiveCard({ title, initialVote }) {
  const [vote, setVote] = useState(initialVote);
  const [comment, setComment] = useState('');
  const [sent, setSent] = useState(false);

  const likes = vote === 'like' ? 1 : 0;
  const dislikes = vote === 'dislike' ? 1 : 0;

  const handleLike = () => {
    setVote(vote === 'like' ? null : 'like');
  };

  const handleDislike = () => {
    setVote(vote === 'dislike' ? null : 'dislike');
  };

  const handleSend = () => {
    if (!comment.trim()) return;
    setSent(true);
    setTimeout(() => {
      setSent(false);
      setComment('');
    }, 2000);
  };

  const statusBadge = {
    like: {
      label: 'Positif',
      className: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
    },
    dislike: {
      label: 'Négatif',
      className: 'bg-rose-500/10 text-rose-400 border-rose-500/20',
    },
    null: {
      label: 'En attente',
      className: 'bg-slate-800 text-slate-400 border-slate-700',
    },
  };

  const currentStatus = statusBadge[vote === null ? 'null' : vote];

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 flex flex-col gap-5 shadow-xl shadow-black/20 hover:border-slate-700 transition-all duration-300">
      <div className="flex items-center justify-between">
        <span className="text-sm font-medium text-slate-300 tracking-wide">
          {title}
        </span>
        <span
          className={`text-xs font-medium px-2.5 py-1 rounded-full border transition-colors duration-200 ${currentStatus.className}`}
        >
          {currentStatus.label}
        </span>
      </div>

      <div className="flex items-center gap-3">
        <button
          onClick={handleLike}
          className={`flex-1 flex items-center justify-center gap-2 py-2.5 px-3 rounded-full text-sm font-medium border transition-all duration-200 cursor-pointer ${
            vote === 'like'
              ? 'bg-emerald-500/15 border-emerald-500/40 text-emerald-400 shadow-lg shadow-emerald-500/10'
              : 'bg-slate-800/60 border-slate-700/60 text-slate-400 hover:text-slate-200 hover:bg-slate-800'
          }`}
        >
          <ThumbsUp className="w-4 h-4" />
          <span>J'aime</span>
          <span
            className={`ml-0.5 text-xs px-1.5 py-0.5 rounded-full ${
              vote === 'like'
                ? 'bg-emerald-500/20 text-emerald-300'
                : 'bg-slate-700/70 text-slate-400'
            }`}
          >
            {likes}
          </span>
        </button>

        <button
          onClick={handleDislike}
          className={`flex-1 flex items-center justify-center gap-2 py-2.5 px-3 rounded-full text-sm font-medium border transition-all duration-200 cursor-pointer ${
            vote === 'dislike'
              ? 'bg-rose-500/15 border-rose-500/40 text-rose-400 shadow-lg shadow-rose-500/10'
              : 'bg-slate-800/60 border-slate-700/60 text-slate-400 hover:text-slate-200 hover:bg-slate-800'
          }`}
        >
          <ThumbsDown className="w-4 h-4" />
          <span>N'aime pas</span>
          <span
            className={`ml-0.5 text-xs px-1.5 py-0.5 rounded-full ${
              vote === 'dislike'
                ? 'bg-rose-500/20 text-rose-300'
                : 'bg-slate-700/70 text-slate-400'
            }`}
          >
            {dislikes}
          </span>
        </button>
      </div>

      <div className="flex flex-col gap-3">
        <textarea
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          placeholder="Votre commentaire..."
          rows={3}
          className="w-full bg-slate-950/60 border border-slate-800 rounded-xl p-3 text-sm text-slate-200 placeholder-slate-500 resize-none focus:outline-none focus:border-slate-600 focus:ring-1 focus:ring-slate-600 transition-colors"
        />

        <div className="flex items-center justify-between pt-1">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-indigo-500 to-cyan-500 flex items-center justify-center text-xs font-semibold text-white shadow-inner">
              UA
            </div>
            <span className="text-sm font-medium text-slate-300">
              Utilisateur Actuel
            </span>
          </div>

          <button
            onClick={handleSend}
            disabled={!comment.trim() && !sent}
            className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-medium transition-all duration-200 cursor-pointer ${
              sent
                ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                : comment.trim()
                ? 'bg-slate-100 text-slate-900 hover:bg-white'
                : 'bg-slate-800 text-slate-500 cursor-not-allowed'
            }`}
          >
            {sent ? (
              <>
                <Check className="w-3.5 h-3.5" />
                <span>Envoyé</span>
              </>
            ) : (
              <>
                <Send className="w-3.5 h-3.5" />
                <span>Envoyer</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex items-center justify-center p-6">
      <div className="w-full max-w-6xl">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {initialCards.map((card) => (
            <InteractiveCard
              key={card.id}
              title={card.title}
              initialVote={card.initialVote}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
