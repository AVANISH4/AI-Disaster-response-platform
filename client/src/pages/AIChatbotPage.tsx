import React, { useState } from 'react';
import { chatbotQueryApi } from '../services/api';
import { speechService } from '../services/speech';
import { MessageSquare, Mic, MicOff, Volume2, VolumeX, Send, Sparkles, Shield, Heart, Radio, Activity } from 'lucide-react';

interface ChatMessage {
  sender: 'user' | 'ai';
  text: string;
  timestamp: string;
}

export const AIChatbotPage: React.FC = () => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      sender: 'ai',
      text: "👋 Hello! I am **RescueSphere AI Emergency Assistant**. Ask me life-saving first aid instructions, CPR drills, nearest shelter routes, or earthquake protocols.",
      timestamp: new Date().toLocaleTimeString(),
    },
  ]);
  const [inputQuery, setInputQuery] = useState('');
  const [isListening, setIsListening] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [loading, setLoading] = useState(false);

  const quickPrompts = [
    'How to do CPR step by step?',
    'First aid for severe arterial bleeding',
    'What to do during an Earthquake?',
    'Find nearest emergency shelter',
    'Chemical leak safety procedure',
  ];

  const handleSend = async (textToSend?: string) => {
    const query = textToSend || inputQuery;
    if (!query.trim()) return;

    const userMsg: ChatMessage = { sender: 'user', text: query, timestamp: new Date().toLocaleTimeString() };
    setMessages((prev) => [...prev, userMsg]);
    setInputQuery('');
    setLoading(true);

    try {
      const answer = await chatbotQueryApi(query, 'en');
      const aiMsg: ChatMessage = { sender: 'ai', text: answer, timestamp: new Date().toLocaleTimeString() };
      setMessages((prev) => [...prev, aiMsg]);

      // Auto read response aloud using TTS
      speechService.speak(answer);
      setIsSpeaking(true);
    } catch (e) {
      console.warn('Chatbot error:', e);
    } finally {
      setLoading(false);
    }
  };

  const toggleMic = () => {
    if (isListening) {
      setIsListening(false);
    } else {
      setIsListening(true);
      speechService.startListening(
        (transcript) => {
          setInputQuery(transcript);
          setIsListening(false);
          handleSend(transcript);
        },
        (err) => {
          console.warn('Speech err:', err);
          setIsListening(false);
        }
      );
    }
  };

  const toggleSpeechOutput = () => {
    if (isSpeaking) {
      speechService.stopSpeaking();
      setIsSpeaking(false);
    } else {
      const lastAiMsg = [...messages].reverse().find((m) => m.sender === 'ai');
      if (lastAiMsg) {
        speechService.speak(lastAiMsg.text);
        setIsSpeaking(true);
      }
    }
  };

  return (
    <div className="p-6 max-w-5xl mx-auto space-y-6 text-left">
      {/* Header */}
      <div className="border-b border-slate-800 pb-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-white flex items-center gap-2">
            <MessageSquare className="w-6 h-6 text-red-500" />
            <span>AI Voice & Emergency Assistant</span>
          </h1>
          <p className="text-xs text-slate-400">Natural language crisis protocols, first-aid drills & shelter lookup.</p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={toggleSpeechOutput}
            className={`p-2.5 rounded-xl border text-xs font-bold flex items-center gap-1.5 transition-all ${
              isSpeaking ? 'bg-red-950 text-red-400 border-red-500/50' : 'bg-slate-900 text-slate-400 border-slate-800'
            }`}
          >
            {isSpeaking ? <Volume2 className="w-4 h-4 text-red-400 animate-pulse" /> : <VolumeX className="w-4 h-4" />}
            <span>{isSpeaking ? 'Audio Playing' : 'Mute TTS'}</span>
          </button>
        </div>
      </div>

      {/* Quick Protocols Row */}
      <div className="flex items-center gap-2 overflow-x-auto py-1">
        <span className="text-[10px] font-bold text-slate-500 uppercase shrink-0">Quick Protocols:</span>
        {quickPrompts.map((qp, idx) => (
          <button
            key={idx}
            onClick={() => handleSend(qp)}
            className="text-[11px] bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-300 px-3 py-1 rounded-full whitespace-nowrap transition-all"
          >
            {qp}
          </button>
        ))}
      </div>

      {/* Chat Container */}
      <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-4 sm:p-6 glass-panel shadow-2xl space-y-4 flex flex-col h-[500px]">
        {/* Messages Scroll Area */}
        <div className="flex-1 overflow-y-auto space-y-4 pr-2">
          {messages.map((m, idx) => (
            <div
              key={idx}
              className={`flex items-start gap-3 text-xs ${m.sender === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              {m.sender === 'ai' && (
                <div className="w-8 h-8 rounded-full bg-red-600/20 text-red-500 border border-red-500/40 flex items-center justify-center shrink-0">
                  <Sparkles className="w-4 h-4" />
                </div>
              )}
              <div
                className={`max-w-xl p-4 rounded-2xl leading-relaxed whitespace-pre-wrap ${
                  m.sender === 'user'
                    ? 'bg-red-600 text-white font-medium rounded-tr-none'
                    : 'bg-slate-950 text-slate-200 border border-slate-800 rounded-tl-none'
                }`}
              >
                {m.text}
                <div className="text-[9px] opacity-60 text-right mt-1 font-mono">{m.timestamp}</div>
              </div>
            </div>
          ))}
          {loading && (
            <div className="flex items-center gap-2 text-xs text-slate-400">
              <Sparkles className="w-4 h-4 text-red-400 animate-spin-slow" />
              <span>RescueSphere AI processing emergency query...</span>
            </div>
          )}
        </div>

        {/* Input Bar */}
        <div className="flex items-center gap-2 border-t border-slate-800 pt-3">
          <button
            onClick={toggleMic}
            className={`p-3 rounded-2xl border transition-all ${
              isListening
                ? 'bg-red-600 text-white border-red-500 animate-pulse'
                : 'bg-slate-950 text-slate-400 border-slate-800 hover:text-white'
            }`}
            title="Speak with Voice Assistant"
          >
            {isListening ? <Mic className="w-5 h-5" /> : <MicOff className="w-5 h-5" />}
          </button>

          <input
            type="text"
            value={inputQuery}
            onChange={(e) => setInputQuery(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            placeholder="Type your emergency query (e.g. CPR steps, shelter locator)..."
            className="flex-1 bg-slate-950 border border-slate-800 rounded-2xl px-4 py-3 text-xs text-slate-200 focus:outline-none focus:border-red-500"
          />

          <button
            onClick={() => handleSend()}
            disabled={loading}
            className="bg-red-600 hover:bg-red-500 text-white p-3 rounded-2xl shadow-lg shadow-red-950/50 transition-all"
          >
            <Send className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
};
