import { api } from '../client'; import type { ApiEnvelope } from '../types';
export const createProfile=(data:Record<string,unknown>)=>api.post<ApiEnvelope<unknown>>('/users/me/profile',data);
export const getProfile=()=>api.get<ApiEnvelope<unknown>>('/users/me/profile');
export const updateProfile=(data:Record<string,unknown>)=>api.patch<ApiEnvelope<unknown>>('/users/me/profile',data);
export const getInterests=()=>api.get<ApiEnvelope<unknown>>('/users/me/interests');
export const addInterest=(name:string)=>api.post<ApiEnvelope<unknown>>('/users/me/interests',{name});
export const getQualifications=()=>api.get<ApiEnvelope<unknown>>('/users/me/qualifications');
export const getPreferences=()=>api.get<ApiEnvelope<unknown>>('/users/me/preferences');
