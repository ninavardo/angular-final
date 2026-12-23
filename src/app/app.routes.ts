import { Routes } from '@angular/router';
import { adminGuard } from './guards/admin-guard';
import { authGuard } from './guards/auth-guard';
import { Account } from './pages/account/account';
import { Admin } from './pages/admin/admin';
import { Charging } from './pages/charging/charging';
import { Home } from './pages/home/home';
import { Login } from './pages/login/login';
import { ModelDetail } from './pages/model-detail/model-detail';
import { Register } from './pages/register/register';
import { Shop } from './pages/shop/shop';
import { TestDrive } from './pages/test-drive/test-drive';

export const routes: Routes = [
  { path: '', component: Home },
  { path: 'shop', component: Shop },
  { path: 'models/:slug', component: ModelDetail },
  { path: 'test-drive', component: TestDrive },
  { path: 'charging', component: Charging },
  { path: 'login', component: Login },
  { path: 'register', component: Register },
  { path: 'account', component: Account, canActivate: [authGuard] },
  { path: 'admin', component: Admin, canActivate: [authGuard, adminGuard] },
  { path: '**', redirectTo: '' },
];
