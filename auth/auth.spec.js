// Api testing
const requester = require('supertest');
const app = require('../app')
const UserModel = require('../users/users.model');
const testDB = require('../tests/test-db');

describe('Auth Tests', () => { 
    // hooks
    beforeAll(testDB.connectTestDB);
    afterEach(testDB.clearTestDB);
    afterAll(testDB.closeTestDB);


    test('Sign up user: /v1/auth/signup', async () => { 
        const payload = {
            name: 'dan',
            email: 'dani@mail.com',
            password: '12345678'
        }

        const response = await requester(app).post('/api/auth/signup').send(payload) // configure app

        // response is similar to the res object returned to the client, res.statusCode, res.body, res.headers 
        // assertions
        // assert status code
        expect(response.statusCode).toBe(201)
        // assert structure, token is returned
        expect(response.body.token).toEqual(expect.any(String))
        // assert password is not returned
        expect(response.body.data.password).toBe(undefined)
        // user is in the db
        const existingUser = await UserModel.findOne({ email: payload.email });

        expect(existingUser).not.toBeNull()
    })
 })