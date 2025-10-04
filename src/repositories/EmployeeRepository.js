import { Employee, LeaveRequest } from "../models/index.js";

export class EmployeeRepository {
  async create(employeeInput) { return Employee.create(employeeInput); }
  async findById(id) { return Employee.findByPk(id, { include: [{ model: LeaveRequest }] }); }
  async listByDepartment(departmentId, offset, limit) {
    return Employee.findAndCountAll({ where: { departmentId }, offset, limit, order: [["id", "ASC"]] });
  }
}
