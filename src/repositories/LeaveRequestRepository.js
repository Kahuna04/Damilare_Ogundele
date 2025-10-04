import { LeaveRequest } from "../models/index.js";

export class LeaveRequestRepository {
  async create(payload) { return LeaveRequest.create(payload); }
  async updateStatus(id, status) {
    const [affected] = await LeaveRequest.update({ status }, { where: { id } });
    if (affected === 0) throw Object.assign(new Error("Leave request not found"), { status: 404 });
    return affected;
  }
  async findById(id) { return LeaveRequest.findByPk(id); }
}
