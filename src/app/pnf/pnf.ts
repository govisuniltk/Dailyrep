import { Component, OnInit, OnDestroy } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-pnf',
  standalone: true,
  imports:[RouterLink],
  templateUrl: './pnf.html',
  styleUrls: ['./pnf.css']
})
export class Pnf implements OnInit, OnDestroy{

  ngOnInit(): void {
    document.body.classList.add('hide-layout');
  }

  ngOnDestroy(): void {
    document.body.classList.remove('hide-layout');
  }

}
