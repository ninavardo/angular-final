import { ChangeDetectionStrategy, Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { NgClass } from '@angular/common';
import { RouterLink } from '@angular/router';
import { User } from '../../models/user';
import { AuthService } from '../../services/auth';

@Component({
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [RouterLink, NgClass],
  selector: 'app-sidebar',
  styleUrl: './sidebar.css',
  templateUrl: './sidebar.html',
})
export class Sidebar implements OnInit {
  @Input() open = false;
  @Output() closeMenu = new EventEmitter<void>();
  user: User | null = null;

  constructor(private auth: AuthService) {}

  ngOnInit(): void {
    this.auth.currentUser.subscribe((user) => {
      this.user = user;
    });
  }

  close(): void {
    this.closeMenu.emit();
  }

  logout(): void {
    this.auth.logout();
    this.close();
  }
}
