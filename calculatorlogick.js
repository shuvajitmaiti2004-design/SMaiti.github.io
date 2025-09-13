let input = document.getElementById('inputbox');
let buttons= document.querySelectorAll('button');
let audioTurn = new Audio("tingtong.mp3");

let string ="";
// create arr for all buttond valu
let arr = Array.from(buttons);
// initialize the arr valu using foreach loop
arr.forEach(button=>{
  // check every user input
  button.addEventListener('click', (k)=>{
    //  check user click button = or not
    audioTurn.play(); 
    if(k.target.innerHTML == '='){
      // calculate the valu 'eval' mathod 
      string= eval(string);
      input.value= string;
    }
    // check user click button "C" cancel or not
    else if (k.target.innerHTML =='C') {
      string="";
      input.value =string;
    }
    // check user clicl button "DLE" delete or not
    else if(k.target.innerHTML == 'X'){
      string = string.substring(0,string.length-1);
      input.value=string;
    }
      // user click all valu store in string
    else{
    string += k.target.innerHTML;
     input.value = string;
    }
  })
})