const calc = require('./simple-add-fn')

describe('Calculation Tests', () => { // test suite

    test('should add numbers correctly', () => { // test case
        const value = calc.addNumbers(1, 2)
    
        // assertion
        expect(value).toBe(3)
    }) 
})

