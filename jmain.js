let find = document.getElementById('find');
let typeSearsh = document.getElementById('typeSearsh');
let table = document.getElementById('table');
const days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
const months = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December"
];

let date = new Date();
let today = date.getDate();
let dayName = date.getDay();
let dayM = date.getMonth();
find.addEventListener('click',function(e){
    if(typeSearsh.value != ''){
        getCity();
    }
});

async function getCity(){
    let info = await fetch(`https://api.weatherapi.com/v1/forecast.json?key=f89d95d7c5624ce4a73153133251909&q=${typeSearsh.value}&days=3`);
    let city = await info.json();
    table.innerHTML=`<thead>
                    <tr>
                        <th class="firstD d-flex justify-content-between align-items-baseline"><p>${days[dayName]}</p> <span>${today} ${months[dayM]}</span></th>
                        <th class="sD">${days[dayName+1]}</th>
                        <th class="thrD">${days[dayName+2]}</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td class="firstD">
                            <div class="toDay ps-3">
                                <p>${city.location.name}</p>
                                <div class="temp w-75">
                                    <h2 class="text-white">${city.current.temp_c}C</h2>
                                    <img src="https:${city.current.condition.icon}" class="w-50" alt="">
                                </div>
                                <h6 class="text-primary">${city.current.condition.text}</h6>
                                <div class="d-inline">
                                    <img src="imgs/icon-umberella.png" alt="">
                                    <p class="d-inline">17%</p>
                                </div>
                                 <div class="d-inline ms-3">
                                    <img src="imgs/icon-wind.png" alt="">
                                    <p class="d-inline">${city.current.wind_mph}m/h</p>
                                </div>
                                 <div class="d-inline ms-3">
                                    <img src="imgs/icon-compass.png" alt="">
                                    <p class="d-inline">${city.current.wind_dir}</p>
                                </div>
                            </div>
                        </td>
                        <td class="sD text-center">
                            <div class="weatherI">
                                <img src="https:${city.forecast.forecastday[1].day.condition.icon}" alt="">
                                <h3 class="text-white">${city.forecast.forecastday[1].day.maxtemp_c}</h3>
                                <p>${city.forecast.forecastday[1].day.mintemp_c}</p>
                                <h6 class="text-primary">${city.forecast.forecastday[1].day.condition.text}</h6>
                            </div>
                        </td>
                        <td class="thrD text-center">
                            <div class="weatherI">
                                <img src="https:${city.forecast.forecastday[2].day.condition.icon}" alt="">
                                <h3 class="text-white">${city.forecast.forecastday[2].day.maxtemp_c}</h3>
                                <p>${city.forecast.forecastday[2].day.mintemp_c}</p>
                                <h6 class="text-primary">${city.forecast.forecastday[2].day.condition.text}</h6>
                            </div>
                        </td>
                    </tr>
                </tbody>`
}

async function displayCity(){
    let info = await fetch(`https://api.weatherapi.com/v1/forecast.json?key=f89d95d7c5624ce4a73153133251909&q=cairo&days=3`);
    let city = await info.json();
    table.innerHTML=`<thead>
                    <tr>
                        <th class="firstD d-flex justify-content-between align-items-baseline"><p>${days[dayName]}</p> <span>${today} ${months[dayM]}</span></th>
                        <th class="sD">${days[dayName+1]}</th>
                        <th class="thrD">${days[dayName+2]}</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td class="firstD">
                            <div class="toDay ps-3">
                                <p>${city.location.name}</p>
                                <div class="temp w-75">
                                    <h2 class="text-white">${city.current.temp_c}C</h2>
                                    <img src="https:${city.current.condition.icon}" class="w-50" alt="">
                                </div>
                                <h6 class="text-primary">${city.current.condition.text}</h6>
                                <div class="d-inline">
                                    <img src="imgs/icon-umberella.png" alt="">
                                    <p class="d-inline">17%</p>
                                </div>
                                 <div class="d-inline ms-3">
                                    <img src="imgs/icon-wind.png" alt="">
                                    <p class="d-inline">${city.current.wind_mph}m/h</p>
                                </div>
                                 <div class="d-inline ms-3">
                                    <img src="imgs/icon-compass.png" alt="">
                                    <p class="d-inline">${city.current.wind_dir}</p>
                                </div>
                            </div>
                        </td>
                        <td class="sD text-center">
                            <div class="weatherI">
                                <img src="https:${city.forecast.forecastday[1].day.condition.icon}" alt="">
                                <h3 class="text-white">${city.forecast.forecastday[1].day.maxtemp_c}</h3>
                                <p>${city.forecast.forecastday[1].day.mintemp_c}</p>
                                <h6 class="text-primary">${city.forecast.forecastday[1].day.condition.text}</h6>
                            </div>
                        </td>
                        <td class="thrD text-center">
                            <div class="weatherI">
                                <img src="https:${city.forecast.forecastday[2].day.condition.icon}" alt="">
                                <h3 class="text-white">${city.forecast.forecastday[2].day.maxtemp_c}</h3>
                                <p>${city.forecast.forecastday[2].day.mintemp_c}</p>
                                <h6 class="text-primary">${city.forecast.forecastday[2].day.condition.text}</h6>
                            </div>
                        </td>
                    </tr>
                </tbody>`
}
displayCity();