// TASK 1
var arr = [1, 3, 6, 230];
var sum = 0;

for (var i = 0; i < arr.length; i++) {
    sum += arr[i];
}

document.write(sum + "</br>"); 

// TASK 2
var arr = [1, 2, 3, 4];

var sum = 0;

for (var i = 0; i < arr.length; i++) {
  sum += arr[i];
}

var average = sum / arr.length;

document.write("Average:", average  + "</br>" );




//TASK 4
// conditions

var amount = 6000;
var discount = 0;

if (amount > 5000) {
    discount = amount * 0.20;
} 
else if (amount > 2000) {
    discount = amount * 0.10;
} 
else {
    discount = 0;
}

var finalPrice = amount - discount;

document.write(" Discount:", discount  + "</br>");
document.write(" Final Price:", finalPrice);