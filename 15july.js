// let num = 7123;
// let res = 0;

// while (num > 0) {
//     let r = num % 10;
//     res = res * 10 + r;
//     num = Math.floor(num / 10);
// }


// console.log(res);


// const ResName=ResString=>[...ResString].reverse().join('');
// console.log(ResName("Swapnil"));

// let Num = 7128;
// let Sum = 0;

// while (Num > 0) {
//     Sum += Num % 10;
//     Num=Math.floor(Num/10);
// }

// console.log(Sum);


// let PalinNumber = 153;
// let Sum = 0;
// let Temp = PalinNumber;

// while (PalinNumber > 0) {
//     let R = PalinNumber % 10;
//     Sum = Sum * 10 + R;
//     PalinNumber = Math.floor(PalinNumber / 10);
// }

// if (Temp == Sum) {
//     console.log("The Number is palindrome ", Temp);
// } else {
//     console.log("The Number not is palindrome", Temp);
// }


// let Str = 'dad';
// let palin = '';

// for (let i = Str.length - 1; i >= 0; i--) {
//     palin = palin + Str[i];
// }


// if (Str == palin) {
//     console.log("The Number is palindrome = ", Str);
// } else {
//     console.log("The Number not is palindrome = ", Str);
// }



// let NumA = 151;
// let SumA = 0
// let ANum = NumA;


// while (NumA > 0) {
//     let Res = NumA % 10;
//     SumA = SumA * 10 + Res;
//     NumA = Math.floor(NumA / 10);
// }


// if (SumA == ANum) {
//     console.log("The ArmStrong Number", ANum);
// } else {
//     console.log("The ArmStrong Not A Number", ANum);
// }


// let NewArr = [1, 5, 6, 8, 9, 10, 7, 2, 3, 4];
// let Sum = 0;
// let Max = NewArr[0];
// let Min = NewArr[0];

// for (let i = 0; i < NewArr.length; i++) {
//     Sum += NewArr[i];

//     if (NewArr[i] > Min) {
//         Min = NewArr[i];
//     }

//     if (NewArr[i] < Max) {
//         Max = NewArr[i];
//     }
// }


// console.log(Sum);
// console.log(Min);
// console.log(Max);


// let StrName="swapnil";

// for(let i=0;i<StrName.length;i++){
//     if ("AEIOUaeiou".includes(StrName[i])) {
//        console.log(StrName[i]);       
//     }
// }


// let StrName = "ssswwaaappnniilll";

// let Dupalicate = '';

// for (let i = 0; i < StrName.length; i++) {
//     if (!Dupalicate.includes(StrName[i])) {
//         Dupalicate += StrName[i];
//     }
// }

// console.log(Dupalicate);


// let NewArray = [1, 2, 3, 9, 1, 2, 5, 6, 8, 9, 0, 1, 6, 4, 9];
// let DupaliNum = [];

// for (let i = 0; i < NewArray.length; i++) {
//     if (!DupaliNum.includes(NewArray[i])) {
//         DupaliNum.push(NewArray[i]);
//     }
// }

// console.log(DupaliNum);


// const NewArr=new Set([1,2,3,9,1,2,5,6,8,9,0,1,6,4,9]);
// console.log(NewArr);


// let Array = [1, 2, [5, 6], [5, 4, 8, [8, 9]]];
// console.log(Array.flat(2));



