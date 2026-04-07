import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:8000',
});

// Module 1: Employee Records
export const getEmployees = () => api.get('/employees/');
export const createEmployee = (data: any) => api.post('/employees/', data);

// Module 2: ATS
export const getJobs = () => api.get('/jobs/');
export const createJob = (data: any) => api.post('/jobs/', data);
export const getCandidates = (jobId?: number) => api.get('/candidates/', { params: { job_id: jobId } });
export const createCandidate = (data: any) => api.post('/candidates/', data);
export const updateCandidateStage = (candidateId: number, stage: string) => api.put(`/candidates/${candidateId}/stage?stage=${stage}`);

// Module 3: Leave
export const getLeaves = () => api.get('/leaves/');
export const createLeave = (data: any) => api.post('/leaves/', data);

// Module 4: Performance
export const getReviews = () => api.get('/reviews/');
export const createReview = (data: any) => api.post('/reviews/', data);

// Module 5: Onboarding
export const getTasks = (employeeId: number) => api.get('/tasks/', { params: { employee_id: employeeId } });
export const chatWithAI = (question: string) => api.post(`/chat?question=${encodeURIComponent(question)}`);

// Module 6: Analytics
export const getAnalytics = () => api.get('/analytics/');

export default api;
