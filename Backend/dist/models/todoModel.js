import { DataTypes, Model } from 'sequelize';
import { sequelize } from '../database';
export class Todo extends Model {
}
Todo.init({
    id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
    title: { type: DataTypes.STRING, allowNull: false },
    completed: { type: DataTypes.BOOLEAN, defaultValue: false }
}, { sequelize, modelName: 'Todo' });
sequelize.sync();
//# sourceMappingURL=todoModel.js.map