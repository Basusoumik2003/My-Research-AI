import { api } from '../client'; import type { ApiDocument, ApiEnvelope } from '../types';
export const listDocuments=(params?:Record<string,unknown>)=>api.get<ApiEnvelope<{items:ApiDocument[];pagination:unknown}>>('/documents',{params});
export const getDocument=(id:string)=>api.get<ApiEnvelope<ApiDocument>>(`/documents/${id}`);
export const initiateUpload=(data:{filename:string;mimeType:string;fileSizeBytes:number;projectId?:string;title?:string;description?:string})=>api.post<ApiEnvelope<{documentId:string;versionId:string;uploadSessionId:string;uploadUrl:string;requiredHeaders:Record<string,string>}>>('/documents/upload/initiate',data);
export const completeUpload=(uploadSessionId:string)=>api.post<ApiEnvelope<ApiDocument>>('/documents/upload/complete',{uploadSessionId});
export const getDownloadUrl=(id:string)=>api.post<ApiEnvelope<{url:string}>>(`/documents/${id}/download-url`);
export const deleteDocument=(id:string)=>api.delete(`/documents/${id}`);
export const updateDocument=(id:string,data:{title?:string;description?:string|null;projectId?:string|null})=>api.patch<ApiEnvelope<ApiDocument>>(`/documents/${id}`,data);
