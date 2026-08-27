// Criar todas as variáveis necessárias usando seletores css
const clock = document.querySelector('.clock');
const begin = document.querySelector('.begin');
const pause = document.querySelector('.pause');
const stop = document.querySelector('.stop');

// Criar uma função que recebe uma data e um valor em segundos para somar
function addSeconds(date, seconds) {    
  let result = new Date(date);  
  return result.setSeconds(result.getSeconds() + seconds);
  
}

// Criar uma função para mostrar a data como string
function showClock(date){
    let result = new Date(date);
    return result.toLocaleTimeString('pt-BR', {
        hour12: false
    })

}

// Criar uma data com zeros segundos
let inicialTime = new Date('August 18, 2026 0:00:00');

// Neste momento, timer é undefinied 
let timer;


// Esperando o evento de clique no botão begin
begin.addEventListener('click', function(event){
        
        // timer guarda o id retornando por setInterval
        timer = setInterval(function(){

        inicialTime = addSeconds(inicialTime, 1);        

        clock.innerHTML = showClock(inicialTime);        

    }, 1000)

    });

// Para pausar usar-se clearInterval para cancelar a contagem do timer    
pause.addEventListener('click', function(event){
    clearInterval(timer);

});

// Entendo que stop significa voltar à 0
stop.addEventListener('click', function(event){
    clearInterval(timer);
    inicialTime = new Date('August 18, 2026 0:00:00');
    clock.innerHTML = showClock(inicialTime);  

});

