const newYearDate = new Date("January 1, 2027 00:00:00").getTime();


const countdownElement = document.getElementById("countdown")


const celebrationElement = document.getElementById("celebration")

const interval = setInterval(updateCountdown, 1000)

function updateCountdown() {
    const now = new Date().getTime();
    const diff = newYearDate-now;
    if(diff<=0) {
        clearInterval(interval)
        countdownElement.style.display= 'none'

        celebrationElement.style.display = 'block'


        return
    }




    const days = Math.floor(diff / (1000*60*60*24));



    const hours = Math.floor((diff% ( 1000*60*60*24)) / (1000*60*60));



    const minutes = Math.floor((diff% (1000*60*60)) / (1000*60));


    const seconds = Math.floor((diff%(1000*60)) / 1000);


    document.getElementById("days").textContent = String(days).padStart(2, "0");

    document.getElementById("hours").textContent = String(hours).padStart(2, "0");

    document.getElementById("minutes").textContent = String(minutes).padStart(2, "0");

    document.getElementById("seconds").textContent = String(seconds).padStart(2, "0");

}



function createSnowflakes() {
    const snowContainer = document.querySelector(".snow-container");
    const snowflakesCount = 100;

    for (let i = 0; i < snowflakesCount; i++) {
        const snowflake = document.createElement('div');
        snowflake.innerHTML = '❄️';
        snowflake.classList.add('snowflake');

        const left = Math.random() * 100;
        snowflake.style.left = `${left}vw`;

        const size = 12 + Math.random() * 16;
        snowflake.style.fontSize = `${size}px`;

        snowflake.style.opacity = 0.4 + Math.random() * 0.6;

        const duration = 3 + Math.random() * 5;
        snowflake.style.animation = `fall ${duration}s linear infinite`;

        const delay = Math.random() * 5;
        snowflake.style.animationDelay = `-${delay}s`;

        snowContainer.appendChild(snowflake);
    }
}


if(document.readyState==='loading'){
    document.addEventListener('DOMContentLoaded', createSnowflakes)
}else {
    createSnowflakes()
}
