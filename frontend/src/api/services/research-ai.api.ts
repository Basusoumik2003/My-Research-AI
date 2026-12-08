import { api } from '../client'; import type { ApiEnvelope } from '../types';
export type ResearchCitation = { citationIndex:number; documentId?:string; documentVersionId?:string; chunkId?:string; pageStart?:number|null; pageEnd?:number|null; sectionTitle?:string|null };
export type ResearchAnswer = { conversationId:string; messageId:string; answer:string; citations:ResearchCitation[]; retrieval?:{retrievedCount:number;usedCount:number}; model?:{provider:string|null;name:string|null} };
export type ResearchConversation = { id:string; title:string; projectId?:string|null; conversationType:string; status:string; createdAt:string; updatedAt:string };
export const askResearch=(data:{question:string;conversationId?:string;projectId?:string;documentId?:string})=>api.post<ApiEnvelope<ResearchAnswer>>('/research/ask',data);
export const listConversations=()=>api.get<ApiEnvelope<unknown[]>>('/research/conversations');
export const createConversation=(data:Record<string,unknown>)=>api.post<ApiEnvelope<ResearchConversation>>('/research/conversations',data);
export const sendFeedback=(messageId:string,data:{rating:'POSITIVE'|'NEGATIVE';feedbackText?:string})=>api.post(`/research/messages/${messageId}/feedback`,data);
