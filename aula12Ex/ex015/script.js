function Verificar(){
    var data = new Date()
    var ano = data.getFullYear()
    var fAno = document.getElementById('txtano')
    var res = document.querySelector('div#res')

    if(fAno.value.length == 0 || Number(fAno.value) > ano){
        window.alert('[ERRO] Verifique os dados e tente novamente!')
    }else {
        var fsex = document.getElementsByName('radsex')
        var idade = ano - Number(fAno.value)
        var genero = ''
        var img = document.createElement('img')
        img.setAttribute('id', 'foto')

        if(fsex[0].checked){
            genero = 'Homem'
            if(idade >= 0 && idade < 10){
                // Criança
                img.setAttribute('src', 'bebehomem.png')
            }else if(idade < 21){
                // Jovem
                img.setAttribute('src', 'jovemhomem.png')
            }else if(idade < 50){
                // Adulto
                img.setAttribute('src', 'homemadulto.png')
            }else {
                // Idoso
                img.setAttribute('src', 'homemvelho.png')
            }
        }else if(fsex[1].checked){
            genero = 'Mulher'
            if(idade >= 0 && idade < 10){
                // Criança
                img.setAttribute('src', 'bebemulher.png')
            }else if(idade < 21){
                // Jovem
                img.setAttribute('src', 'jovemmuulher.png')
            }else if(idade < 50){
                // Adulto
                img.setAttribute('src', 'mulheradulta.png')
            }else {
                // Idoso
                img.setAttribute('src', 'mulhervelha.png')
            }
        }
        res.style.display = 'flex'
        res.style.flexDirection = 'column'
        res.style.justifyContent = 'center'
        res.style.alignItems = 'center'
        img.style.margin = 'auto'
        res.innerHTML = `Detectamos ${genero} com ${idade} anos.`
        res.appendChild(img)
    }
}