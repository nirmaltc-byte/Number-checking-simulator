//letters
function displayNum(num){
    console.log(num)
    document.getElementById('data').value += num
    
}
//backspace
function backspace(num){
    document.getElementById("data").value = (document.getElementById('data').value.slice(0,-1))
}
//

function space() {
    document.getElementById("data").value += " ";
  }
function enter() {
    document.getElementById("data").value += "\n";
  }
  function tab() {
    document.getElementById("data").value += "\t";
  }
  //capslock
  
 let isCaps = false;

function capsLock() {
    isCaps = !isCaps;
}

function displayNum(letter) {
    if (isCaps) {
        data.value += letter.toUpperCase();
    } else {
        data.value += letter.toLowerCase();
    }
    
}

//sound
function displayNum(aud) {
    let sound = document.getElementById("keySound");

    sound.currentTime = 0;
    sound.play();

    data.value += aud;
}
