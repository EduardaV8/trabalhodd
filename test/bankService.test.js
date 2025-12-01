const { transfer } = require('../services/bankService');
const { bankDb } = require('../db/bankDb');

let initialDb; 

describe('bankService - Testes Unitários de Lógica de Transferência', () => {
   
    beforeEach(() => {
        initialDb = JSON.parse(JSON.stringify(bankDb.getUsers())); 
    });

    afterEach(() => {
        bankDb.setUsers(initialDb); 
    });

    
    test('1. Deve transferir um valor válido e atualizar saldos corretamente', () => {
        const fromId = 1; // Saldo inicial: 1000
        const toId = 2;   // Saldo inicial: 500
        const amount = 100;

        const result = transfer(fromId, toId, amount);

        expect(result.success).toBe(true);
        expect(bankDb.getUsers()[fromId].balance).toBe(900); // 1000 - 100
        expect(bankDb.getUsers()[toId].balance).toBe(600);  // 500 + 100
    });

    
    test('2. Não deve transferir se o saldo for insuficiente', () => {
        const fromId = 1; 
        const amount = 1500; 

        const result = transfer(fromId, 2, amount);

        expect(result.success).toBe(false);
        expect(result.message).toBe('Saldo Insuficiente');
        expect(bankDb.getUsers()[fromId].balance).toBe(1000); // Saldo Inalterado
    });

   
    test.each([0, -100])('3 & 4. Não deve transferir valor igual ou menor que zero (%d)', (amount) => {
        const result = transfer(1, 2, amount);

        expect(result.success).toBe(false);
        expect(result.message).toBe('O valor da transferência deve ser positivo.');
        expect(bankDb.getUsers()[1].balance).toBe(1000); // Saldo Inalterado
    });

   
    test('5. Não deve transferir se o usuário de origem não existir', () => {
        const result = transfer(999, 2, 100); 
        expect(result.success).toBe(false);
        expect(result.message).toBe('Usuário de origem não encontrado.');
    });

   
    test('6. Não deve transferir se o usuário de destino não existir', () => {
        const result = transfer(1, 888, 100); 
        expect(result.success).toBe(false);
        expect(result.message).toBe('Usuário de destino não encontrado.');
        expect(bankDb.getUsers()[1].balance).toBe(1000); // Saldo Inalterado
    });
});