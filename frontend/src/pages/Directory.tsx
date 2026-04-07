import { useEffect, useState } from 'react';
import { getEmployees, createEmployee } from '../api';
import { Search, Plus, Sparkles, LayoutList, Network } from 'lucide-react';
import { format } from 'date-fns';
import { motion, AnimatePresence } from 'framer-motion';

export default function Directory() {
  const [employees, setEmployees] = useState<any[]>([]);
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({ name: '', designation: '', department: '', joining_date: format(new Date(), 'yyyy-MM-dd'), contact: '' });
  const [query, setQuery] = useState('');
  const [viewMode, setViewMode] = useState<'list' | 'chart'>('list');

  const fetchEmployees = async () => {
    const res = await getEmployees();
    setEmployees(res.data);
  };

  useEffect(() => { fetchEmployees(); }, []);

  const handleSubmit = async (e: any) => {
    e.preventDefault();
    await createEmployee(formData);
    setShowModal(false);
    fetchEmployees();
  };

  const filtered = employees.filter(e => e.name.toLowerCase().includes(query.toLowerCase()) || e.department.toLowerCase().includes(query.toLowerCase()));

  // Setup hierarchical mock structure if chart is open
  const chartNodes = [
     { id: 1, name: "CEO Office", level: 0 },
     { id: 2, name: "Engineering Head", level: 1, parent: 1 },
     { id: 3, name: "HR Manager", level: 1, parent: 1 },
     { id: 4, name: "Sr Backend Engineer", level: 2, parent: 2 },
     { id: 5, name: "Frontend Developer", level: 2, parent: 2 },
     { id: 6, name: "Talent Acquisition", level: 2, parent: 3 },
  ];

  return (
    <motion.div initial={{opacity: 0}} animate={{opacity: 1}} className="space-y-6 h-full flex flex-col pt-1 pb-10">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold tracking-tight">Employee Directory</h1>
        <button onClick={() => setShowModal(true)} className="bg-primary text-primary-foreground px-4 py-2 rounded-md font-medium text-sm hover:bg-primary/90 flex items-center shadow-sm">
          <Plus className="w-4 h-4 mr-2" /> Add Employee
        </button>
      </div>

      <div className="flex justify-between items-center bg-card p-2 rounded-lg border border-border shadow-sm">
        <div className="relative w-full max-w-md">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
          <input 
            type="text" 
            placeholder="Search by name or department..." 
            className="flex h-10 w-full rounded-md bg-transparent px-3 py-2 pl-9 text-sm focus:outline-none"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>
        <div className="flex space-x-1 p-1 bg-muted rounded-md mr-2">
           <button onClick={() => setViewMode('list')} className={`px-3 py-1.5 flex items-center text-sm font-medium rounded ${viewMode === 'list' ? 'bg-background shadow-sm text-foreground' : 'text-muted-foreground'}`}>
             <LayoutList className="w-4 h-4 mr-2 text-primary" /> Array View
           </button>
           <button onClick={() => setViewMode('chart')} className={`px-3 py-1.5 flex items-center text-sm font-medium rounded ${viewMode === 'chart' ? 'bg-background shadow-sm text-foreground' : 'text-muted-foreground'}`}>
             <Network className="w-4 h-4 mr-2 text-primary" /> Org Flowchart
           </button>
        </div>
      </div>

      <div className="flex-1 w-full mt-4">
        <AnimatePresence mode="wait">
        {viewMode === 'list' ? (
          <motion.div key="list" initial={{opacity:0, y:20}} animate={{opacity:1, y:0}} exit={{opacity:0}} className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map(emp => (
              <div key={emp.id} className="rounded-xl border bg-card text-card-foreground shadow-sm overflow-hidden flex flex-col group hover:border-primary/50 transition-colors">
                 <div className="p-6 pb-4 border-b border-border bg-muted/10 relative">
                   <h3 className="font-semibold text-lg">{emp.name}</h3>
                   <p className="text-sm text-muted-foreground">{emp.designation}</p>
                   <span className="absolute top-4 right-4 text-xs font-medium bg-primary/10 text-primary px-2 py-1 rounded-full">{emp.department}</span>
                 </div>
                 <div className="p-6 flex-1 flex flex-col justify-between">
                    <div>
                       <div className="flex items-center text-xs font-semibold text-blue-600 mb-2">
                         <Sparkles className="w-3 h-3 mr-1" /> AI Generated Bio
                       </div>
                       <p className="text-sm italic text-muted-foreground mb-4 line-clamp-3">
                         {emp.bio || "Bio generating..."}
                       </p>
                    </div>
                    <div className="text-xs text-muted-foreground flex justify-between">
                        <span>Joined: {emp.joining_date}</span>
                        <span>{emp.contact}</span>
                    </div>
                 </div>
              </div>
            ))}
            {filtered.length === 0 && <div className="col-span-3 text-center py-20 text-muted-foreground">No employees found. Add one to see the AI magic!</div>}
          </motion.div>
        ) : (
          <motion.div key="chart" initial={{opacity:0, scale:0.95}} animate={{opacity:1, scale:1}} exit={{opacity:0}} className="w-full h-full bg-card border border-border shadow-sm rounded-xl p-8 flex flex-col items-center justify-start overflow-auto">
             <div className="w-full flex justify-center pb-8 border-b-2 border-border/50 relative">
                 <div className="bg-primary text-primary-foreground px-6 py-3 rounded-lg shadow-md font-bold z-10">Chief Executive Officer</div>
                 <div className="absolute w-px h-8 bg-border -bottom-8"></div>
             </div>
             
             <div className="w-full max-w-4xl flex justify-around mt-8 relative">
                 <div className="absolute top-0 w-3/4 h-px bg-border"></div>
                 
                 <div className="flex flex-col items-center relative">
                    <div className="absolute w-px h-8 bg-border -top-8"></div>
                    <div className="bg-card border-2 border-primary/40 px-6 py-3 rounded-lg shadow-sm font-semibold mb-6">Head of Engineering</div>
                    
                    <div className="flex space-x-4 mt-4 relative">
                        <div className="absolute -top-4 w-[60%] h-px bg-border"></div>
                        <div className="flex flex-col items-center">
                            <div className="absolute w-px h-4 bg-border -top-4"></div>
                            <div className="bg-muted px-4 py-2 rounded border border-border text-sm">Sr Developer</div>
                        </div>
                        <div className="flex flex-col items-center">
                            <div className="absolute w-px h-4 bg-border -top-4"></div>
                            <div className="bg-muted px-4 py-2 rounded border border-border text-sm">Product Manager</div>
                        </div>
                    </div>
                 </div>

                 <div className="flex flex-col items-center relative">
                    <div className="absolute w-px h-8 bg-border -top-8"></div>
                    <div className="bg-card border-2 border-blue-500/40 px-6 py-3 rounded-lg shadow-sm font-semibold mb-6">Head of HR</div>
                    
                    <div className="flex space-x-4 mt-4 relative">
                        <div className="flex flex-col items-center">
                            <div className="absolute w-px h-4 bg-border -top-4"></div>
                            <div className="bg-muted px-4 py-2 rounded border border-border text-sm">Talent Acquisition</div>
                        </div>
                    </div>
                 </div>
             </div>
          </motion.div>
        )}
        </AnimatePresence>
      </div>

      {showModal && (
        <div className="fixed inset-0 bg-background/80 backdrop-blur-sm z-50 flex items-center justify-center">
          <motion.div initial={{scale:0.95, opacity:0}} animate={{scale:1, opacity:1}} className="bg-card w-full max-w-lg rounded-xl shadow-lg border border-border p-6">
             <h2 className="text-xl font-bold mb-4">Add Employee</h2>
             <form onSubmit={handleSubmit} className="space-y-4">
               <div><label className="text-sm font-medium">Name</label><input required className="w-full border rounded-md p-2 mt-1 bg-background" onChange={e => setFormData({...formData, name: e.target.value})} /></div>
               <div><label className="text-sm font-medium">Designation</label><input required className="w-full border rounded-md p-2 mt-1 bg-background" onChange={e => setFormData({...formData, designation: e.target.value})} /></div>
               <div><label className="text-sm font-medium">Department</label><input required className="w-full border rounded-md p-2 mt-1 bg-background" onChange={e => setFormData({...formData, department: e.target.value})} /></div>
               <div><label className="text-sm font-medium">Contact</label><input required className="w-full border rounded-md p-2 mt-1 bg-background" onChange={e => setFormData({...formData, contact: e.target.value})} /></div>
               <div className="flex justify-end space-x-2 pt-4">
                 <button type="button" onClick={() => setShowModal(false)} className="px-4 py-2 border rounded-md text-sm font-medium">Cancel</button>
                 <button type="submit" className="px-4 py-2 bg-primary text-primary-foreground rounded-md text-sm font-medium flex items-center">
                   <Sparkles className="w-4 h-4 mr-2" /> Save & Generate Bio
                 </button>
               </div>
             </form>
          </motion.div>
        </div>
      )}
    </motion.div>
  );
}
