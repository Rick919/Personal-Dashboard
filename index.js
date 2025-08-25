
const weatherEl = document.getElementById('weather');
const stocksEl = document.getElementById('stocks');
const quoteEl = document.getElementById('quoteSen');



const options = {
    method: "GET",
    headers: {
        Authorization: "Client-ID 2uzTD-a5xBRqeoIScnnY84mtXCzA9zF0tifU_vmUqVw"
    }
    
}

async function GetImageData() {
    try{
        const res = await fetch("https://api.unsplash.com/photos/random?orientation=landscape&query=nature",options)
        if(!res.ok)
            throw new Error(`HTTP ERROR STATUS: ${res.status} `);
    
        return await res.json();
    }catch(e){
        console.error(e);
        alert("An Error Occured, Cannot fetch Data");
    }

}

async function RenderImageData(){
    const d = await GetImageData();
    // LATER SWAP THE LINK WITH 
    document.body.style.backgroundImage = `url(${d.urls.full})`
    document.querySelector("footer").innerHTML = `<p><small> Taken By:${d.user.name} </small></p>`
}

// Weather Data

 function getcoords() {
    return new Promise((resolve,reject) => {
        navigator.geolocation.getCurrentPosition(pos => {
            resolve({
                lat: pos.coords.latitude,
                lon: pos.coords.longitude
            });
        }, err => reject(err));
    });
}


async function getWeatherData(){
    try{
        const coords = await getcoords();
    const WeatherKey = 'b379eac0f0ac9f7b229afa3c9b3ad7a7';
    const res = await fetch(`https://api.openweathermap.org/data/2.5/weather?lat=${coords.lat}&lon=${coords.lon}&appid=${WeatherKey}&units=metric`);
    if(!res.ok)
        throw new Error("HTTP ERROR - STATUS " + res.status)

    const data = await res.json();
    const condtionIcon = `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;

    weatherEl.innerHTML = `<img src="${condtionIcon}" class="conditionIcon"/> 
                        <div class= "weather-info">
                           <p> ${data.main.temp} </p>
                           <p> ${data.name} </p>
                           </div>
    
    `
    console.log(data)

    }catch(e){
        console.error(e);
        alert(e);
    }
    
}



// Quotes Data
const QuoteOptions = {
    "method": "GET",
    headers: {
        "X-Api-Key": "V7+6smn+yvZ0zIVq8uwfyw==zzGcVlXkUg9xWTtZ"
    }
}
async function getQuoteData(){
    try{
        const res = await fetch('https://api.api-ninjas.com/v1/quotes',QuoteOptions);
        if(!res.ok)
            throw new Error(res.status);
    
        const data = await res.json();
        quoteEl.textContent = data[0].quote;
        quoteEl.innerHTML += `<span> - ${data[0].author} </span>`
        
        

    }catch(e){
        console.error(e);
    }
}


// time 

setInterval(() => {
    const d = new Date();
    const time = d.toLocaleTimeString("en-us",{timeStyle: "short"})
    document.querySelector("header").innerHTML = `<h1 class="time"> ${time} </h1>`
},1000)


getQuoteData();

getWeatherData();

RenderImageData();


