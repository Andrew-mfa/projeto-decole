"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Heart, MessageCircle, Share2, Plus, Trophy,
  Flame, Star, Users, ChevronRight, Send, Image, Smile
} from "lucide-react";
import { cn, formatDate, getInitials, generateAvatarColor, truncate } from "@/lib/utils";

const posts = [
  {
    id: "1", user: "Ana Clara B.", avatar: "A", color: "from-brand-400 to-rose-500",
    content: "Gente, 12 dias de programa e já perdi 4.2 kg! 😱 O cardápio da Karine é simplesmente INCRÍVEL! Nunca pensei que comer bem seria tão gostoso! 🥗✨",
    time: "há 2 horas", likes: 47, comments: 12, type: "update", result: "-4.2 kg"
  },
  {
    id: "2", user: "Mariana T.", avatar: "M", color: "from-violet-400 to-purple-500",
    content: "DESAFIO DA HIDRATAÇÃO ACEITO! 💧 Já estou no 5º dia tomando 2L por dia. Minha pele tá outra, minha energia tá incrível! Quem mais topou?",
    time: "há 4 horas", likes: 89, comments: 31, type: "challenge"
  },
  {
    id: "3", user: "Juliana M.", avatar: "J", color: "from-rose-400 to-pink-500",
    content: "Antes e depois de 2 meses! 🙌 Nunca mais vou parar! Obrigada Karine e Dra. Francinne pela dedicação! Vocês mudaram minha vida! 💜 #ProjetoDecole",
    time: "há 6 horas", likes: 234, comments: 67, type: "transformation", result: "-11 kg"
  },
  {
    id: "4", user: "Patricia R.", avatar: "P", color: "from-fuchsia-400 to-brand-500",
    content: "Minha dica pra quem tá começando: não pule nenhuma refeição! Eu aprendi que é justamente comer de 3 em 3 horas que faz a diferença. 🍎⏰",
    time: "há 8 horas", likes: 56, comments: 18, type: "motivation"
  },
];

const challenges = [
  { title: "Desafio da Água", desc: "Beba 2L por dia durante 7 dias", participants: 342, xp: 50, icon: "💧", active: true },
  { title: "Semana dos Treinos", desc: "Complete 5 treinos em 7 dias", participants: 218, xp: 100, icon: "🏋️", active: true },
  { title: "Semana Detox", desc: "Siga o cardápio detox sem falhas", participants: 156, xp: 75, icon: "🥗", active: false },
];

const topMembers = [
  { name: "Juliana M.", xp: 1450, level: "Campeã", streak: 45, avatar: "J", color: "from-rose-400 to-pink-500" },
  { name: "Carla S.", xp: 1200, level: "Guerreira", streak: 30, avatar: "C", color: "from-brand-400 to-violet-500" },
  { name: "Ana Clara B.", xp: 680, level: "Focada", streak: 12, avatar: "A", color: "from-violet-400 to-purple-500" },
];

function PostCard({ post }: { post: typeof posts[0] }) {
  const [liked, setLiked] = useState(false);
  const [likes, setLikes] = useState(post.likes);
  const [showComments, setShowComments] = useState(false);
  const [comment, setComment] = useState("");

  const toggleLike = () => {
    setLiked(!liked);
    setLikes(liked ? likes - 1 : likes + 1);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="card-premium bg-white p-5"
    >
      {/* Header */}
      <div className="flex items-center gap-3 mb-4">
        <div className={cn("w-10 h-10 rounded-full bg-gradient-to-br flex items-center justify-center text-white font-bold text-sm flex-shrink-0", post.color)}>
          {post.avatar}
        </div>
        <div className="flex-1">
          <p className="text-sm font-bold text-gray-900">{post.user}</p>
          <p className="text-xs text-gray-400">{post.time}</p>
        </div>
        {post.result && (
          <span className="text-xs font-bold bg-green-50 text-green-600 border border-green-100 rounded-full px-2 py-0.5 flex-shrink-0">
            {post.result}
          </span>
        )}
        {post.type === "challenge" && (
          <span className="text-xs font-bold bg-brand-50 text-brand-600 border border-brand-100 rounded-full px-2 py-0.5 flex-shrink-0">
            Desafio
          </span>
        )}
        {post.type === "transformation" && (
          <span className="text-xs font-bold bg-violet-50 text-violet-600 border border-violet-100 rounded-full px-2 py-0.5 flex-shrink-0 flex items-center gap-1">
            <Star className="w-3 h-3" /> Transformação
          </span>
        )}
      </div>

      {/* Content */}
      <p className="text-sm text-gray-800 leading-relaxed mb-4">{post.content}</p>

      {/* Actions */}
      <div className="flex items-center gap-4 pt-3 border-t border-gray-100">
        <button
          onClick={toggleLike}
          className={cn("flex items-center gap-1.5 text-sm font-medium transition-all",
            liked ? "text-red-500" : "text-gray-500 hover:text-red-500")}
        >
          <Heart className={cn("w-4 h-4 transition-transform", liked && "fill-current scale-110")} />
          {likes}
        </button>
        <button
          onClick={() => setShowComments(!showComments)}
          className="flex items-center gap-1.5 text-sm font-medium text-gray-500 hover:text-brand-500 transition-colors"
        >
          <MessageCircle className="w-4 h-4" />
          {post.comments}
        </button>
        <button className="flex items-center gap-1.5 text-sm font-medium text-gray-500 hover:text-violet-500 transition-colors ml-auto">
          <Share2 className="w-4 h-4" />
          Compartilhar
        </button>
      </div>

      {/* Comment input */}
      <AnimatePresence>
        {showComments && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="mt-3 pt-3 border-t border-gray-100"
          >
            <div className="flex gap-2">
              <div className="w-8 h-8 rounded-full bg-gradient-brand flex items-center justify-center text-white text-xs font-bold flex-shrink-0">
                A
              </div>
              <div className="flex-1 relative">
                <input
                  type="text"
                  placeholder="Escreva um comentário..."
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  className="w-full text-sm bg-gray-50 border border-gray-200 rounded-xl px-3 py-2 pr-10 focus:outline-none focus:border-brand-300 focus:ring-2 focus:ring-brand-100"
                />
                <button className="absolute right-3 top-1/2 -translate-y-1/2 text-brand-500 hover:text-brand-600">
                  <Send className="w-4 h-4" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default function ComunidadePage() {
  const [newPost, setNewPost] = useState("");
  const [showPostBox, setShowPostBox] = useState(false);

  return (
    <div className="p-4 md:p-6 lg:p-8 max-w-6xl mx-auto">
      {/* Header */}
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
        <h1 className="font-display text-2xl md:text-3xl font-bold text-gray-900 mb-1">
          Nossa <span className="text-gradient">Comunidade</span>
        </h1>
        <p className="text-gray-500 text-sm">Inspire e seja inspirada. Juntas somos mais fortes! 💜</p>
      </motion.div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Feed — col span 2 */}
        <div className="lg:col-span-2 space-y-4">
          {/* New post */}
          <motion.div
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
            className="card-premium bg-white p-4"
          >
            {!showPostBox ? (
              <button
                onClick={() => setShowPostBox(true)}
                className="w-full flex items-center gap-3 text-left"
              >
                <div className="w-10 h-10 rounded-full bg-gradient-brand flex items-center justify-center text-white text-sm font-bold flex-shrink-0">
                  A
                </div>
                <div className="flex-1 bg-gray-50 rounded-xl px-4 py-2.5 text-sm text-gray-400 border border-gray-200 hover:border-brand-300 transition-all">
                  Compartilhe sua conquista do dia...
                </div>
              </button>
            ) : (
              <div className="space-y-3">
                <div className="flex gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-brand flex items-center justify-center text-white text-sm font-bold flex-shrink-0">A</div>
                  <textarea
                    autoFocus
                    rows={3}
                    placeholder="O que você quer compartilhar hoje? 💜"
                    value={newPost}
                    onChange={(e) => setNewPost(e.target.value)}
                    className="flex-1 input-premium resize-none"
                  />
                </div>
                <div className="flex items-center justify-between pl-13">
                  <div className="flex gap-2">
                    <button className="w-8 h-8 rounded-xl bg-gray-50 hover:bg-gray-100 flex items-center justify-center transition-all">
                      <Image className="w-4 h-4 text-gray-500" />
                    </button>
                    <button className="w-8 h-8 rounded-xl bg-gray-50 hover:bg-gray-100 flex items-center justify-center transition-all">
                      <Smile className="w-4 h-4 text-gray-500" />
                    </button>
                  </div>
                  <div className="flex gap-2">
                    <button onClick={() => setShowPostBox(false)} className="btn-secondary text-xs px-4 py-2">Cancelar</button>
                    <button disabled={!newPost.trim()} className={cn("btn-primary text-xs px-4 py-2", !newPost.trim() && "opacity-50")}>
                      <Send className="w-3.5 h-3.5" /> Publicar
                    </button>
                  </div>
                </div>
              </div>
            )}
          </motion.div>

          {/* Posts */}
          {posts.map((post) => <PostCard key={post.id} post={post} />)}
        </div>

        {/* Sidebar */}
        <div className="space-y-4">
          {/* Active challenges */}
          <motion.div
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
            className="card-premium bg-white p-5"
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-display font-bold text-gray-900">Desafios Ativos</h3>
              <Trophy className="w-4 h-4 text-amber-500" />
            </div>
            <div className="space-y-3">
              {challenges.filter((c) => c.active).map((challenge) => (
                <div key={challenge.title} className="bg-gradient-to-br from-brand-50 to-violet-50 rounded-2xl p-3 border border-brand-100/50">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-xl">{challenge.icon}</span>
                    <div className="flex-1">
                      <p className="text-sm font-bold text-gray-900">{challenge.title}</p>
                      <p className="text-xs text-gray-500">{challenge.desc}</p>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1 text-xs text-gray-500">
                      <Users className="w-3 h-3" />
                      <span>{challenge.participants}</span>
                    </div>
                    <span className="text-xs font-bold text-amber-600 bg-amber-50 rounded-full px-2 py-0.5">
                      +{challenge.xp} XP
                    </span>
                  </div>
                  <button className="mt-2 w-full bg-white text-brand-600 text-xs font-bold rounded-xl py-1.5 border border-brand-200 hover:bg-brand-50 transition-all">
                    Participar
                  </button>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Top members */}
          <motion.div
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }}
            className="card-premium bg-white p-5"
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-display font-bold text-gray-900">Top da Semana</h3>
              <Star className="w-4 h-4 text-brand-500" />
            </div>
            <div className="space-y-3">
              {topMembers.map((member, i) => (
                <div key={member.name} className="flex items-center gap-3">
                  <div className="w-6 text-center">
                    {i === 0 ? "🥇" : i === 1 ? "🥈" : "🥉"}
                  </div>
                  <div className={cn("w-8 h-8 rounded-full bg-gradient-to-br flex items-center justify-center text-white text-xs font-bold", member.color)}>
                    {member.avatar}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold text-gray-900 truncate">{member.name}</p>
                    <div className="flex items-center gap-2">
                      <span className="text-xs text-gray-500">{member.level}</span>
                      <div className="flex items-center gap-0.5 text-xs text-orange-500">
                        <Flame className="w-3 h-3" />
                        <span>{member.streak}</span>
                      </div>
                    </div>
                  </div>
                  <span className="text-xs font-bold text-brand-600">{member.xp} XP</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Motivational card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
            className="bg-gradient-brand rounded-3xl p-5 relative overflow-hidden"
          >
            <div className="absolute inset-0 opacity-10"
              style={{ backgroundImage: "radial-gradient(circle at 1px 1px, white 1px, transparent 0)", backgroundSize: "20px 20px" }} />
            <p className="relative text-white text-sm font-medium leading-relaxed italic mb-3">
              "Cada dia é uma nova oportunidade de se tornar a melhor versão de você mesma."
            </p>
            <p className="relative text-white/70 text-xs">— Equipe Projeto Decole 💜</p>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
