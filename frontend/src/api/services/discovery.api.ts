import { api } from '../client'; import type { ApiEnvelope, ApiPaper } from '../types';
export const searchPapers=(params:Record<string,unknown>)=>api.get<ApiEnvelope<{items:ApiPaper[];pagination:unknown;providers:unknown[]}>>('/discovery/search',{params});
export const getProviders=()=>api.get<ApiEnvelope<unknown>>('/discovery/providers');
export const savePaper=(paper:ApiPaper)=>api.post<ApiEnvelope<unknown>>('/discovery/saved',paper);
export const listSavedPapers=()=>api.get<ApiEnvelope<unknown[]>>('/discovery/saved');
