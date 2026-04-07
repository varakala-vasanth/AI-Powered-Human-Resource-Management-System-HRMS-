import { useEffect, useState } from 'react';
import { getEmployees, createEmployee } from '../api';
import { Search, Plus, Sparkles } from 'lucide-react';
import { format } from 'date-fns';

export default function Directory() {
  const [employees, setEmployees] = useState<any[]>([]);
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({ name: '', designation: '', department: '', joining_date: format(new Date(), 'yyyy-MM-dd'), contact: '' });
  const [query, setQuery] = useState('');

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

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold tracking-tight">Employee Directory</h1>
        <button onClick={() => setShowModal(true)} className="bg-primary text-primary-foreground px-4 py-2 rounded-md font-medium text-sm hover:bg-primary/90 flex items-center">
          <Plus className="w-4 h-4 mr-2" /> Add Employee
        </button>
      </div>

      <div className="relative w-full max-w-md">
        <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
        <input 
          type="text" 
          placeholder="Search by name or department..." 
          className="flex h-10 w-full rounded-md border border-input bg-transparent px-3 py-2 pl-9 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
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
      </div>

      {showModal && (
        <div className="fixed inset-0 bg-background/80 backdrop-blur-sm z-50 flex items-center justify-center">
          <div className="bg-card w-full max-w-lg rounded-xl shadow-lg border border-border p-6">
             <h2 className="text-xl font-bold mb-4">Add Employee</h2>
             <form onSubmit={handleSubmit} className="space-y-4">
               <div><label className="text-sm font-medium">Name</label><input required className="w-full border rounded-md p-2 mt-1" onChange={e => setFormData({...formData, name: e.target.value})} /></div>
               <div><label className="text-sm font-medium">Designation</label><input required className="w-full border rounded-md p-2 mt-1" onChange={e => setFormData({...formData, designation: e.target.value})} /></div>
               <div><label className="text-sm font-medium">Department</label><input required className="w-full border rounded-md p-2 mt-1" onChange={e => setFormData({...formData, department: e.target.value})} /></div>
               <div><label className="text-sm font-medium">Contact</label><input required className="w-full border rounded-md p-2 mt-1" onChange={e => setFormData({...formData, contact: e.target.value})} /></div>
               <div className="flex justify-end space-x-2 pt-4">
                 <button type="button" onClick={() => setShowModal(false)} className="px-4 py-2 border rounded-md text-sm font-medium">Cancel</button>
                 <button type="submit" className="px-4 py-2 bg-primary text-primary-foreground rounded-md text-sm font-medium">Save & Generate Bio</button>
               </div>
             </form>
          </div>
        </div>
      )}
    </div>
  );
}
