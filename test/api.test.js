const request = require('supertest');
const app = require('../api');
const { bankDb } = require('../db/bankDb');

let initialDb;

describe('API - Testes de Integração da Rota POST /transfer', () => {
   
    beforeEach(() => {
        initialDb = JSON.parse(JSON.stringify(bankDb.getUsers()));
    });

    afterEach(() => {
        bankDb.setUsers(initialDb);
    });

    
    test('1. Deve retornar HTTP 200 e realizar a transferência com sucesso', async () => {
        await request(app)
            .post('/transfer')
            .send({ fromId: 1, toId: 2, amount: 100 })
            .expect(200);

        expect(bankDb.getUsers()[1].balance).toBe(900);
    });

    test('2. Deve retornar HTTP 400 se faltar o campo amount no JSON', async () => {
        const response = await request(app)
            .post('/transfer')
            .send({ fromId: 1, toId: 2 })
            .expect(400); 

        expect(response.body.error).toBe('Campos fromId, toId e amount são obrigatórios.');
    });

    test('3. Deve retornar HTTP 400 e erro de usuário não encontrado para fromId inexistente', async () => {
        const response = await request(app)
            .post('/transfer')
            .send({ fromId: 999, toId: 2, amount: 100 })
            .expect(400);

        expect(response.body.error).toBe('Usuário de origem não encontrado.');
    });

    
    test('4. Deve retornar HTTP 400 e erro de saldo insuficiente', async () => {
        const response = await request(app)
            .post('/transfer')
            .send({ fromId: 1, toId: 2, amount: 5000 })
            .expect(400);

        expect(response.body.error).toBe('Saldo Insuficiente');
    });
    
   
    test.each([0, -100])('5. Deve retornar HTTP 400 para transferência de valor inválido (%d)', async (amount) => {
        const response = await request(app)
            .post('/transfer')
            .send({ fromId: 1, toId: 2, amount })
            .expect(400);

        expect(response.body.error).toBe('O valor da transferência deve ser positivo.');
    });
});