import { Component } from '@angular/core';
import { RouterOutlet, RouterLinkWithHref } from "@angular/router";
import { Articles } from '../articles/articles';
import { Article2 } from '../article2/article2';
import { Art3 } from '../art3/art3';

@Component({
  selector: 'app-main',
  imports: [Articles, Article2, Art3, RouterOutlet, RouterLinkWithHref],
  templateUrl: './main.html',
  styleUrl: './main.css',
})
export class Main {

}
