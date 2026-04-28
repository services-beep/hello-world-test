'use strict';

const request = require('supertest');
const app = require('./server');

describe('GET /hello', () => {
  it('returns HTTP 200', async () => {
    const res = await request(app).get('/hello');
    expect(res.status).toBe(200);
  });

  it('returns JSON { greeting: "world" }', async () => {
    const res = await request(app).get('/hello');
    expect(res.headers['content-type']).toMatch(/json/);
    expect(res.body).toEqual({ greeting: 'world' });
  });

  it('returns correct greeting value', async () => {
    const res = await request(app).get('/hello');
    expect(res.body.greeting).toBe('world');
  });
});
