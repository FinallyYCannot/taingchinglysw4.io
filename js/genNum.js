var genBtn =  document.getElementById("genBtn");

function generateRandomNumber() {
    // results = random;
    for (let i=1; i<=5; i++){
        var random = Math.floor(Math.random() * 100) + 1;
        document.getElementById("n"+i).innerHTML = random;
    }
}

genBtn.addEventListener('click', generateRandomNumber);
