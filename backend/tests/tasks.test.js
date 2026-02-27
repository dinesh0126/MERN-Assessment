const request = require('supertest');
const mongoose = require('mongoose');
const { MongoMemoryServer } = require('mongodb-memory-server');
let app;

describe('Tasks APIs', () => {
  let mongo;
  let token;
  beforeAll(async () => {
    mongo = await MongoMemoryServer.create();
    const uri = mongo.getUri();
    process.env.MONGO_URI = uri;
    app = require('../server');
    await mongoose.connect(uri);
    // create user
    await request(app).post('/api/v1/auth/register').send({ name: 'Task User', email: 't@example.com', password: 'password' });
    const login = await request(app).post('/api/v1/auth/login').send({ email: 't@example.com', password: 'password' });
    token = login.body.token;
  });
  afterAll(async () => {
    await mongoose.disconnect();
    await mongo.stop();
  });

  test('Create, read, update, delete task', async () => {
    const create = await request(app).post('/api/v1/tasks').set('Authorization', `Bearer ${token}`).send({ title: 'Task 1', description: 'desc' });
    expect(create.status).toBe(201);
    const id = create.body._id;

    const list = await request(app).get('/api/v1/tasks').set('Authorization', `Bearer ${token}`);
    expect(list.status).toBe(200);
    expect(list.body.length).toBeGreaterThan(0);

    const upd = await request(app).put(`/api/v1/tasks/${id}`).set('Authorization', `Bearer ${token}`).send({ title: 'Updated' });
    expect(upd.status).toBe(200);
    expect(upd.body.title).toBe('Updated');

    const del = await request(app).delete(`/api/v1/tasks/${id}`).set('Authorization', `Bearer ${token}`);
    expect(del.status).toBe(200);
  }, 20000);
});
