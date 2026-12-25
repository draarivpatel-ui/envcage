import { defineEnv, t } from 'envcage';
const port: number = defineEnv({ PORT: t.port() }).PORT;
