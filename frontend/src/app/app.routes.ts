import { Routes } from '@angular/router';
import { Login } from './pages/login/login';
import { Register } from './pages/register/register';
import { Home } from './pages/home/home';
import { CourseDetails } from './pages/course-details/course-details';
import { Profile } from './pages/profile/profile';
import { MyEnrollments } from './pages/my-enrollments/my-enrollments';
import { Dashboard } from './pages/dashboard/dashboard';
import { MyGrades } from './pages/my-grades/my-grades';
import { MyCourses } from './pages/my-courses/my-courses';
import { ManageCourse } from './pages/manage-course/manage-course';
import { MyLessons } from './pages/my-lessons/my-lessons';
import { AdminPanelShell } from './pages/admin-panel/admin-panel-shell';
import { UsersTab } from './pages/admin-panel/users-tab';
import { TokensTab } from './pages/admin-panel/tokens-tab';
import { Submissions } from './pages/submissions/submissions';
import { PaymentSuccess } from './pages/payment-success/payment-success';
import { authGuard } from './guards/auth.guard';

export const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  { path: 'login', component: Login },
  { path: 'register', component: Register },
  { path: 'home', component: Home, canActivate: [authGuard] },
  { path: 'course/:id', component: CourseDetails, canActivate: [authGuard] },
  { path: 'profile', component: Profile, canActivate: [authGuard] },
  { path: 'my-enrollments', component: MyEnrollments, canActivate: [authGuard] },
  { path: 'dashboard', component: Dashboard, canActivate: [authGuard] },
  { path: 'my-grades', component: MyGrades, canActivate: [authGuard] },
  { path: 'my-courses', component: MyCourses, canActivate: [authGuard] },
  { path: 'manage-course/:id', component: ManageCourse, canActivate: [authGuard] },
  { path: 'my-lessons', component: MyLessons, canActivate: [authGuard] },
  {
  path: 'admin-panel',
  component: AdminPanelShell,
  canActivate: [authGuard],
  children: [
    { path: '', redirectTo: 'users', pathMatch: 'full' },
    { path: 'users', component: UsersTab },
    { path: 'tokens', component: TokensTab }
  ]
},
  { path: 'submissions', component: Submissions, canActivate: [authGuard] },
  { path: 'payment-success', component: PaymentSuccess, canActivate: [authGuard] },
];