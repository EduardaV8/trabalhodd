
let users = {
    1: { name: 'Alice', balance: 1000 },
    2: { name: 'Bob', balance: 500 },
    3: { name: 'Charlie', balance: 200 }
};


const bankDb = {

    getUsers: () => {
        return users;
    },
    
    setUsers: (newUsers) => {
        users = newUsers;
    }
};

module.exports = {
    bankDb
};