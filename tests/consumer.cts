import env = require('envcage');
const port: number = env.defineEnv({ PORT: env.t.port() }).PORT;
