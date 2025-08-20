import { CommonModule, CurrencyPipe } from '@angular/common';
import { Component, Input, Output, EventEmitter, OnInit } from '@angular/core';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { StoreService } from '../../../services/store.service';
import { ItemDetail } from '../../../model/models';

@Component({
  selector: 'app-item',
  standalone: true,
  imports: [CommonModule, MatProgressSpinnerModule,CurrencyPipe],
  templateUrl: './item.component.html',
  styleUrls: ['./item.component.css']
})
export class ItemComponent implements OnInit {
  @Input() itemId!: number;
  @Output() close = new EventEmitter<void>();
item: ItemDetail | null = null;

  isLoadingItem: boolean = false;
  constructor(private storeService: StoreService) {}

  ngOnInit() {
    if (this.itemId) this.fetchItem(this.itemId);
  }

  fetchItem(id: number) {
    this.isLoadingItem = true;
    this.storeService.getItemById(id).subscribe({
      next: (res) => {
        this.item = res;
        this.isLoadingItem = false;
      },
      error: () => {
        this.isLoadingItem = false;
      }
    });
  }

  closeDetails() {
    this.close.emit();
  }

}
