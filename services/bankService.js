const { bankDb } = require('../db/bankDb');


const transfer = (fromId, toId, amount) => {
    
    if (!amount || typeof amount !== 'number' || amount <= 0) {
        return { success: false, message: 'O valor da transferência deve ser positivo.' };
    }
    

    const fromUser = bankDb.getUsers()[fromId];
    const toUser = bankDb.getUsers()[toId];

    if (!fromUser) {
        return { success: false, message: 'Usuário de origem não encontrado.' };
    }
    if (!toUser) {
        return { success: false, message: 'Usuário de destino não encontrado.' };
    }

    
    if (fromUser.balance < amount) {
        return { success: false, message: 'Saldo Insuficiente' };
    }

   
    fromUser.balance -= amount;
    toUser.balance += amount;

    
    bankDb.setUsers({
        ...bankDb.getUsers(),
        [fromId]: fromUser,
        [toId]: toUser,
    });

    return { success: true, message: 'Transferência realizada com sucesso' };
};

module.exports = {
    transfer
};