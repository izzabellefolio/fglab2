import { Component } from '@angular/core';

@Component({
  selector: 'cardComponent',
  imports: [],
  templateUrl: './card.html',
  styleUrl: './card.css'
})
export class Card {
  orderName: string = " ";
  orderNum: number = 0;
  orderIngredients: string = " ";

  updateOrderDetails(name: string, num: string, ingredients: string) {
    this.orderName = name;
    this.orderNum = Number(num);
    this.orderIngredients = ingredients;
  }
}