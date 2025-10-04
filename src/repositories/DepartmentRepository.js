import { Department } from "../models/index.js";

export class DepartmentRepository {
  async create(departmentInput) { return Department.create(departmentInput); }
  async findById(id) { return Department.findByPk(id); }
}
