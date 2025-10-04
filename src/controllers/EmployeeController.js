import Joi from "joi";
import { EmployeeService } from "../services/EmployeeService.js";
import { ok, created, fail } from "../utils/response.js";

const service = new EmployeeService();

export class EmployeeController {
  static async create(req, res) {
    const schema = Joi.object({ name: Joi.string().max(128).required(), email: Joi.string().email().required(), departmentId: Joi.number().integer().required() });
    const { error, value } = schema.validate(req.body);
    if (error) return fail(res, 400, error.message);
    const emp = await service.create(value);
    return created(res, emp);
  }

  static async get(req, res) {
    const emp = await service.get(Number(req.params.id));
    if (!emp) return fail(res, 404, "Employee not found");
    return ok(res, emp);
  }

  static async listByDepartment(req, res) {
    const schema = Joi.object({ page: Joi.number().integer().min(1).default(1), limit: Joi.number().integer().min(1).max(100).default(20) });
    const { error, value } = schema.validate(req.query);
    if (error) return fail(res, 400, error.message);
    const { count, rows } = await service.listByDepartment(Number(req.params.id), value.page, value.limit);
    return ok(res, rows, { page: value.page, limit: value.limit, total: count });
  }
}
