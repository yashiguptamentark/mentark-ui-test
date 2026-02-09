import { getRedisClient } from './client';

export async function setSession(userId: string, sessionData: any, ttl: number = 3600) {
  const client = await getRedisClient();
  await client.setEx(`session:${userId}`, ttl, JSON.stringify(sessionData));
}

export async function getSession(userId: string) {
  const client = await getRedisClient();
  const data = await client.get(`session:${userId}`);
  return data ? JSON.parse(data) : null;
}

export async function deleteSession(userId: string) {
  const client = await getRedisClient();
  await client.del(`session:${userId}`);
}

export async function updateSession(userId: string, updates: Partial<any>, ttl: number = 3600) {
  const existing = await getSession(userId);
  if (existing) {
    await setSession(userId, { ...existing, ...updates }, ttl);
  }
}
