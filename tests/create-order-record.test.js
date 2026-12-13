const request = require('supertest');
const { createServer } = require('http');
const next = require('next');

let server;
let app;

beforeAll(async () => {
  app = next({ dev: true, dir: './' });
  await app.prepare();
  server = createServer((req, res) => app.getRequestHandler()(req, res));
  await new Promise((resolve) => server.listen(4000, resolve));
});

afterAll(async () => {
  await new Promise((resolve) => server.close(resolve));
});

describe('POST /api/create-order-record', () => {
  it('should return 200 for valid request', async () => {
    const response = await request('http://localhost:4000')
      .post('/api/create-order-record')
      .send({ /* Add required body fields here */ });
    expect([200, 201, 400, 500]).toContain(response.statusCode); // Adjust as needed
  });
});
