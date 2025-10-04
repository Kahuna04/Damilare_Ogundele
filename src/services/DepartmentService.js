import { DepartmentRepository } from "../repositories/DepartmentRepository.js";

export class DepartmentService {
  constructor() { this.repo = new DepartmentRepository(); }
  async create({ name }) { return this.repo.create({ name }); }
  async get(id) { return this.repo.findById(id); }
}
