import { Router } from 'express';
import { createEmployee, getEmployees, updateEmployee, deleteEmployee } from './employeeController';

const router = Router();

router.post('/employees', createEmployee);
router.get('/employees', getEmployees);
router.put('/employees/:id', updateEmployee);
router.delete('/employees/:id', deleteEmployee);

export default router;