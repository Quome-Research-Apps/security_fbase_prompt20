import { config } from 'dotenv';
config();

import '@/ai/flows/suggest-relevant-courses.ts';
import '@/ai/flows/incorporate-optional-degree-requirements.ts';