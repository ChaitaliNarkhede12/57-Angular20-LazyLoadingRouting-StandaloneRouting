import { Routes } from '@angular/router';
import { Employee } from './employee/employee';
import { Department } from './department/department';

export const homeRoutes: Routes = [
  {
    path: 'employee',
    loadChildren: () => import('./employee/employee.routes').then(m=>m.employeeRoutes)
  },
  {
    path: 'department',
    loadChildren: () => import('./department/department.routes').then(m => m.departmentRoutes)
  },
];
