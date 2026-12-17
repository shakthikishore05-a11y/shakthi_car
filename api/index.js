import { app, initDatabase } from '../backend/server.js';

let dbReady = null;

export default async function handler(req, res) {
  if (!dbReady) {
    dbReady = initDatabase();
  }
  await dbReady;
  return app(req, res);
}
