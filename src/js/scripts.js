import "../styles.css";
const svg = document.querySelector("#searchweather");
const input = document.querySelector("input");
const button = document.querySelector("button");
const loc = document.querySelector(".location");
const errormessage = document.querySelector(".error-card");
const weathercard = document.querySelector(".weather-card")
const temp = document.querySelector("#temp-fahrenheit");
const tempcelcius = document.querySelector("#temp-celcius");
const tempmin = document.querySelector("#temp-min-fahrenheit");
const tempmincelcius = document.querySelector("#temp-min-celcius");
const tempmax = document.querySelector("#temp-max-fahrenheit");
const tempmaxcelcius = document.querySelector("#temp-max-celcius");
const desc = document.querySelector(".description");
const tempunit = document.querySelector(".temp-unit");

svg.addEventListener("click", async () =>{
    try {
        const response = await fetch(`https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${input.value}?key=48U354W4A6N9N4CC3ZLZCUYCG`);
        const json = await response.json();
        const todaysData = json.days[0];
        input.value = "";
        errormessage.classList.add("hidden"); // ensuring so errormessage is hidden before showing the weather card
        weathercard.classList.remove("hidden");
        changeCard(json.address ,todaysData.temp, todaysData.tempmin, todaysData.tempmax, todaysData.description);
    } catch (err){
        errormessage.classList.remove("hidden");
        weathercard.classList.add("hidden"); // weathercard is hidden so user know its error, if query like "b or ""nothing"
    }
})

input.addEventListener("keydown", async (e) => {
    if (e.key === "Enter"){ // for enter clicking, we listen using keydown+"enter"
        try {
            const response = await fetch(`https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${input.value}?key=48U354W4A6N9N4CC3ZLZCUYCG`);
            const json = await response.json();
            const todaysData = json.days[0];
            input.value = "";
            errormessage.classList.add("hidden");
            weathercard.classList.remove("hidden");
            changeCard(json.address ,todaysData.temp, todaysData.tempmin, todaysData.tempmax, todaysData.description);
        } catch (error) {
            errormessage.classList.remove("hidden");
            weathercard.classList.add("hidden");
        }   
    }

})

button.addEventListener("click", () => {
    toggleDegree(tempunit.textContent);
})
 

function changeCard(location, temperature, minimaltemp, maximaltemp, description){
    loc.textContent = location;
    temp.textContent = temperature;
    tempmin.textContent = minimaltemp;
    tempmax.textContent = maximaltemp;
    desc.textContent = description;
    tempcelcius.textContent = ""; //getting rid of all celcius text content to avoid previous location celcius
    tempmaxcelcius.textContent = "";
    tempmincelcius.textContent = "";
}

function toggleDegree(unit){ // celcius must be recalculated using fahrenheit. 
    if (unit === "°F"){
        if (tempcelcius.classList.contains("hidden")){
            tempmaxcelcius.classList.remove("hidden");
            tempmincelcius.classList.remove("hidden");
            tempcelcius.classList.remove("hidden");
        }
        tempunit.textContent = "°C";
        tempcelcius.textContent = parseFloat(((parseInt(temp.textContent)-32) * 5 / 9).toFixed(2));
        tempmaxcelcius.textContent = parseFloat(((parseInt(tempmax.textContent) - 32) * 5 / 9).toFixed(2)) + "°";
        tempmincelcius.textContent = parseFloat(((parseInt(tempmin.textContent) - 32) * 5 / 9).toFixed(2)) + "°";
        temp.classList.add("hidden"); // toFixed to change all integer to be 2 decimals, parseFloat to tidy it by changing 10.10 to be 10.1
        tempmax.classList.add("hidden");
        tempmin.classList.add("hidden");

    } else {
        tempunit.textContent = "°F";
        tempcelcius.classList.add("hidden"); // avoid lossy conversion by clicking convert multiple times, use original fahrenheit.
        tempmaxcelcius.classList.add("hidden");
        tempmincelcius.classList.add("hidden");
        temp.classList.remove("hidden");
        tempmin.classList.remove("hidden");
        tempmax.classList.remove("hidden");
    }
}