const request = require('supertest');
const app = require('../src/app');
const pool = require('../src/db');

describe('POST /users (PostgreSQL integration)', () => {
  const createdUserIds = [];

  beforeAll(async () => {
    await pool.query(`
      CREATE TABLE IF NOT EXISTS users (
        id SERIAL PRIMARY KEY,
        name VARCHAR(100) NOT NULL,
        email VARCHAR(255) UNIQUE NOT NULL,
        password VARCHAR(255) NOT NULL,
        created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
      )
    `);
  });

  afterEach(async () => {
    if (createdUserIds.length) {
      await pool.query('DELETE FROM users WHERE id = ANY($1::int[])', [createdUserIds]);
      createdUserIds.length = 0;
    }
  });

  afterAll(async () => {
    await pool.end();
  });

  it('creates a user through the API and stores it in PostgreSQL', async () => {
    const email = `integration-${Date.now()}@example.com`;

    const response = await request(app)
      .post('/users')
      .send({ name: 'Ayesha Khan', email, password: 'safe-password-123' })
      .expect(201);

    createdUserIds.push(response.body.user.id);

    expect(response.body.user).toMatchObject({
      id: expect.any(Number),
      name: 'Ayesha Khan',
      email,
    });

    const storedUser = await pool.query(
      'SELECT id, name, email FROM users WHERE id = $1',
      [response.body.user.id],
    );

    expect(storedUser.rows).toHaveLength(1);
    expect(storedUser.rows[0]).toMatchObject({
      id: response.body.user.id,
      name: 'Ayesha Khan',
      email,
    });
  });
});
