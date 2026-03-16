import { Component } from '@angular/core';
import { RouterOutlet } from "@angular/router";
import { Blogs1 } from '../blogs1/blogs1';
import { Blogs2 } from '../blogs2/blogs2';

@Component({
  selector: 'app-blog',
  imports: [Blogs1,Blogs2,RouterOutlet],
  templateUrl: './blog.html',
  styleUrl: './blog.css',
})
export class Blog {

}
