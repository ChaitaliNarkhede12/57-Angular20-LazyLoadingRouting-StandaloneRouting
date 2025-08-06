import { Routes } from '@angular/router';
import { Department } from './department';
import { DepartmentList } from './department-list/department-list';
import { DepartmentDetails } from './department-details/department-details';

export const departmentRoutes: Routes = [
  {
    path: '',
    component: Department
  },
  {
    path: 'list',
    component: DepartmentList
  },
  {
    path: 'details',
    component: DepartmentDetails
  },
];
