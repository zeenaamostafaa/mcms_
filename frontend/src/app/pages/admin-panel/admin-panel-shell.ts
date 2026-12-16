import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { Navbar } from '../../components/navbar';

@Component({
  selector: 'app-admin-panel-shell',
  standalone: true,
  imports: [RouterModule, Navbar],
  templateUrl: './admin-panel-shell.html'
})
export class AdminPanelShell {}