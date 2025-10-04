import { DataTypes } from "sequelize";
import { sequelize } from "./sequelize.js";

export const Department = sequelize.define("Department", {
  id: { type: DataTypes.BIGINT.UNSIGNED, autoIncrement: true, primaryKey: true },
  name: { type: DataTypes.STRING(128), allowNull: false, unique: true }
}, { tableName: "departments", underscored: true, timestamps: true, createdAt: "created_at", updatedAt: false });

export const Employee = sequelize.define("Employee", {
  id: { type: DataTypes.BIGINT.UNSIGNED, autoIncrement: true, primaryKey: true },
  name: { type: DataTypes.STRING(128), allowNull: false },
  email: { type: DataTypes.STRING(191), allowNull: false, unique: true },
  departmentId: { type: DataTypes.BIGINT.UNSIGNED, allowNull: false, field: "department_id" }
}, { tableName: "employees", underscored: true, timestamps: true, createdAt: "created_at", updatedAt: false, indexes: [ { fields: ["department_id"] }, { unique: true, fields: ["email"] } ] });

export const LeaveRequest = sequelize.define("LeaveRequest", {
  id: { type: DataTypes.BIGINT.UNSIGNED, autoIncrement: true, primaryKey: true },
  employeeId: { type: DataTypes.BIGINT.UNSIGNED, allowNull: false, field: "employee_id" },
  startDate: { type: DataTypes.DATEONLY, allowNull: false, field: "start_date" },
  endDate: { type: DataTypes.DATEONLY, allowNull: false, field: "end_date" },
  status: { type: DataTypes.ENUM("PENDING", "APPROVED", "REJECTED"), allowNull: false, defaultValue: "PENDING" }
}, { tableName: "leave_requests", underscored: true, timestamps: true, createdAt: "created_at", updatedAt: false, indexes: [ { fields: ["employee_id"] }, { fields: ["status"] } ] });

Department.hasMany(Employee, { foreignKey: "department_id" });
Employee.belongsTo(Department, { foreignKey: "department_id" });

Employee.hasMany(LeaveRequest, { foreignKey: "employee_id" });
LeaveRequest.belongsTo(Employee, { foreignKey: "employee_id" });

export async function syncAssociations() {
  await sequelize.sync();
}
