import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { posts } from '../../data/posts';

@Component({selector:'app-home',standalone:true,imports:[RouterLink],template:`<h1>Posts</h1>@for (post of posts; track post.id) {<article><h2><a [routerLink]="['/post', post.id]">{{ post.title }}</a></h2><p>{{ post.description }}</p></article>}`})
export class HomeComponent { posts = posts; }
