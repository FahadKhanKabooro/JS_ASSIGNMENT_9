//                                Section 1: if / else Basics (1–8)

/*
                                          Section 1: if / else Basics (1–8)

1.                              if statement kya hoti hai?

`if` statement condition check karti hai.
Agar condition `true` ho to code execute hota hai.

---

### 2. else ka use kab hota hai?

`else` tab use hota hai jab `if` condition false ho.

---

3.                                              Simple example (positive number)


let num = 5;

if (num > 0) {
  console.log("Positive");
}


---

 4.                                          Even ya Odd program


let num = 4;

if (num % 2 === 0) {
  console.log("Even");
} else {
  console.log("Odd");
}


---

5.                                        Output kya hoga?


let x = 10;

if (x > 5) {
  console.log("Big");
} else {
  console.log("Small");
}


Output:

Big

---

6.                                            Output kya hoga?


let x = 2;

if (x > 5) {
  console.log("Yes");
} else {
  console.log("No");
}


Output:
No
```

---

7.                                        Age check program


let age = 20;

if (age >= 18) {
  console.log("Allowed");
} else {
  console.log("Not Allowed");
}


---

8.                  Agar condition false ho to kya execute hota hai?

`else` block execute hota hai.

---

                                               Section 2: else if Ladder (9–15)

9.                                            else if kya hota hai?

`else if` multiple conditions check karne ke liye use hota hai.

---

10.                                  Kab use karte hain?

Jab ek se zyada conditions check karni ho.

---

11.                                             Grade system program


let marks = 85;

if (marks >= 90) {
  console.log("A");
} else if (marks >= 70) {
  console.log("B");
} else {
  console.log("C");
}


---

12.                                   Output kya hoga?


let marks = 75;

if (marks >= 90) {
  console.log("A");
} else if (marks >= 70) {
  console.log("B");
} else {
  console.log("C");
}


Output:       B
```

---

13.                             Positive, Negative, Zero


let num = -5;

if (num > 0) {
  console.log("Positive");
} else if (num < 0) {
  console.log("Negative");
} else {
  console.log("Zero");
}


---

14.                                     Multiple else if ka benefit?

Multiple conditions easily handle kar sakte hain.

---

15.                                      Kya ek se zyada else block ho sakte hain?

Nahi, sirf ek `else` block hota hai.

---

                                      Section 3: Nested Conditions (16–22)

### 16. Nested if kya hota hai?

Jab ek `if` ke andar dusra `if` ho.

---

17.                                    Example


let age = 20;
let hasID = true;

if (age >= 18) {
  if (hasID) {
    console.log("Entry Allowed");
  }
}


---

18.                                           Output kya hoga?


let age = 20;
let hasID = true;

if (age >= 18) {
  if (hasID) {
    console.log("Allowed");
  } else {
    console.log("No ID");
  }
}


Output:   Allowed


---

19.                             Login system


let username = "admin";
let password = "1234";

if (username === "admin") {
  if (password === "1234") {
    console.log("Login Success");
  } else {
    console.log("Wrong Password");
  }
} else {
  console.log("Wrong Username");
}

---

20.                           Nested vs simple if difference?

Nested `if` mein ek condition ke andar doosri condition hoti hai.
Simple `if` mein direct condition hoti hai.

---

21.                                 Deep nesting ka problem?

Code difficult aur confusing ho jata hai.

---

22.                             Real-life example

ATM machine:

* Card valid?

  * PIN correct?

    * Money withdraw allowed.

---

                                         Section 4: switch Statement (23–30)

### 23. switch kya hota hai?

`switch` multiple cases check karta hai.

---

### 24. switch kab use karte hain?

Jab ek variable ki multiple exact values check karni ho.

---

25.                              Day of week example


let day = 1;

switch(day) {
  case 1:
    console.log("Monday");
    break;

  case 2:
    console.log("Tuesday");
    break;

  default:
    console.log("Invalid");
}


---

26.                           Output kya hoga?


let day = 2;

switch(day) {

case 1:
console.log("Mon");
break;

case 2:
console.log("Tue");
break;

default:
console.log("Invalid");

}
```

Output:

Tue

---

27.                                   break ka role?

`break` switch ko stop karta hai.

---

28.                                        Agar break na ho?

Next cases bhi execute ho jate hain.

---

29.                                 default case kya hota hai?

Agar koi case match na kare to `default` execute hota hai.

---

30.                               switch vs if else difference?

* `switch` exact values ke liye best hai.
* `if else` complex conditions ke liye best hai.

---

                                           Section 5: for Loop (31–38)

### 31. for loop kya hota hai?

Repeated code execute karne ke liye use hota hai.

---

32.                                      Syntax


for (initialization; condition; increment) {

}


---

33.                                   1 se 10 print


for (let i = 1; i <= 10; i++) {
  console.log(i);
}


---

34.                         Even numbers (1–20)


for (let i = 2; i <= 20; i += 2) {
  console.log(i);
}


---

35.                         Output kya hoga?


for (let i = 1; i <= 3; i++) {
  console.log(i);
}


Output:


1
2
3


---

36.                                             Reverse loop


for (let i = 10; i >= 1; i--) {
  console.log(i);
}


---

### 37.                             Infinite loop kya hota hai?

Jo kabhi stop na ho.

Example:


for (;;) {
  console.log("Infinite");
}


                                                 Array print loop


let arr = [10, 20, 30];

for (let i = 0; i < arr.length; i++) {
  console.log(arr[i]);
}


---

                                            Section 6: while Loop (39–44)

### 39. while loop kya hota hai?

Jab tak condition true ho loop chalta rehta hai.

---

40.                                         for aur while difference?

* `for` fixed iterations ke liye.
* `while` unknown iterations ke liye.

---

41.                            1 se 5 print


let i = 1;

while (i <= 5) {
  console.log(i);
  i++;
}


---

42.                             Output kya hoga?


let i = 1;

while (i <= 3) {
  console.log(i);
  i++;
}


Output:


1
2
3


---

43.                             infinite while loop


while (true) {
  console.log("Infinite");
}


---

44.                                       Kab while use karte hain?

Jab repeat count pehle se pata na ho.

---

                                Section 7: do...while Loop (45–48)

45.                               do while kya hota hai?

Ye loop kam az kam ek baar zarur chalta hai.

---

46.                             while aur do while difference?

* `while` pehle condition check karta hai.
* `do while` pehle code chalata hai.

---

47.                 Output kya hoga?


let i = 5;

do {
  console.log(i);
  i++;
} while (i < 5);

Output:


5


---

48.                       Useful example


let password;

do {
  password = prompt("Enter Password");
} while (password !== "1234");


---

                                Section 8: break & continue (49–54)

### 49. break kya karta hai?

Loop ko turant stop karta hai.

---

### 50. continue kya karta hai?

Current iteration skip karta hai.

---

51.                                     Output kya hoga?


for (let i = 1; i <= 5; i++) {

if (i === 3) break;

console.log(i);

}


Output:


1
2


---

52.                                           Output kya hoga?


for (let i = 1; i <= 5; i++) {

if (i === 3) continue;

console.log(i);

}


Output:


1
2
4
5


---

53.                         break vs continue difference?

* `break` loop end karta hai.
* `continue` sirf current step skip karta hai.

---

54.                                      Real example

* break: Wrong PIN par ATM block.
* continue: Invalid student roll number skip.

---

                                     Section 9: Functions Basics (55–60)

 55.                                      Function kya hota hai?

Reusable code block.

---

56.                                 Function kyun use karte hain?

Code reuse aur organization ke liye.

---

57.                                   Hello function


function greet() {
  console.log("Hello");
}


---

58.                                       Function syntax


function name() {

}


---

59.                           Function call kya hota hai?

Function ko execute karna.


greet();


---
60.                                   Output kya hoga?


function test() {
  console.log("Hi");
}

test();

Output:                         Hi


---

                              Section 10: Parameters & Return (61–68)

61.                         Parameter kya hota hai?

Function ke andar variable.

---

62.                                 Argument kya hota hai?

Function call ke waqt di gayi value.

---

63.                                       Add function


function add(a, b) {
  return a + b;
}


---

64.                               return kya hota hai?

Function se value wapas bhejta hai.

---

65.                   Output kya hoga?


function add(a, b) {
  return a + b;
}

console.log(add(2, 3));


Output:                   5


---

 66.                                Agar return na ho?

Function `undefined` return karta hai.

---

67.                                 Square function


function square(num) {
  return num * num;
}


---

68.                                       return ke baad code chalega?

Nahi.

---

                                 Section 11: Default Parameters (69–75)

### 69. Default parameter kya hota hai?

Agar value na di jaye to default value use hoti hai.

---

70.                 Syntax


function greet(name = "Guest") {

}


71.                       Output kya hoga?


function greet(name = "Guest") {
  console.log(name);
}

greet();


Output:       Guest




72.                    Output kya hoga?


greet("Ali");


Output:       Ali


73.                    Default params ka benefit?

Errors kam hote hain aur default values mil jati hain.


74. Example


function welcome(name = "User") {
  console.log("Welcome " + name);
}


---

75.             Kya multiple default params ho sakte hain?

Haan.


function test(a = 1, b = 2) {
  console.log(a + b);
}

*/
