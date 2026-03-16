import { Routes } from '@angular/router';
import { Main } from './main/main';
import { Blog } from './blog/blog';
import { We } from './we/we';
import { Notfound } from './notfound/notfound';
import { Component } from '@angular/core';
import { Articles } from './articles/articles';
import { Article2 } from './article2/article2';
import { Art3 } from './art3/art3';
import { Blogs1 } from './blogs1/blogs1';
import { Blogs2 } from './blogs2/blogs2';

export const routes: Routes = [
    //{path:'',component:Main},
    {path:'',redirectTo:'main',pathMatch:'full'},
    {path:'main',component:Main, title:'Main' ,
        children:[
            {path:'articles',component:Articles, title:'Articles'},
            {path:'article2',component:Article2, title:'Article2'},
            {path:'art3',component:Art3, title:'Art3'}
        ]},
    {path:'blog',component:Blog, title:'Blog' , children:[
        {path:'blogs1',component:Blogs1, title:'Blogs1'},
        {path:'blogs2',component:Blogs2, title:'Blogs2'},
    ]},
    {path:'we',component:We, title:'We'},
    {path:'**',component:Notfound, title:'Not Found'}
];
