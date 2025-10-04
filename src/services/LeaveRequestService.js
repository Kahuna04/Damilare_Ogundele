import { LeaveRequestRepository } from "../repositories/LeaveRequestRepository.js";
import { EmployeeRepository } from "../repositories/EmployeeRepository.js";

export class LeaveRequestService {
  constructor(publisher) { this.repo = new LeaveRequestRepository(); this.empRepo = new EmployeeRepository(); this.publisher = publisher; }
  async create({ employeeId, startDate, endDate }) {
    const emp = await this.empRepo.findById(employeeId);
    if (!emp) throw Object.assign(new Error("Employee not found"), { status: 404 });
    const leave = await this.repo.create({ employeeId, startDate, endDate });
    await this.publisher.publishLeaveRequested({ id: leave.id, employeeId, startDate, endDate });
    return leave;
  }
  async get(id) { return this.repo.findById(id); }
}
