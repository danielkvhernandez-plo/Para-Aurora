// =============================
// PARA AURORA ❤️
// =============================

// Pantallas
const welcome = document.getElementById("welcome");
const solar = document.getElementById("solarSystem");
const envelope = document.getElementById("envelopeScreen");

// Botón
const enterBtn = document.getElementById("enterBtn");

// Música
const music = document.getElementById("music");

// Cambiar pantalla
function showScreen(screen){

    document.querySelectorAll(".screen").forEach(item=>{
        item.classList.remove("active");
    });

    screen.classList.add("active");

}

// Botón Entrar

enterBtn.addEventListener("click",()=>{

    if(music){

        music.play().catch(()=>{});

    }

    showScreen(solar);

    setTimeout(()=>{

        showScreen(envelope);

    },3000);

});
const openLetter = document.getElementById("openLetter");

//==========================
// CARTA
//==========================

const letterScreen=document.getElementById("letterScreen");
const letterText=document.getElementById("letterText");
const nextPhoto=document.getElementById("nextPhoto");

const message=`Hola mi hermosa Aurora ❤️

Si estás leyendo esto es porque llegaste hasta el corazón de este pequeño universo.

Quería hacerte un regalo diferente, uno que estuviera hecho con tiempo, cariño y mucha ilusión.

Gracias por aparecer en mi vida.

Espero seguir creando muchos recuerdos contigo.

Con muchísimo cariño...

Josué Daniel ❤️`;

openLetter.addEventListener("click",()=>{

    document.querySelector(".top").style.transform="rotateX(180deg)";

    setTimeout(()=>{

        showScreen(letterScreen);

        writeLetter();

    },900);

});

function writeLetter(){

    letterText.textContent="";

    nextPhoto.style.display="none";

    let i=0;

    const timer=setInterval(()=>{

        letterText.textContent+=message.charAt(i);

        i++;

        if(i>=message.length){

            clearInterval(timer);

            nextPhoto.style.display="inline-block";

        }

    },55);

} 
//=========================
// FOTO
//=========================

const photoScreen = document.getElementById("photoScreen");

nextPhoto.addEventListener("click", () => {

    showScreen(photoScreen);

    setTimeout(()=>{

        showScreen(counterScreen);

        // Espera 10 segundos viendo el contador
        setTimeout(()=>{

            // Mensaje antes del final
            counter.innerHTML = `
                <h2 style="grid-column:1 / -1; font-size:38px; color:#ffd1e8;">
                    Si llegaste hasta aquí...
                    <br><br>
                    Gracias por leer mi corazón ❤️
                </h2>
            `;

            // Espera 4 segundos con el mensaje
            setTimeout(()=>{

                showFinal();

            },4000);

        },10000);

    },5000);

});
//=========================
// CONTADOR
//=========================

const counterScreen = document.getElementById("counterScreen");
const counter = document.getElementById("counter");

const startDate = new Date("2026-02-23T00:00:00");

function updateCounter(){

    const now = new Date();

    const diff = now - startDate;

    if(diff < 0){

        counter.innerHTML = "Nuestra historia comienza el 23 de febrero de 2026 ❤️";
        return;

    }

    const days = Math.floor(diff / (1000*60*60*24));

    const hours = Math.floor((diff/(1000*60*60))%24);

    const minutes = Math.floor((diff/(1000*60))%60);

    const seconds = Math.floor((diff/1000)%60);

    counter.innerHTML = `
        <h1>${days}</h1>
        <p>días</p>

        <h1>${hours}</h1>
        <p>horas</p>

        <h1>${minutes}</h1>
        <p>minutos</p>

        <h1>${seconds}</h1>
        <p>segundos</p>
    `;

}

setInterval(updateCounter,1000);
updateCounter();

//=========================
// FINAL
//=========================

const finalScreen=document.getElementById("finalScreen");

function showFinal(){

    showScreen(finalScreen);

    createHearts();

}

function createHearts(){

    setInterval(()=>{

        const heart=document.createElement("div");

        heart.innerHTML="❤️";

        heart.style.position="fixed";

        heart.style.left=Math.random()*100+"vw";

        heart.style.top="-40px";

        heart.style.fontSize=(20+Math.random()*20)+"px";

        heart.style.pointerEvents="none";

        heart.style.transition="transform 6s linear, opacity 6s linear";

        document.body.appendChild(heart);

        setTimeout(()=>{

            heart.style.transform="translateY(110vh)";

            heart.style.opacity="0";

        },50);

        setTimeout(()=>{

            heart.remove();

        },6000);

    },300);

}

const finalText = document.getElementById("finalText");

const finalMessage = `Aurora...

Gracias por llegar a mi vida.

Gracias por cada sonrisa.

Gracias por formar parte de mi universo.

Te quiero muchísimo. ❤️

Con todo mi cariño...

Josué Daniel`;

function typeFinalMessage(){

    finalText.textContent = "";

    let i = 0;

    const timer = setInterval(()=>{

        finalText.textContent += finalMessage.charAt(i);

        i++;

        if(i >= finalMessage.length){

            clearInterval(timer);

            createHearts();

        }

    },70);

}
function showFinal(){

    showScreen(finalScreen);

    typeFinalMessage();

}