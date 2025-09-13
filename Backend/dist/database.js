import { Sequelize } from 'sequelize';
export const sequelize = new Sequelize('todo_db', 'username', 'password', {
    host: 'localhost',
    dialect: 'mariadb',
});
export const testDB = async () => {
    try {
        await sequelize.authenticate();
        console.log('Database connected');
    }
    catch (err) {
        console.error('Unable to connect:', err);
    }
};
//# sourceMappingURL=database.js.map