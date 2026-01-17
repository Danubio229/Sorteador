
function generateNumber() {
    const min = Math.ceil(document.querySelector('.input-min').value);
    const max = Math.floor(document.querySelector('.input-max').value);
    if(min >= max) {
        alert('O valor mínimo não pode ser maior que o valor máximo.');
        return;
    }
    else{
            const result = Math.floor(Math.random() * (max - min + 1)) + min;
            alert(`O numero sorteado é: ${result}`);
    }

}

