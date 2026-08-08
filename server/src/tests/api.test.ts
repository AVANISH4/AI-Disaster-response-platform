import request from 'supertest';
import app from '../index';

describe('RescueSphere AI API Integration Tests', () => {
  it('GET /api/incidents should return initial incidents list', async () => {
    const res = await request(app).get('/api/incidents');
    expect(res.status).toBe(200);
    expect(res.body).toHaveProperty('incidents');
    expect(Array.isArray(res.body.incidents)).toBe(true);
    expect(res.body.incidents.length).toBeGreaterThan(0);
  });

  it('POST /api/incidents/sos should trigger SOS distress signal', async () => {
    const res = await request(app).post('/api/incidents/sos').send({
      lat: 40.7128,
      lng: -74.006,
      name: 'Test Citizen SOS',
      message: 'Trapped in building storm basement',
    });
    expect(res.status).toBe(201);
    expect(res.body).toHaveProperty('incident');
    expect(res.body.incident.priority).toBe('Critical');
  });

  it('POST /api/ai/chatbot should return AI emergency guidance', async () => {
    const res = await request(app).post('/api/ai/chatbot').send({
      query: 'How to do CPR on an adult?',
      lang: 'en',
    });
    expect(res.status).toBe(200);
    expect(res.body).toHaveProperty('answer');
    expect(res.body.answer).toContain('CPR');
  });

  it('GET /api/resources should return inventory items', async () => {
    const res = await request(app).get('/api/resources');
    expect(res.status).toBe(200);
    expect(res.body).toHaveProperty('resources');
    expect(Array.isArray(res.body.resources)).toBe(true);
  });

  it('GET /api/reports/summary should return dashboard analytics metrics', async () => {
    const res = await request(app).get('/api/reports/summary');
    expect(res.status).toBe(200);
    expect(res.body).toHaveProperty('totalIncidentsReported');
    expect(res.body).toHaveProperty('livesSavedCount');
  });
});
