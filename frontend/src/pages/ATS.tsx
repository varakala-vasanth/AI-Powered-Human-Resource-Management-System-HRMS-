import { useEffect, useState } from 'react';
import { getJobs, getCandidates, createCandidate, updateCandidateStage } from '../api';
import { Briefcase, FileText, UserPlus, Sparkles, CheckCircle2 } from 'lucide-react';

const STAGES = ["Applied", "Screening", "Interview", "Offer", "Hired", "Rejected"];

export default function ATS() {
  const [jobs, setJobs] = useState<any[]>([]);
  const [candidates, setCandidates] = useState<any[]>([]);
  const [activeJob, setActiveJob] = useState<number | null>(null);
  const [showAddModal, setShowAddModal] = useState(false);
  const [formData, setFormData] = useState({ name: '', job_id: 0, resume_text: '' });

  const fetchData = async () => {
    const jobsRes = await getJobs();
    setJobs(jobsRes.data);
    if (jobsRes.data.length > 0 && !activeJob) {
       setActiveJob(jobsRes.data[0].id);
    }
  };

  const fetchCands = async () => {
    if (!activeJob) return;
    const res = await getCandidates(activeJob);
    setCandidates(res.data);
  };

  useEffect(() => { fetchData(); }, []);
  useEffect(() => { fetchCands(); }, [activeJob]);

  const handleAddCandidate = async (e: any) => {
    e.preventDefault();
    await createCandidate({ ...formData, job_id: activeJob });
    setShowAddModal(false);
    fetchCands();
  };

  const moveStage = async (candId: number, stage: string) => {
     await updateCandidateStage(candId, stage);
     fetchCands();
  };

  return (
    <div className="space-y-6 h-full flex flex-col">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold tracking-tight">ATS & Recruitment</h1>
        <div className="flex space-x-2">
           <select 
              className="border border-input rounded-md px-3 py-2 text-sm bg-background"
              value={activeJob || ''}
              onChange={(e) => setActiveJob(Number(e.target.value))}
           >
              {jobs.map(j => <option key={j.id} value={j.id}>{j.title}</option>)}
           </select>
           <button onClick={() => setShowAddModal(true)} disabled={!activeJob} className="bg-primary text-primary-foreground px-4 py-2 rounded-md font-medium text-sm hover:bg-primary/90 flex items-center">
             <UserPlus className="w-4 h-4 mr-2" /> Add Candidate
           </button>
        </div>
      </div>

      <div className="flex-1 overflow-x-auto flex space-x-4 pb-4">
        {STAGES.map(stage => {
           const columnCands = candidates.filter(c => c.stage === stage);
           return (
             <div key={stage} className="w-80 flex-shrink-0 bg-muted/30 rounded-xl p-4 flex flex-col">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="font-semibold text-sm uppercase text-muted-foreground tracking-wider">{stage}</h3>
                  <span className="bg-background text-xs px-2 py-1 rounded-full font-medium">{columnCands.length}</span>
                </div>
                <div className="flex-1 overflow-y-auto space-y-3">
                   {columnCands.map(cand => (
                     <div key={cand.id} className="bg-card border border-border rounded-lg p-4 shadow-sm group cursor-pointer hover:border-primary/40">
                        <div className="flex justify-between items-start mb-2">
                           <h4 className="font-semibold">{cand.name}</h4>
                           {cand.ai_match_score && (
                             <span className={`text-xs px-2 py-1 rounded-md font-bold ${cand.ai_match_score > 80 ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'}`}>
                               {cand.ai_match_score}% Match
                             </span>
                           )}
                        </div>
                        {cand.ai_strengths && (
                           <div className="text-xs text-muted-foreground mt-2 bg-primary/5 p-2 rounded border border-primary/10">
                              <div className="flex items-center text-primary font-semibold mb-1"><Sparkles className="w-3 h-3 mr-1"/> AI Insights</div>
                              <div><span className="font-medium text-green-600">Strengths:</span> {cand.ai_strengths}</div>
                              <div className="mt-1"><span className="font-medium text-red-500">Gaps:</span> {cand.ai_gaps}</div>
                           </div>
                        )}
                        <div className="mt-3 flex gap-1 flex-wrap">
                           {STAGES.map(s => s !== stage && (
                             <button key={s} onClick={() => moveStage(cand.id, s)} className="text-[10px] bg-muted hover:bg-muted-foreground/20 px-2 py-1 rounded">Move to {s}</button>
                           ))}
                        </div>
                     </div>
                   ))}
                </div>
             </div>
           )
        })}
      </div>

      {showAddModal && (
        <div className="fixed inset-0 bg-background/80 backdrop-blur-sm z-50 flex items-center justify-center">
          <div className="bg-card w-full max-w-lg rounded-xl shadow-lg border border-border p-6">
             <h2 className="text-xl font-bold mb-4">Add Candidate</h2>
             <form onSubmit={handleAddCandidate} className="space-y-4">
               <div><label className="text-sm font-medium">Candidate Name</label><input required className="w-full border rounded-md p-2 mt-1" onChange={e => setFormData({...formData, name: e.target.value})} /></div>
               <div><label className="text-sm font-medium">Resume Text (Paste)</label><textarea required rows={5} className="w-full border rounded-md p-2 mt-1" onChange={e => setFormData({...formData, resume_text: e.target.value})}></textarea></div>
               <div className="flex justify-end space-x-2 pt-4">
                 <button type="button" onClick={() => setShowAddModal(false)} className="px-4 py-2 border rounded-md text-sm font-medium">Cancel</button>
                 <button type="submit" className="px-4 py-2 bg-primary text-primary-foreground rounded-md text-sm font-medium flex items-center">
                   <Sparkles className="w-4 h-4 mr-2" /> Save & AI Screen
                 </button>
               </div>
             </form>
          </div>
        </div>
      )}
    </div>
  );
}
