import { Routes } from '@angular/router';
import { EmployeeDetails } from './employee-details/employee-details';
import { EmployeeList } from './employee-list/employee-list';
import { Employee } from './employee';

export const employeeRoutes: Routes = [
  {
    path: '',
    component: Employee
  },
  {
    path: 'list',
    component: EmployeeList
  },
  {
    path: 'details',
    component: EmployeeDetails
  },
];
