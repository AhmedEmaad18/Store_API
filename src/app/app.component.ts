import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { Router, Event, NavigationStart, NavigationEnd, NavigationCancel, NavigationError, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports:[RouterOutlet,CommonModule],
  templateUrl: './app.component.html',
})
export class AppComponent {
  isLoading = false;

  
}
