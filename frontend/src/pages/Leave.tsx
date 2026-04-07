import { useState } from 'react';
import { Calendar as CalendarIcon, FileClock, CheckCircle } from 'lucide-react';
import { format } from 'date-fns';

export default function Leave() {
  const [leaves] = useState([
    { id: 1, type: "Sick Leave", dates: "Oct 12 - Oct 13", status: "Approved" },
    { id: 2, type: "Casual Leave", dates: "Nov 1", status: "Pending" }
  ]);

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold tracking-tight">Leave & Attendance</h1>
        <button className="bg-primary text-primary-foreground px-4 py-2 rounded-md font-medium text-sm hover:bg-primary/90 flex items-center">
          <CalendarIcon className="w-4 h-4 mr-2" /> Apply Leave
        </button>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <div className="bg-card border border-border rounded-xl p-6 shadow-sm">
           <h3 className="font-bold text-lg mb-4 flex items-center"><FileClock className="w-5 h-5 mr-2" /> My Leave Requests</h3>
           <div className="space-y-3">
             {leaves.map(l => (
               <div key={l.id} className="flex justify-between items-center p-3 border border-border rounded-lg bg-muted/20">
                  <div>
                    <div className="font-semibold text-sm">{l.type}</div>
                    <div className="text-xs text-muted-foreground">{l.dates}</div>
                  </div>
                  <span className={`text-xs px-2 py-1 rounded-md font-medium ${l.status === 'Approved' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'}`}>
                    {l.status}
                  </span>
               </div>
             ))}
           </div>
        </div>
        
        <div className="bg-card border border-border rounded-xl p-6 shadow-sm flex flex-col justify-center items-center text-center">
            <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center text-primary mb-4">
               <CheckCircle className="w-8 h-8" />
            </div>
            <h3 className="font-bold text-lg">Mark Attendance</h3>
            <p className="text-sm text-muted-foreground mt-2 mb-4">You have not marked your attendance for today yet.</p>
            <button className="bg-primary text-primary-foreground px-6 py-2 rounded-md font-medium">Mark Present (WFH)</button>
        </div>
      </div>
    </div>
  );
}
