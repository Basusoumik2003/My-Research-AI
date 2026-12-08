import { Router } from 'express';
import { z } from 'zod';
import { requireAuth } from './middleware/auth.js';
import { AuthError } from './utils/errors.js';
import { addInterest, addQualification, completion, createProfile, deleteInterest, deleteProfile, deleteQualification, getPreferences, getProfile, listInterests, listQualifications, updateInterest, updatePreferences, updateProfile, updateQualification } from './userService.js';
import { interestSchema, preferenceSchema, profileCreateSchema, profileUpdateSchema, qualificationSchema, qualificationUpdateSchema } from './validators.js';

export const userRouter = Router(); userRouter.use(requireAuth);
const id = z.string().uuid();
const uid = (req: Express.Request) => { if (!req.authUserId) throw new AuthError('MISSING_AUTHENTICATION', 'Authentication required', 401); return req.authUserId; };
const ok = (res: any, data: unknown, message: string, status = 200) => res.status(status).json({ success: true, message, data });
const run = (handler: (req: any, res: any) => Promise<unknown>) => async (req: any, res: any, next: any) => { try { await handler(req, res); } catch (error) { next(error); } };

userRouter.post('/me/profile', run(async (req, res) => ok(res, await createProfile(uid(req), profileCreateSchema.parse(req.body)), 'Profile created successfully', 201)));
userRouter.get('/me/profile', run(async (req, res) => ok(res, await getProfile(uid(req)), 'Profile retrieved successfully')));
userRouter.patch('/me/profile', run(async (req, res) => ok(res, await updateProfile(uid(req), profileUpdateSchema.parse(req.body)), 'Profile updated successfully')));
userRouter.delete('/me/profile', run(async (req, res) => { await deleteProfile(uid(req)); res.status(204).send(); }));

userRouter.post('/me/interests', run(async (req, res) => ok(res, await addInterest(uid(req), interestSchema.parse(req.body).name), 'Research interest added successfully', 201)));
userRouter.get('/me/interests', run(async (req, res) => ok(res, await listInterests(uid(req)), 'Research interests retrieved successfully')));
userRouter.patch('/me/interests/:interestId', run(async (req, res) => ok(res, await updateInterest(uid(req), id.parse(req.params.interestId), interestSchema.parse(req.body).name), 'Research interest updated successfully')));
userRouter.delete('/me/interests/:interestId', run(async (req, res) => { await deleteInterest(uid(req), id.parse(req.params.interestId)); res.status(204).send(); }));

userRouter.post('/me/qualifications', run(async (req, res) => ok(res, await addQualification(uid(req), qualificationSchema.parse(req.body)), 'Academic qualification added successfully', 201)));
userRouter.get('/me/qualifications', run(async (req, res) => ok(res, await listQualifications(uid(req)), 'Academic qualifications retrieved successfully')));
userRouter.patch('/me/qualifications/:qualificationId', run(async (req, res) => ok(res, await updateQualification(uid(req), id.parse(req.params.qualificationId), qualificationUpdateSchema.parse(req.body)), 'Academic qualification updated successfully')));
userRouter.delete('/me/qualifications/:qualificationId', run(async (req, res) => { await deleteQualification(uid(req), id.parse(req.params.qualificationId)); res.status(204).send(); }));

userRouter.get('/me/preferences', run(async (req, res) => ok(res, await getPreferences(uid(req)), 'Research preferences retrieved successfully')));
userRouter.patch('/me/preferences', run(async (req, res) => ok(res, await updatePreferences(uid(req), preferenceSchema.parse(req.body)), 'Research preferences updated successfully')));
userRouter.get('/me/completion', run(async (req, res) => ok(res, await completion(uid(req)), 'Profile completion retrieved successfully')));
