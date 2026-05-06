function Contar(){
    document.getElementById('res').innerHTML = ''
    let inicio = document.getElementById('inicio').value
    let fim = document.getElementById('fim').value
    let passo = document.getElementById('passo').value

    if(inicio.length == 0 || fim.length == 0 || passo.length == 0){
        alert('ERRO: Faltam dados!')
        document.getElementById('res').innerHTML = 'Impossível contar!'
    } else {
        let i = Number(inicio)
        let f = Number(fim)
        let p = Number(passo)

        if(p <= 0){
            alert('ERRO: Passo inválido! Considerando PASSO 1')
            p = 1
        } else if(i < f){
            for(let c = i; c <= f; c += p){
                document.getElementById('res').innerHTML += `${c} \u{1F449}`
            }
        } else {
            for(let c = i; c >= f; c -= p){
                document.getElementById('res').innerHTML += `${c} \u{1F449}`
            }
        }
        document.getElementById('res').innerHTML += `\u{1F3C1}`
    }
    
}