import { EmployeeRepository } from "../repositories/EmployeeRepository.js";
import { DepartmentRepository } from "../repositories/DepartmentRepository.js";

export class EmployeeService {
  constructor() { this.repo = new EmployeeRepository(); this.deptRepo = new DepartmentRepository(); }
  async create({ name, email, departmentId }) {
    const dept = await this.deptRepo.findById(departmentId);
    if (!dept) throw Object.assign(new Error("Department not found"), { status: 404 });
    return this.repo.create({ name, email, departmentId });
  }
  async get(id) { return this.repo.findById(id); }
  async listByDepartment(departmentId, page = 1, limit = 20) {
    const offset = (page - 1) * limit;
    return this.repo.listByDepartment(departmentId, offset, limit);
  }
}
