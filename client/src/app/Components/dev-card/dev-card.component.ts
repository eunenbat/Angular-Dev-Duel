import { Component, OnInit, Input } from '@angular/core';
import comparisonModel from 'src/app/models/comparisonModel';
import userModel from 'src/app/models/userModel';

@Component({
  selector: 'app-dev-card',
  templateUrl: './dev-card.component.html',
  styleUrls: ['./dev-card.component.css']
})
export class DevCardComponent implements OnInit {

  constructor() { }

  ngOnInit(): void {
  }
  @Input() userData?: userModel;
  @Input() devComp?: comparisonModel;
}
