import { Component, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { posts } from '../../data/posts';

@Component({selector:'app-post',standalone:true,template:`<article><h1>{{ post?.title }}</h1><p>{{ post?.content }}</p></article>`})
export class PostComponent { private route = inject(ActivatedRoute); post = posts.find(p => p.id === this.route.snapshot.paramMap.get('id')); }
