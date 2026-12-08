import { api, setAccessToken } from '../client';
export type AuthUser={id:string;email:string;status?:string};
export async function login(email:string,password:string){const r=await api.post('/auth/login',{email,password}); setAccessToken(r.data.accessToken); return r.data as {accessToken:string;user:AuthUser};}
export async function register(email:string,password:string){const r=await api.post('/auth/register',{email,password}); return r.data as {user:AuthUser;devVerificationToken?:string};}
export async function verifyEmail(token:string){const r=await api.post('/auth/verify-email',{token}); return r.data;}
export async function logout(){try{await api.post('/auth/logout');}finally{setAccessToken(null);}}
export async function refresh(){const r=await api.post('/auth/refresh'); setAccessToken(r.data.accessToken); return r.data as {accessToken:string;user:AuthUser};}
export { setAccessToken };
