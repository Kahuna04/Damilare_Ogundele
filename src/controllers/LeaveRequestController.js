import Joi from "joi";
import { LeaveRequestService } from "../services/LeaveRequestService.js";
import { created, ok, fail } from "../utils/response.js";
import { LeaveQueuePublisher } from "../queues/rabbitmq.js";

const publisher = new LeaveQueuePublisher();
const service = new LeaveRequestService(publisher);

export class LeaveRequestController {
  static async create(req, res) {
    const schema = Joi.object({ employeeId: Joi.number().integer().required(), startDate: Joi.date().required(), endDate: Joi.date().required() });
    const { error, value } = schema.validate(req.body);
    if (error) return fail(res, 400, error.message);
    const lr = await service.create(value);
    return created(res, lr);
  }

  static async get(req, res) {
    const lr = await service.get(Number(req.params.id));
    if (!lr) return fail(res, 404, "Leave request not found");
    return ok(res, lr);
  }
}
