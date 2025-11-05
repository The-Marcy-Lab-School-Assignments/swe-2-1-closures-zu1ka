const makeIdFunc = () => {
 let counter = 0;
 return innerFunc = () => {
   counter++
   return counter
 }




};




/* Create a higher-order function called makeIdFunc that returns an "inner" function with a closure. Here is what the returned inner function should do:


The first time it is invoked, it should return 1
The second time it is invoked, it should return 2
The third time it is invoked, it should return 3
And so on... */


const makePasswordChecker = (correctPassword) => {
 /***
  * CONDITIONAL check the password (true or false)
  */
 let counter = 0
 return passwordCheck = (guess) => {
   if (counter >= 3) {
     return "Account locked"
   }
   counter++
   return guess === correctPassword ? true : false
 }


};


const makeMultiplier = (multiplier) => {
  return (arr) => {
   return arr.map((num) => num * multiplier)
 }


};


const makeFilterByLength = (maxLength) => {
 return (arr) => {
   
    return arr.filter((string) => string.length <= maxLength)
   
 }


};




const makeGradeTracker = () => {
 let grades = []
return {
  addGrade(grade){
   if(grade < 0 || grade > 100){
     return false


   }  
    grades.push(grade)


   return true
   
  
 },
 getAverage() {
         if (grades.length === 0) return 0;


   const gradesAverage = grades.reduce((acc, curr) => acc + curr, 0)
   return gradesAverage / grades.length
 }
}
};


const makeShoppingList = () => {
let items = []
return {
 getItems() {
   return [...items]
 },
 addItem(item){
    items.push(item);
     console.log(`${item} successfully added! Now you have ${items.length} item(s).`);
     return items.length;


 },
 removeItem(remove) {
     const indexOfRemoved = items.findIndex((item) => item === remove);
if (indexOfRemoved !== -1) {
       items.splice(indexOfRemoved, 1);
       console.log(`${remove} successfully removed. You now have ${items.length} item(s).`);
       return true;
     } else {
       console.log(`${remove} not found.`);
       return false;
     }
  
 }
}
};


module.exports = {
  makeIdFunc,
  makePasswordChecker,
  makeMultiplier,
  makeFilterByLength,
  makeGradeTracker,
  makeShoppingList,
};
