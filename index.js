// jiski id counter h usko countValue vaale variable me store kar liya
// const countValue = document.querySelector('#counter');

// const increment = () => {
//     // get the value from UI
//     let value = parseInt(countValue.innerText);
//     // Update the value
//     value += 1;
//     // set the value onto UI
//     countValue.innerText = value;
// };


// const decrement= () => {
//     // get the value from UI
//     let value = parseInt(countValue.innerText);
//     // Update the value
//     value -= 1;
//     // set the value onto UI
//     countValue.innerText = value;
// };


const countValue = document.getElementById('counter');
function increment(){
    // get the value from UI
    let value = parseInt(countValue.innerText);
    // Update the value
    value += 1;
    // set the value onto UI
    countValue.innerText = value;
};


function decrement () {
    // get the value from UI
    let value = parseInt(countValue.innerText);
    // Update the value
    value -= 1;
    // set the value onto UI
    countValue.innerText = value;
};