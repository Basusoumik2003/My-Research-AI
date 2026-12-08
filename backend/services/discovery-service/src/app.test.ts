import { describe, expect, it } from 'vitest';
import { app } from './app.js';
describe('discovery service', () => { it('creates the Express application', () => expect(app).toBeDefined()); });
