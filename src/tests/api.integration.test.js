import request from "supertest";
import { app } from "../app/app.js";
import { sequelize } from "../models/sequelize.js";
import { Department, Employee, LeaveRequest } from "../models/index.js";

beforeAll(async () => {
  process.env.NODE_ENV = "test";
  await sequelize.sync({ force: true });
});

afterAll(async () => {
  await sequelize.close();
});

test("POST /api/v1/departments and list employees by department", async () => {
  const depRes = await request(app).post("/api/v1/departments").send({ name: "Engineering" }).expect(201);
  const depId = depRes.body.data.id;

  const empRes = await request(app).post("/api/v1/employees").send({ name: "Alice", email: "alice@example.com", departmentId: depId }).expect(201);
  const empId = empRes.body.data.id;

  const listRes = await request(app).get(`/api/v1/departments/${depId}/employees?page=1&limit=10`).expect(200);
  expect(listRes.body.data.length).toBe(1);
  expect(listRes.body.data[0].id).toBe(empId);
});

test("POST /api/v1/leave-requests creates pending request", async () => {
  const dep = await Department.create({ name: "HR" });
  const emp = await Employee.create({ name: "Bob", email: "bob@example.com", departmentId: dep.id });

  const res = await request(app).post("/api/v1/leave-requests").send({ employeeId: emp.id, startDate: "2025-01-01", endDate: "2025-01-02" }).expect(201);
  const id = res.body.data.id;
  const lr = await LeaveRequest.findByPk(id);
  expect(lr.status).toBe("PENDING");
});
