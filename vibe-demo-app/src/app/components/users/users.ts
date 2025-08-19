import { Component, OnInit, ViewChild } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatTableModule } from '@angular/material/table';
import { MatMenuModule } from '@angular/material/menu';
import { MatDividerModule } from '@angular/material/divider';
import { MatPaginatorModule, MatPaginator } from '@angular/material/paginator';
import { MatOptionModule } from '@angular/material/core';
import { CommonModule } from '@angular/common';

interface User {
  id: number;
  name: string;
  email: string;
  role: string;
  status: string;
  lastLogin: string;
}

@Component({
  selector: 'app-users',
  standalone: true,
  imports: [
    CommonModule,
    MatCardModule,
    MatIconModule,
    MatButtonModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatTableModule,
    MatMenuModule,
    MatDividerModule,
    MatPaginatorModule,
    MatOptionModule
  ],
  templateUrl: './users.html',
  styleUrl: './users.css'
})
export class UsersComponent implements OnInit {
  @ViewChild(MatPaginator) paginator!: MatPaginator;

  users: User[] = [
    { id: 1, name: 'John Doe', email: 'john.doe@example.com', role: 'admin', status: 'active', lastLogin: '2024-01-15 10:30' },
    { id: 2, name: 'Jane Smith', email: 'jane.smith@example.com', role: 'user', status: 'active', lastLogin: '2024-01-14 15:45' },
    { id: 3, name: 'Bob Johnson', email: 'bob.johnson@example.com', role: 'moderator', status: 'active', lastLogin: '2024-01-13 09:20' },
    { id: 4, name: 'Alice Brown', email: 'alice.brown@example.com', role: 'user', status: 'inactive', lastLogin: '2024-01-10 14:15' },
    { id: 5, name: 'Charlie Wilson', email: 'charlie.wilson@example.com', role: 'user', status: 'suspended', lastLogin: '2024-01-08 11:30' },
    { id: 6, name: 'Diana Davis', email: 'diana.davis@example.com', role: 'admin', status: 'active', lastLogin: '2024-01-15 08:45' },
    { id: 7, name: 'Edward Miller', email: 'edward.miller@example.com', role: 'user', status: 'active', lastLogin: '2024-01-14 16:20' },
    { id: 8, name: 'Fiona Garcia', email: 'fiona.garcia@example.com', role: 'moderator', status: 'active', lastLogin: '2024-01-12 13:10' }
  ];

  displayedColumns: string[] = ['avatar', 'name', 'role', 'status', 'lastLogin', 'actions'];

  ngOnInit() {
    // Component initialization
  }
}
