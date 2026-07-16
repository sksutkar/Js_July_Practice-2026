// let num = 123;
// let res = 0;

// while (num > 0) {
//     let r = num % 10;
//     res = res * 10 + r;
//     num = Math.floor(num / 10);
// }


// console.log(res);


// const ResStr=StrName=>[...StrName].reverse().join('');
// console.log(ResStr("Swapnil"));


// let num=7128;
// let sum=0;

// while (num>0) {
//     sum+=num%10;
//     num=Math.floor(num/10);
// }

// console.log(sum);


// let palinNumber = 151;
// let res = 0;
// let Temp = palinNumber;

// while (palinNumber > 0) {
//     let r = palinNumber % 10;
//     res = res * 10 + r;
//     palinNumber = Math.floor(palinNumber / 10);
// }


// if (Temp == res) {
//     console.log("The Number is palindrome ", Temp);
// } else {
//     console.log("The Number not is palindrome", Temp);
// }


// let Str = 'radar';
// let res = '';

// for (let i = Str.length - 1; i >= 0; i--) {
//     res += Str[i];
// }

// if (Str == res) {
//     console.log("The Number is palindrome = ", Str);
// } else {
//     console.log("The Number not is palindrome = ", Str);
// }


// let num = 153;
// let temp = num;
// let sum = 0;

// while (temp > 0) {
//     let digit = temp % 10;
//     sum = sum + (digit * digit * digit);
//     temp = Math.floor(temp / 10);
// }

// if (sum === num) {
//     console.log("Armstrong Number", sum);
// } else {
//     console.log("Not an Armstrong Number", sum);
// }


// let NewArr = [1, 5, 6, 8, 9, 10, 7, 2, 3, 4];
// let Sum = 0;
// let Max = NewArr[0];
// let Min = NewArr[0];


// for(let i=0;i<NewArr.length;i++){
//     Sum+=NewArr[i];

//     if (NewArr[i]>Min) {
//         Min=NewArr[i];
//     }

//      if (NewArr[i]<Max) {
//         Max=NewArr[i];
//     }
// }

// console.log(Sum);
// console.log(Max);
// console.log(Min);


// let StrName="Swapnil";

// for(let i=0;i<StrName.length;i++) {
//     if ("AEIOUaeiou".includes(StrName[i])) {
//         console.log(StrName[i]);  
//     }
// }

// let StrName = "ssswwaaappnniilll";

// let Dupalicate = '';

// for(let i=0;i<StrName.length;i++){
//     if (!Dupalicate.includes(StrName[i])) {
//         Dupalicate+=StrName[i];
//     }
// }


// console.log(Dupalicate);

// let NewArray = [1, 2, 3, 9, 1, 2, 5, 6, 8, 9, 0, 1, 6, 4, 9];
// let DupaliNum = [];


// for(let i=0;i<NewArray.length;i++){
//     if (!DupaliNum.includes(NewArray[i])) {
//          DupaliNum.push(NewArray[i]);
//     }
// }


// console.log(DupaliNum);


// let NewArray=new Set([1, 2, 3, 9, 1, 2, 5, 6, 8, 9, 0, 1, 6, 4, 9]);
// console.log(NewArray);


// let Array = [1, 2, [5, 6], [5, 4, 8, [8, 9]]];

// console.log(Array.flat(2));


// let Arr=[5,10,1,2,3];
// let NewArr=Arr.map((el)=>el*5);
// console.log(NewArr);

// for(let i=2;i<=20;i=i+2){
//     console.log(i); 
// }

// let i=1;

// while(i<=20){
//     if (i%2==0) {
//         console.log(i);
//     }
//     i++;
// }

// let Name='Swapnil';

// for(let i=1;i<=5;i++){
//     console.log(Name); 
// }

// let Name1="swapnil"
// for (let i=0;i<Name1.length;i++){
//     console.log(Name1[i]);
// }


// let Pn=5;

// for(let i=1;i<=5;i++){
//     let Row="";
//     for(let j=1;j<=i;j++){
//         Row+="*";
//     }
//     console.log(Row);

// }


// let Pn=5;

// for(let i=1;i<=5;i++){
//     let Row="";
//     for(let j=1;j<=i;j++){
//         Row+=j+" ";
//     }
//     console.log(Row);
// }



// let Pn=5;

// for(let i=1;i<=Pn;i++){
//     let row='';
//     for(let j=1;j<=i;j++){
//         row+=i+'';
//     }
//     console.log(row);

// }


//fibonacci of number series

// let fb=5;
// let a=0,b=1;

// for(let i=1;i<=fb;i++){
//     let c =a+b;
//     console.log(c);

//     a=b;
//     b=c;

// }


//Missing Number Array


// function MissNumber(Nums) {
//    const Miss=[];

//    for(let i=Math.min(...Nums);i<=Math.max(...Nums);i++){
//       if (!Nums.includes(i)) {
//         Miss.push(i);
//       }
//    }
//    return Miss;
// }

// console.log(MissNumber([1,4,5,6,8,10]));

//Binary  search  and Linear Search 

// let SerchingNumber=[1,5,6,4,8,2,7,9,3];
// let binary=7;

// for(let i=0;i<SerchingNumber.length;i++){
//     if(SerchingNumber[i]==binary){
//         console.log(binary);
//         break;

//     }
// }


// Bubble Sort and Selection Sort and Insertion Sort  In Number

// let Sorting = [1, 5, 6, 8, 0, 3, 2, 4, 9, 10];
// let Bubble =Sorting.sort((a,b)=>a-b);
// console.log(Bubble);


//Bubble Sort and Selection Sort and Insertion Sort  In String

// let arr = ['Html', "Postman", "Jira", "Css", "Js", "Bootstrap", "Ts", "Angular"];
// arr.sort();
// console.log("Bubble Sort String ", arr);

// let Savings = 0;
// let target = 500;

// while (Savings < target) {
//     Savings += 100;
// }

// console.log(Savings);



// const books = ["Math", "Science", "History", "English"];
// const bookToFind = "Science";

// for(let i=0;i<books.length;i++){
//     if(books[i]===bookToFind){
//         console.log("Book found:",books[i]);
//         break;
//     }
// }

//Book found: Science

// Matrix Ex... imp

// const matrix = [
//     [1, 2, 3],
//     [4, 5, 6],
//     [7, 8, 9]
// ];

// for(let i=0;i<matrix.length;i++){
//     for(j=0;j<matrix[i].length;j++){
//       console.log(matrix[i][j]);
      
//     }
// }

//OP

// 1
// 2
// 3
// 4
// 5
// 6
// 7
// 8
// 9


// let Array = [1, 2, [5, 6], [5, 4, 8, [8, 9]]];

// for(let i=0;i<Array.length;i++){
//     for(j=0;j<Array[i].length;j++){
//       console.log(Array[i][j]);
      
//     }
// }

//2. HashMap (Map in JavaScript)

// const map=new Map();

// map.set("Name","Swapnil");
// map.set("Age",23);

// console.log(map.get("Name"));
// console.log(map.has("Age"));


//3. Linked List Basics


// class Node {
//     constructor(data) {
//         this.data = data;
//         this.next = null;
//     }
// }

// let n1 = new Node(10);
// let n2 = new Node(20);
// let n3 = new Node(30);
// let n4 = new Node(40);

// n1.next = n2;
// n2.next = n3;
// n3.next = n4;

// console.log(n1.data);         // 10
// console.log(n1.next.data);    // 20
// console.log(n2.next.data);    // 30
// console.log(n3.next.data);    



// class Node {
//     constructor(data) {
//         this.data = data;
//         this.next = null;
//     }
// }

// class LinkedList {
//     constructor() {
//         this.head = null;
//     }

//     append(data) {
//         const newNode = new Node(data);

//         if (!this.head) {
//             this.head = newNode;
//             return;
//         }

//         let current = this.head;

//         while (current.next) {
//             current = current.next;
//         }

//         current.next = newNode;
//     }

//     display() {
//         let current = this.head;

//         while (current) {
//             console.log(current.data);
//             current = current.next;
//         }
//     }
// }

// const list = new LinkedList();
// list.append(10);
// list.append(20);
// list.append(30);

// list.display();


//4. Stack (LIFO)


// class Stack{
//     constructor() {
//         this.items=[];
//     }

//     push(element){
//         this.items.push(element);
//     }

//     pop(){
//         return this.items.pop();
//     }

//     peek(){
//         return this.items[this.items.length-1];
//     }


//     isEmpty(){
//         return this.items.length===0;
//     }
// }


// const stack= new Stack();
// stack.push(5);
// stack.push(10);

// console.log(stack.pop());  
// console.log(stack.peek());


// let stack = [];

// stack.push("Book 1");
// stack.push("Book 2");
// stack.push("Book 3");

// console.log(stack.pop()); // Book 3
// console.log(stack.pop()); // Book 2
// console.log(stack.pop()); // Book 1

//5. Queue (FIFO)


// class Queue {
//     constructor() {
//         this.items=[];
//     }

//     enqueue(ele){
//         this.items.push(ele);
//     }


//     dequeue(){
//         return this.items.shift();
//     }

//     front(){
//         return this.items[0];
//     }


//     isEmpty(){
//         return this.items.length===0;
//     }
// }


// const queue=new Queue();

// queue.enqueue(10);
// queue.enqueue(20);
// queue.enqueue(30);

// console.log(queue.dequeue());
// console.log(queue.front());


// let queue = [];

// queue.push(10); // Add
// queue.push(20);
// queue.push(30);

// console.log(queue.shift()); // Remove first element
// console.log(queue);


// for (let i = 1; i <= 10; i++) {
//     if (i == 5) {
//         continue;
//     }
//     console.log(i);
// }


// for (let i = 1; i <= 10; i++) {
//     if (i == 5) {
//         break;
//     }
//     console.log(i);
// }


// let arr=[1,5,8,2,6,13,9,74,59];

// for(let i=0;i<arr.length;i++){
//     if (arr[i]%2!=0) {
//        continue;
//     }

//     console.log(arr[i]);
// }






// function PatchPrimeData(UserId) {
//     return new Promise((resolve, reject) => {
//         setTimeout(() => {
//             if (UserId) {
//                 const user = {
//                     id: UserId,
//                     name: "swapnil sutkar",
//                     email: "swapnil@gmail.com"

//                 };

//                 resolve(user);

//             } else {
//                 reject(new Error("Invalid User Data"));
//             }
//         }, 5000)
//     })
// }


//1 Method

// PatchPrimeData(712)
//     .then((result) => {
//         console.log(result);

//     })
//     .catch((err) => {
//         console.log(err);

//     });


//2 Method

// Promise.all([
//     PatchPrimeData(712),
//     PatchPrimeData(7),
//     PatchPrimeData(7123),
// ])
//     .then((result) => {
//         console.log(result);

//     }).catch((err) => {
//         console.log(err);

//     });





// function PatchPrimeData(UserId) {
//     return new Promise((resolve, reject) => {
//         setTimeout(() => {
//             if (UserId) {
//                 const user = {
//                     id: UserId,
//                     name: "swapnil sutkar",
//                     email: "swapnil@gmail.com"

//                 };

//                 resolve(user);

//             } else {
//                 reject(new Error("Invalid User Data"));
//             }
//         }, 5000)
//     })
// }


// async function AsyncTask() {

//     try {
//         const Result = await PatchPrimeData(7);
//         console.log(Result);

//         const Result1 = await PatchPrimeData(45);
//         console.log(Result1);

//         const Result2 = await PatchPrimeData(18);
//         console.log(Result2);


//     } catch (error) {
//         console.log("Error....", error);

//     }

// }


// AsyncTask();




//Api 


// async function FatchApiData() {
//     try {
//         const response = await fetch('https://github.com/sksutkar');
//     } catch (error) {
//         console.error(error)
//     }
// }


// FatchApiData();