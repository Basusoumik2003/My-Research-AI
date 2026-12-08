import { Prisma } from '@prisma/client';
import { prisma } from './db.js';
import { AuthError } from './utils/errors.js';

const includeProfile = { interests: { orderBy: { normalizedName: 'asc' as const } }, qualifications: { orderBy: { createdAt: 'asc' as const } }, preference: true };
const normalize = (name: string) => name.trim().replace(/\s+/g, ' ').toLocaleLowerCase();

type ProfileCreateData = Omit<Prisma.ResearcherProfileUncheckedCreateInput, 'id' | 'authUserId' | 'profileCompleted' | 'deletedAt' | 'createdAt' | 'updatedAt'>;
type QualificationCreateData = Omit<Prisma.AcademicQualificationUncheckedCreateInput, 'id' | 'profileId' | 'createdAt' | 'updatedAt'>;
type PreferenceUpdateData = { preferredLanguage?: 'ENGLISH' | 'HINDI' | 'OTHER'; preferredCitationStyle?: 'APA' | 'MLA' | 'CHICAGO' | 'IEEE' | 'HARVARD' | 'OTHER'; preferredResearchFields?: string[]; preferredAnswerLength?: 'CONCISE' | 'BALANCED' | 'DETAILED'; enableResearchSuggestions?: boolean };

export async function createProfile(authUserId: string, data: ProfileCreateData) {
  const existing = await prisma.researcherProfile.findUnique({ where: { authUserId } });
  if (existing && !existing.deletedAt) throw new AuthError('PROFILE_EXISTS', 'Profile already exists', 409);
  return prisma.researcherProfile.create({ data: { ...data, authUserId, profileCompleted: false }, include: includeProfile });
}
export async function getProfile(authUserId: string) {
  const profile = await prisma.researcherProfile.findFirst({ where: { authUserId, deletedAt: null }, include: includeProfile });
  if (!profile) throw new AuthError('PROFILE_NOT_FOUND', 'Profile not found', 404);
  return profile;
}
export async function updateProfile(authUserId: string, data: Prisma.ResearcherProfileUpdateInput) {
  const profile = await getProfile(authUserId);
  return prisma.researcherProfile.update({ where: { id: profile.id }, data, include: includeProfile });
}
export async function deleteProfile(authUserId: string) {
  const profile = await getProfile(authUserId);
  await prisma.researcherProfile.update({ where: { id: profile.id }, data: { deletedAt: new Date() } });
}
export async function listInterests(authUserId: string) { return (await getProfile(authUserId)).interests; }
export async function addInterest(authUserId: string, name: string) {
  const profile = await getProfile(authUserId); const normalizedName = normalize(name);
  try { return await prisma.researchInterest.create({ data: { profileId: profile.id, name: name.trim().replace(/\s+/g, ' '), normalizedName } }); }
  catch (error) { if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === 'P2002') throw new AuthError('DUPLICATE_INTEREST', 'This research interest already exists', 409); throw error; }
}
export async function updateInterest(authUserId: string, interestId: string, name: string) {
  const profile = await getProfile(authUserId); const interest = await prisma.researchInterest.findFirst({ where: { id: interestId, profileId: profile.id } });
  if (!interest) throw new AuthError('INTEREST_NOT_FOUND', 'Research interest not found', 404);
  try { return await prisma.researchInterest.update({ where: { id: interestId }, data: { name: name.trim().replace(/\s+/g, ' '), normalizedName: normalize(name) } }); }
  catch (error) { if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === 'P2002') throw new AuthError('DUPLICATE_INTEREST', 'This research interest already exists', 409); throw error; }
}
export async function deleteInterest(authUserId: string, interestId: string) { const profile = await getProfile(authUserId); const result = await prisma.researchInterest.deleteMany({ where: { id: interestId, profileId: profile.id } }); if (!result.count) throw new AuthError('INTEREST_NOT_FOUND', 'Research interest not found', 404); }
export async function listQualifications(authUserId: string) { return (await getProfile(authUserId)).qualifications; }
export async function addQualification(authUserId: string, data: QualificationCreateData) { const profile = await getProfile(authUserId); return prisma.academicQualification.create({ data: { ...data, profileId: profile.id } }); }
export async function updateQualification(authUserId: string, id: string, data: Prisma.AcademicQualificationUpdateInput) { const profile = await getProfile(authUserId); const item = await prisma.academicQualification.findFirst({ where: { id, profileId: profile.id } }); if (!item) throw new AuthError('QUALIFICATION_NOT_FOUND', 'Academic qualification not found', 404); return prisma.academicQualification.update({ where: { id }, data }); }
export async function deleteQualification(authUserId: string, id: string) { const profile = await getProfile(authUserId); const result = await prisma.academicQualification.deleteMany({ where: { id, profileId: profile.id } }); if (!result.count) throw new AuthError('QUALIFICATION_NOT_FOUND', 'Academic qualification not found', 404); }
export async function getPreferences(authUserId: string) { const profile = await getProfile(authUserId); return prisma.researchPreference.upsert({ where: { profileId: profile.id }, create: { profileId: profile.id, preferredResearchFields: [] }, update: {} }); }
export async function updatePreferences(authUserId: string, data: PreferenceUpdateData) { const profile = await getProfile(authUserId); return prisma.researchPreference.upsert({ where: { profileId: profile.id }, create: { profileId: profile.id, preferredResearchFields: [], ...data }, update: data }); }
export async function completion(authUserId: string) { const profile = await getProfile(authUserId); const fields = [{ name: 'firstName', value: profile.firstName }, { name: 'lastName', value: profile.lastName }, { name: 'displayName', value: profile.displayName }, { name: 'researcherType', value: profile.researcherType }, { name: 'academicDomain', value: profile.academicDomain }, { name: 'bio', value: profile.bio }, { name: 'institutionName', value: profile.institutionName }, { name: 'researchInterests', value: profile.interests.length ? 'present' : null }]; const completed = fields.filter((field) => Boolean(field.value)).map((field) => field.name); const missing = fields.filter((field) => !field.value).map((field) => field.name); return { percentage: Math.round((completed.length / fields.length) * 100), completedFields: completed, missingRecommendedFields: missing, minimumSetupComplete: Boolean(profile.firstName && profile.lastName && profile.researcherType && profile.academicDomain) }; }
