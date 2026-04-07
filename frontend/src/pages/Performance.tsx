import { useState } from 'react';
import { Award, Sparkles } from 'lucide-react';

export default function Performance() {
  const [activeTab, setActiveTab] = useState<'self' | 'manager'>('self');
  const [aiSummary, setAiSummary] = useState(false);

  return (
    <div className="space-y-6 h-full flex flex-col items-center max-w-4xl mx-auto">
      <div className="w-full flex justify-between items-center bg-card p-6 rounded-xl border border-border shadow-sm">
        <div>
           <h1 className="text-2xl font-bold tracking-tight flex items-center"><Award className="text-primary mr-2" /> Q2 Performance Review</h1>
           <p className="text-sm text-muted-foreground mt-1">Review cycle ends on July 15, 2026</p>
        </div>
        <div className="flex space-x-2 bg-muted p-1 rounded-lg">
           <button onClick={() => setActiveTab('self')} className={`px-4 py-2 text-sm font-medium rounded-md transition-all ${activeTab === 'self' ? 'bg-background shadow-sm text-foreground' : 'text-muted-foreground'}`}>Self Assessment</button>
           <button onClick={() => setActiveTab('manager')} className={`px-4 py-2 text-sm font-medium rounded-md transition-all ${activeTab === 'manager' ? 'bg-background shadow-sm text-foreground' : 'text-muted-foreground'}`}>Manager Review</button>
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-6 w-full flex-1">
        <div className="md:col-span-2 space-y-6">
           <div className="bg-card border border-border rounded-xl p-6 shadow-sm">
              <h3 className="font-semibold text-lg mb-4">{activeTab === 'self' ? 'Self Summary' : 'Manager Ratings'}</h3>
              {activeTab === 'self' ? (
                 <div className="space-y-4">
                    <div>
                      <label className="text-sm font-medium mb-1 block">Key Achievements</label>
                      <textarea className="w-full border rounded-md p-3 text-sm focus:ring-1 focus:ring-primary" rows={4} defaultValue="Successfully deployed the new portal. Improved API performance by 30%." />
                    </div>
                    <div>
                      <label className="text-sm font-medium mb-1 block">Goals for Next Quarter</label>
                      <textarea className="w-full border rounded-md p-3 text-sm focus:ring-1 focus:ring-primary" rows={3} />
                    </div>
                    <button onClick={() => setAiSummary(true)} className="bg-primary text-primary-foreground px-4 py-2 rounded-md font-medium text-sm flex items-center">
                       <Sparkles className="w-4 h-4 mr-2" /> Generate AI Summary for Final Review
                    </button>
                 </div>
              ) : (
                 <div className="space-y-4">
                     {["Quality", "Delivery", "Communication", "Initiative", "Teamwork"].map(skill => (
                       <div key={skill} className="flex items-center justify-between">
                         <span className="text-sm font-medium">{skill}</span>
                         <div className="flex space-x-1">
                           {[1,2,3,4,5].map(i => <div key={i} className={`w-8 h-8 flex items-center justify-center rounded-md border text-sm font-medium ${i <= 4 ? 'bg-primary text-primary-foreground border-primary' : 'bg-muted text-muted-foreground'}`}>{i}</div>)}
                         </div>
                       </div>
                     ))}
                 </div>
              )}
           </div>
        </div>

        <div className="space-y-6">
           {aiSummary ? (
            <div className="bg-card border-2 border-primary/20 rounded-xl p-6 shadow-sm relative overflow-hidden group">
               <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full blur-2xl -mt-10 -mr-10"></div>
               <h3 className="font-bold flex items-center text-primary mb-4 relative z-10"><Sparkles className="w-5 h-5 mr-2" /> AI Review Summary</h3>
               <div className="space-y-4 relative z-10">
                  <p className="text-sm leading-relaxed">Overall strong performance this cycle, with excellent feedback on Delivery and Quality. The self-assessment aligns closely with manager expectations.</p>
                  <div>
                    <h4 className="text-xs font-bold uppercase tracking-wider text-muted-foreground mb-2">Development Areas</h4>
                    <ul className="list-disc pl-4 text-sm space-y-1">
                       <li>Take more initiative on architectural decisions.</li>
                       <li>Participate actively in cross-team planning.</li>
                    </ul>
                  </div>
               </div>
            </div>
           ) : (
            <div className="bg-muted/30 border border-dashed border-border rounded-xl p-6 shadow-sm text-center flex flex-col items-center justify-center h-48 text-muted-foreground">
                <Sparkles className="w-8 h-8 mb-2 opacity-50" />
                <p className="text-sm">Submit your review to see AI insights and summary.</p>
            </div>
           )}
        </div>
      </div>
    </div>
  );
}
