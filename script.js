function updateClock() {
    const now = new Date();

        let hours = now.getHours();
        let minutes = now.getMinutes();
        let seconds = now.getSeconds();

        // Add leading zero if needed
        hours = hours < 10 ? "0" + hours : hours;
        minutes = minutes < 10 ? "0" + minutes : minutes;
        seconds = seconds < 10 ? "0" + seconds : seconds;

        const time = `${hours} : ${minutes} : ${seconds}` ;


        document.getElementById("clock").innerText = time;
    
}

// call once immediately
updateClock();

// Then update every second
setInterval(updateClock, 1000);