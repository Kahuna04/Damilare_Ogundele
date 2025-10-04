import Joi from "joi";
import { DepartmentService } from "../services/DepartmentService.js";
import { created, ok, fail } from "../utils/response.js";

const service = new DepartmentService();

export class DepartmentController {
  static async create(req, res) {
    const schema = Joi.object({ name: Joi.string().max(128).required() });
    const { error, value } = schema.validate(req.body);
    if (error) return fail(res, 400, error.message);
    const dept = await service.create(value);
    return created(res, dept);
  }

  static async get(req, res) {
    const dept = await service.get(Number(req.params.id));
    if (!dept) return fail(res, 404, "Department not found");
    return ok(res, dept);
  }
}
