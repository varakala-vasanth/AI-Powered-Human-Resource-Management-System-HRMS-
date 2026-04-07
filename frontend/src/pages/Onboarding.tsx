import { useState } from 'react';
import { chatWithAI } from '../api';
import { BookOpen, CheckCircle, Send, Sparkles, MessageSquare } from 'lucide-react';

export default function Onboarding() {
  const [tasks, setTasks] = useState([
    { id: 1, task: "Sign Offer Letter", completed: true },
    { id: 2, task: "Setup IT Credentials", completed: true },
    { id: 3, task: "Read Employee Handbook", completed: false },
    { id: 4, task: "Meet your Manager", completed: false },
  ]);

  const [chatInputs, setChatInputs] = useState('');
  const [messages, setMessages] = useState<{role: string, text: string}[]>([
    { role: 'ai', text: "Hi! I'm your AI Onboarding Assistant. Ask me anything about HR policies, leave rules, or tools!" }
  ]);
  const [loading, setLoading] = useState(false);

  const handleChat = async (e: any) => {
    e.preventDefault();
    if (!chatInputs.trim()) return;

    const newMsgs = [...messages, { role: 'user', text: chatInputs }];
    setMessages(newMsgs);
    setChatInputs('');
    setLoading(true);

    try {
      const res = await chatWithAI(chatInputs);
      setMessages([...newMsgs, { role: 'ai', text: res.data.answer || "I'm sorry, I cannot answer that from the handbook. Please contact HR." }]);
    } catch {
      setMessages([...newMsgs, { role: 'ai', text: "Service temporarily unavailable. Contact HR." }]);
    } finally {
      setLoading(false);
    }
  };

  const toggleTask = (id: number) => {
    setTasks(tasks.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  };

  const progress = Math.round((tasks.filter(t => t.completed).length / tasks.length) * 100);

  return (
    <div className="grid md:grid-cols-2 gap-6 h-full">
      {/* Onboarding Checklist */}
      <div className="bg-card border border-border rounded-xl shadow-sm p-6 flex flex-col">
         <h2 className="text-2xl font-bold tracking-tight flex items-center mb-6"><BookOpen className="w-6 h-6 mr-3 text-primary" /> Onboarding Path</h2>
         
         <div className="mb-6">
            <div className="flex justify-between text-sm mb-2 font-medium">
              <span>Progress</span>
              <span>{progress}%</span>
            </div>
            <div className="w-full bg-muted rounded-full h-2">
               <div className="bg-primary h-2 rounded-full transition-all duration-500" style={{ width: `${progress}%` }}></div>
            </div>
         </div>

         <div className="space-y-3 flex-1 overflow-y-auto">
            {tasks.map(t => (
               <div key={t.id} onClick={() => toggleTask(t.id)} className={`flex items-center p-4 rounded-lg border cursor-pointer transition-colors ${t.completed ? 'bg-primary/5 border-primary/20' : 'bg-background border-border hover:border-primary/50'}`}>
                  <CheckCircle className={`w-5 h-5 mr-3 ${t.completed ? 'text-primary' : 'text-muted-foreground'}`} />
                  <span className={`font-medium ${t.completed ? 'line-through text-muted-foreground' : 'text-foreground'}`}>{t.task}</span>
               </div>
            ))}
         </div>
      </div>

      {/* AI HR Assistant */}
      <div className="bg-card border border-border rounded-xl shadow-sm flex flex-col overflow-hidden relative">
         <div className="p-4 bg-muted/40 border-b border-border flex items-center">
            <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center text-primary-foreground mr-3 shadow-md">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-foreground">HR AI Assistant</h3>
              <p className="text-xs text-muted-foreground">Answers based on company handbooks only</p>
            </div>
         </div>
         
         <div className="flex-1 overflow-y-auto p-6 space-y-4 bg-gradient-to-b from-background to-muted/20">
            {messages.map((m, i) => (
               <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-[80%] rounded-2xl p-3 text-sm flex gap-2 shadow-sm ${m.role === 'user' ? 'bg-primary text-primary-foreground rounded-tr-sm' : 'bg-card border border-border rounded-tl-sm'}`}>
                     {m.role === 'ai' && <MessageSquare className="w-4 h-4 mt-0.5 shrink-0 text-primary" />}
                     <div className="leading-relaxed whitespace-pre-wrap">{m.text}</div>
                  </div>
               </div>
            ))}
            {loading && (
               <div className="flex justify-start">
                  <div className="bg-card border border-border rounded-2xl rounded-tl-sm p-4 flex space-x-1">
                     <div className="w-2 h-2 bg-primary/50 rounded-full animate-bounce"></div>
                     <div className="w-2 h-2 bg-primary/50 rounded-full animate-bounce" style={{animationDelay: "0.1s"}}></div>
                     <div className="w-2 h-2 bg-primary/50 rounded-full animate-bounce" style={{animationDelay: "0.2s"}}></div>
                  </div>
               </div>
            )}
         </div>

         <form onSubmit={handleChat} className="p-4 bg-card border-t border-border flex items-center gap-2">
            <input 
              type="text" 
              className="flex-1 bg-muted/50 border border-border rounded-full px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary/50"
              placeholder="E.g. What is the WFH policy?"
              value={chatInputs}
              onChange={e => setChatInputs(e.target.value)}
              disabled={loading}
            />
            <button disabled={loading} type="submit" className="w-10 h-10 rounded-full bg-primary text-primary-foreground flex items-center justify-center hover:opacity-90 disabled:opacity-50 transition-opacity">
               <Send className="w-4 h-4 ml-0.5" />
            </button>
         </form>
      </div>
    </div>
  );
}
