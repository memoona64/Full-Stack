//Scope
// function sayHi(){
//     let msg = "Hello"
//     console.log(msg)
// }

// sayHi()

// console.log(msg)




// Laxical Scope
// let a = 10
// function outer(){
    
//   let b = 20
//     function inner(){
//         let c = 30
// console.log(a, b, c)
        
//     }

//     inner()
// }

// outer()
// console.log(a, b, c)



function counter(){
    let count = 0

    return function(){
        count = count + 1
        return count
    }
}

const myCounter = counter()

console.log(myCounter())
console.log(myCounter())