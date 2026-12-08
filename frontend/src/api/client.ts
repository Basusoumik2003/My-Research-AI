import axios from 'axios';
const baseURL = import.meta.env.VITE_API_BASE_URL ?? 'http://localhost:8080/api/v1';
let accessToken: string | null = null;
let refreshRequest: Promise<string | null> | null = null;
export const setAccessToken = (token: string | null) => { accessToken = token; };
export const api = axios.create({ baseURL, timeout: 15000, withCredentials: true, headers: { 'Content-Type': 'application/json' } });
api.interceptors.request.use((config) => { if (accessToken) config.headers.Authorization = `Bearer ${accessToken}`; config.headers['x-correlation-id'] ??= crypto.randomUUID(); return config; });
api.interceptors.response.use((response) => response, async (error) => { const original=error.config; const authPath=String(original?.url??''); if (error.response?.status !== 401 || original?._retry || ['/auth/login','/auth/register','/auth/verify-email','/auth/refresh'].some((path)=>authPath.includes(path))) return Promise.reject(error); original._retry=true; refreshRequest ??= api.post('/auth/refresh').then(r=>{ const token=r.data.accessToken; setAccessToken(token); return token; }).catch(()=>{ setAccessToken(null); return null; }).finally(()=>{ refreshRequest=null; }); const token=await refreshRequest; if(!token) return Promise.reject(error); original.headers.Authorization=`Bearer ${token}`; return api(original); });
