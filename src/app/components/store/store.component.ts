import { Component } from '@angular/core';
import { StoreService } from '../../services/store.service';
import { CommonModule, CurrencyPipe } from '@angular/common';
import { PageEvent } from '@angular/material/paginator';
import { MatPaginatorModule } from '@angular/material/paginator';
import { MatButtonModule } from '@angular/material/button';
import { ItemComponent } from './item/item.component';
import { AuthService } from '../../services/auth.service';
import { Router } from '@angular/router';
import Swal from 'sweetalert2';
import { ItemSummary } from '../../model/models';

@Component({
  selector: 'app-store',
  imports: [CommonModule, MatPaginatorModule, MatButtonModule, ItemComponent,CurrencyPipe],
  templateUrl: './store.component.html',
  styleUrls: ['./store.component.css']
})
export class StoreComponent {
items: ItemSummary[] = [];
  selectedItemId: number | null = null;
  isLoadingItems: boolean = false;

  currentPage = 1;
  pageSize = 5;
  totalCount = 0;
  totalPages = 0;

  constructor(private storeService: StoreService,private authService:AuthService,private router:Router) {}

  ngOnInit(): void {
    this.loadItems(this.currentPage);
  }

  loadItems(page: number) {
  this.isLoadingItems = true;
  this.storeService.getPagedItems(page, this.pageSize).subscribe({
    next: (res) => {
      this.items = res.items;        
      this.totalCount = res.totalCount;
      this.totalPages = Math.ceil(this.totalCount / this.pageSize);
      this.isLoadingItems = false;
    },
    error: (err) => {
      console.error('Error loading items', err);
      this.isLoadingItems = false;
    }
  });
}
  onPageChange(event: PageEvent) {
    this.currentPage = event.pageIndex + 1;
    this.pageSize = event.pageSize;
    this.loadItems(this.currentPage);
  }

  viewItem(id: number) {
    this.selectedItemId = id;
  }

  closeModal() {
    this.selectedItemId = null;
  }

  goToPage(page: number) {
    if (page < 1 || page > this.totalPages) return;
    this.currentPage = page;
    this.loadItems(page);
  }
  logout() {
  Swal.fire({
    title: 'Are you sure?',
    text: 'You will be logged out!',
    icon: 'warning',
    showCancelButton: true,
    confirmButtonColor: '#d33',
    cancelButtonColor: '#3085d6',
    confirmButtonText: 'Yes, logout!',
    cancelButtonText: 'Cancel'
  }).then((result) => {
    if (result.isConfirmed) {
      this.authService.logout();
      Swal.fire('Logged out!', 'You have been successfully logged out.', 'success')
        .then(() => {
          this.router.navigate(['/login']);
        });
    }
  });
}

}
