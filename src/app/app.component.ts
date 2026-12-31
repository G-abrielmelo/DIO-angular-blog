import { Component } from '@angular/core';
import { RouterOutlet, RouterLink } from '@angular/router';

@Component({selector:'app-root',standalone:true,imports:[RouterOutlet,RouterLink],template:`<header><a routerLink="/">Meu Blog</a></header><main><router-outlet /></main>`})
export class AppComponent {}
