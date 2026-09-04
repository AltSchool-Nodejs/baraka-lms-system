// Api testing
const requester = require('supertest');
const app = require('../app')
const UserModel = require('./users.model');
const testDB = require('../tests/test-db');


const registerUserAndGetToken = async () => {
    const response = await requester(app).post('/api/auth/signup').send({
        name: 'dan',
        email: 'dani@mail.com',
        password: '12345678'
    })

    return response.body.token;
}

describe('Users Tests', () => { 
    // hooks
    beforeAll(testDB.connectTestDB);
    afterEach(testDB.clearTestDB);
    afterAll(testDB.closeTestDB);


    test('Get all users: /api/users/', async () => { 

        // get token to make request
        const token = await registerUserAndGetToken();

        const response = await requester(app).get('/api/users').set('Authorization', `Bearer ${token}`) // configure app

        // response is similar to the res object returned to the client, res.statusCode, res.body, res.headers 
        // assertions
        // assert status code
        expect(response.statusCode).toBe(200)
        // assert structure
        expect(response.body.data).toEqual(expect.any(Array))
    })
 })