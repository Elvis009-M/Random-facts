/*  -----    MAIN PAGE TEMPLATE      ------*/


// const body = document.querySelector('body') ;
// const buttonSwitch = document.querySelector('#mode-switch'); 



// /*  -----   CODE FOR DAY/NIGHT MODE    -----   */

// buttonSwitch.addEventListener('click', () => {
 
//  modeSwitch() ;
// })


// const modeSwitch = () => {
//   if(buttonSwitch.classList == 'day' ) {
//     body.style.backgroundColor = 'white' ;
//     body.style.color = 'black' ;
//     buttonSwitch.classList.remove('day') ;
//     buttonSwitch.classList.add('night') ;
//     buttonSwitch.style.animation = 'go 1s 1s 2' ;
//   }
//   else if(buttonSwitch.classList == 'night' ) {
//     body.style.backgroundColor = 'black' ;
//     body.style.color = 'white' ;
//     buttonSwitch.classList.remove('night') ;
//     buttonSwitch.classList.add('day') ;
//     buttonSwitch.style.animation = 'go 1s 1s 2' ;
//   }
//  buttonSwitch.style.animation = `go 1s ease-out 1s ` ;
// }


const quotesBox = document.getElementById('quotes-box');
const getBtn = document.getElementsByClassName('get-quote-btn');
const copyBtn = document.getElementsByClassName('copy-btn');
const message = document.querySelector('.confirmation-message');










async function action () {

    try {
        
        const response = await fetch("https://uselessfacts.jsph.pl/api/v2/facts/random") 

        if(!response.ok) {
            throw new Error("Could not fetch resource");
        }

        const data = await response.json();
        const adviceContent = data.text
        quotesBox.innerHTML = adviceContent

    }

    catch (error) {
        console.error(error) ;
    }



}



function copyQuote () {
  if(quotesBox.textContent.length > 2) {
    navigator.clipboard.writeText(quotesBox.textContent)
    .then ( () => {
      message.textContent= "Copied Successfully!";
    })
  }
  
}