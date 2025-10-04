import express from "express";
import { DepartmentController } from "../controllers/DepartmentController.js";
import { EmployeeController } from "../controllers/EmployeeController.js";
import { LeaveRequestController } from "../controllers/LeaveRequestController.js";

export const apiRouter = express.Router();

apiRouter.post("/departments", DepartmentController.create);
apiRouter.get("/departments/:id", DepartmentController.get);
apiRouter.get("/departments/:id/employees", EmployeeController.listByDepartment);

apiRouter.post("/employees", EmployeeController.create);
apiRouter.get("/employees/:id", EmployeeController.get);

apiRouter.post("/leave-requests", LeaveRequestController.create);
apiRouter.get("/leave-requests/:id", LeaveRequestController.get);
