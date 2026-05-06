function gerarTabuada(){
    let num = document.getElementById('numero').value;
    let tabuada = document.getElementById('seltab');
    tabuada.innerHTML = '';
    if (num == 0){
        alert('Digite um número para gerar a tabuada!');
    }else {
        for(let i = 1; i <= 10; i++){
            let item = document.createElement('option');
            item.text = `${num} x ${i} = ${num*i}`;
            tabuada.appendChild(item);
        }
    }
}