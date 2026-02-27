const request = require('supertest');
const mongoose = require('mongoose');
const { MongoMemoryServer } = require('mongodb-memory-server');
let app;

describe('Auth APIs', () => {
  let mongo;
  beforeAll(async () => {
    mongo = await MongoMemoryServer.create();
    const uri = mongo.getUri();
    process.env.MONGO_URI = uri;
    app = require('../server');
    await mongoose.connect(uri);
  });
  afterAll(async () => {
    await mongoose.disconnect();
    await mongo.stop();
  });

  test('Register and login flow', async () => {
    const user = { name: 'Test User', email: 'u@example.com', password: 'password' };
    const res1 = await request(app).post('/api/v1/auth/register').send(user);
    expect(res1.status).toBe(201);
    expect(res1.body.token).toBeTruthy();

    const res2 = await request(app).post('/api/v1/auth/login').send({ email: user.email, password: user.password });
    expect(res2.status).toBe(200);
    expect(res2.body.token).toBeTruthy();
  }, 20000);
});
