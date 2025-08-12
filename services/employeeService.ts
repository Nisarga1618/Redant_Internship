import { Employee } from '../models/employee';

export const createEmployee = async (employeeData: { name: string; email: string; department: string }) => {
  const employee = new Employee(employeeData);
  return await employee.save();
};

export const getEmployees = async () => {
  return await Employee.find();
};

export const updateEmployeeById = async (id: string, employeeData: { name: string; email: string; department: string }) => {
  return await Employee.findByIdAndUpdate(id, employeeData, { new: true });
};

export const deleteEmployeeById = async (id: string) => {
  return await Employee.findByIdAndDelete(id);
};