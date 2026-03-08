import { Component, input, signal } from '@angular/core';

@Component({
  selector: 'app-color-box',
  imports: [],
  templateUrl: './color-box.html',
  styleUrls: ['./color-box.css'],  // תיקון ל-styleUrls
})
export class ColorBox {
  isActive = true;  // אם לא משומש, מחק
  borderColor = signal('black');
  isColor = input<boolean>(false);  // הוסף טיפוס וערך ברירת מחדל

  onClick() {
    console.log("hhhhhhh");
    
    if (this.isColor()) {
      this.borderColor.set('green');
    } else {
      this.borderColor.set('red');
    }
    console.log(this.borderColor());
  }
}