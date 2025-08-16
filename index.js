const countriesFilePath = "./data.json";
const countries = document.getElementById("countries");
const search = document.getElementById("search");
const region = document.getElementById("region");
const regionsList=document.querySelector(".regionsList");
const modeButton = document.querySelector(".mode");

search.addEventListener("keyup", displayCountriesBySearchValue);
region.addEventListener("click", filterByRegion);
modeButton.addEventListener("click", changeMode);
regionsList.addEventListener("click",selectRegion);
countries.addEventListener("click",displayDetailPageOfCountry);

let countriesData = [];
const details = { countryName: search.value.trim().toLowerCase(), currentRegion: region.value.trim().toLowerCase() };

async function fetchData(file) {
    try {
        const response = await fetch(file);
        return response.json();
    }
    catch (error) {
        console.log("Error While Parsing Json Data File:", error);
        return [];
    }

}

function displayCountries(data) {
    countries.innerHTML = "";
    data.forEach(country => {
        const countryBox = document.createElement("div");
        const countryImage = document.createElement("img");
        const countryDetails = document.createElement("div");
        const countryName = document.createElement("p");
        const countrySubdetails = document.createElement("div");
        const populationText = document.createElement("p");
        const populationNumber = document.createElement("span");
        const regionText = document.createElement("p");
        const regionName = document.createElement("span");
        const capitalText = document.createElement("p");
        const capitalName = document.createElement("span");

        countryBox.classList.add("countryBox","element", "rounded-md", "overflow-hidden", "bg-lightModeElements", "flex", "flex-col", "space-y-6");
        countryImage.classList.add("inputBox", "w-full", "h-50");
        countryImage.setAttribute("src", country.flags.png);
        countryImage.setAttribute("alt", `${country.name} flag`);
        countryDetails.classList.add("mb-6", "w-[90%]", "mx-auto");
        countryName.classList.add("name","font-[800]", "text-xl", "mb-4");
        countryName.innerText = country.name;
        countrySubdetails.classList.add("flex", "flex-col", "space-y-1");
        populationText.classList.add("font-[800]", "text-lg");
        populationText.innerText = "Population: ";
        populationNumber.classList.add("font-[400]");
        populationNumber.innerText = country.population;
        regionText.classList.add("font-[800]", "text-lg");
        regionText.innerText = "Region: ";
        regionName.classList.add("font-[400]");
        regionName.innerText = country.region;
        capitalText.classList.add("font-[800]", "text-lg");
        capitalText.innerText = "Capital: ";
        capitalName.classList.add("font-[400]");
        capitalName.innerText = country.capital;

        countryBox.appendChild(countryImage);
        countryDetails.appendChild(countryName);
        populationText.appendChild(populationNumber);
        countrySubdetails.appendChild(populationText);
        regionText.appendChild(regionName);
        countrySubdetails.appendChild(regionText);
        capitalText.appendChild(capitalName);
        countrySubdetails.appendChild(capitalText);
        countryDetails.appendChild(countrySubdetails);
        countryBox.appendChild(countryDetails);
        countries.appendChild(countryBox);
    });
}

function displayFilterBox(data, filterType) {
    filterType.innerHTML="";
    data.forEach(element => {
        const li = document.createElement("li");
        li.classList.add("regionName","hover:cursor-pointer","hover:text-lightModeInput");
        li.innerText = element;
        filterType.appendChild(li);
    });
}

async function loadData() {
    countriesData = await fetchData(countriesFilePath);
    const regions = [];
    for (let index = 0; index < countriesData.length; index++) {
        if (!regions.includes(countriesData[index].region)) {
            regions.push(countriesData[index].region);
        }
    }
    displayFilterBox(regions, regionsList);
    displayCountries(countriesData);
}

function filterAndDisplayData() {
    const filteredData = countriesData.filter(country => {
        return ((country.name.toLowerCase()).includes(details.countryName)) && (country.region.toLowerCase().includes(details.currentRegion));
    });
    displayCountries(filteredData);
    displayMode();
}

function displayCountriesBySearchValue() {
    details.countryName = search.value.trim().toLowerCase();
    filterAndDisplayData();
}

function selectRegion(e){
    const element=e.target;
    if(element.closest(".regionName")){
        details.currentRegion=element.innerText.trim().toLowerCase();
        region.querySelector(".name").innerText=element.innerText;
        regionsList.classList.add("hidden");
        filterAndDisplayData();
    }
}

function filterByRegion() {
    regionsList.classList.remove("hidden");
    region.querySelector(".name").innerText="Filter by Region";
}

function displayMode() {
    const elements = document.querySelectorAll(".element");
    if(modeButton.classList.contains("dark-mode")){
        modeButton.querySelector("svg").classList.add("fill-darkModeText");
        modeButton.querySelector("svg").classList.remove("fill-lightModeText");
        document.body.classList.add("bg-darkModeBackground", "text-darkModeText");
        document.body.classList.remove("bg-lightModeBackground", "text-lightModeText", "light-mode");
        elements.forEach(item => {
            item.classList.add("bg-darkModeElements");
            item.classList.remove("bg-lightModeElements");
        });
    }
    else{
        modeButton.querySelector("svg").classList.remove("fill-darkModeText");
        modeButton.querySelector("svg").classList.add("fill-lightModeText");
        document.body.classList.remove("bg-darkModeBackground", "text-darkModeText");
        document.body.classList.add("bg-lightModeBackground", "text-lightModeText", "light-mode");
        elements.forEach(item => {
            item.classList.remove("bg-darkModeElements");
            item.classList.add("bg-lightModeElements");
        });
    }
   
}

function changeMode() {
    if (!modeButton.classList.contains("dark-mode")) {
        modeButton.classList.add("dark-mode");
        displayMode();
    }
    else {
        modeButton.classList.remove("dark-mode");
        displayMode();
    }
}

function createDetailPage(data){
    const detail=document.createElement("section");
    const container=document.createElement("div");
    const back=document.createElement("button");
    const countryContainer=document.createElement("div");
    const image=document.createElement("img");
    const properties=document.createElement("div");
    const name=document.createElement("p");
    const detailsContainer=document.createElement("div");
    const mainDetails=document.createElement("ul");
    const nativeName=document.createElement("li");
    const nativeNameHeading=document.createElement("span");
    const nativeNameValue=document.createElement("span");
    const population=document.createElement("li");
    const populationHeading=document.createElement("span");
    const populationValue=document.createElement("span");
    const regionItem=document.createElement("li");
    const regionHeading=document.createElement("span");
    const regionValue=document.createElement("span");
    const subRegion=document.createElement("li");
    const subRegionHeading=document.createElement("span");
    const subRegionValue=document.createElement("span");
    const capital=document.createElement("li");
    const capitalHeading=document.createElement("span");
    const capitalValue=document.createElement("span");
    const subDetails=document.createElement("ul");
    const topLevelDomain=document.createElement("li");
    const topLevelDomainHeading=document.createElement("span");
    const topLevelDomainValue=document.createElement("span");
    const currencies=document.createElement("li");
    const currenciesHeading=document.createElement("span");
    const currenciesValue=document.createElement("span");
    const languages=document.createElement("li");
    const languagesHeading=document.createElement("span");
    const languagesValue=document.createElement("span");
    const borderCountries=document.createElement("li");
    const borderCountriesHeading=document.createElement("span");
    const borderCountriesValue=document.createElement("div");

    container.classList.add("w-[90%]","mx-auto","py-15");
    detail.classList.add("detail");
    back.classList.add("back","element","px-8","py-2","bg-lightModeElements","rounded-md","flex","items-center","font-[800]","hover:cursor-pointer");
    back.textContent = "← Back";
    countryContainer.classList.add("flex","flex-col","space-y-10","mt-15","items-center","lg:flex-row","lg:justify-between","lg:space-y-0");
    image.classList.add("w-[100%]","lg:w-[45%]","element");
    image.setAttribute("src",data.flags.png);
    image.setAttribute("alt", `${data.name} flag`);
    properties.classList.add("space-y-8","w-[100%]","lg:w-[45%]");
    name.classList.add("font-[800]", "text-xl");
    name.innerText=data.name;
    detailsContainer.classList.add("flex","flex-col","gap-10","sm:flex-row","sm:justify-between","lg:flex-col","2xl:flex-row","2xl:justify-between");
    mainDetails.classList.add("space-y-2");
    nativeNameHeading.classList.add("font-[800]", "text-lg","mr-2");
    nativeNameHeading.innerText="Native Name:";
    nativeNameValue.classList.add("font-[400]");
    nativeNameValue.innerText=data.nativeName;
    populationHeading.classList.add("font-[800]", "text-lg","mr-2");
    populationHeading.innerText="Population:";
    populationValue.classList.add("font-[400]");
    populationValue.innerText=data.population;
    regionHeading.classList.add("font-[800]", "text-lg","mr-2");
    regionHeading.innerText="Region:";
    regionValue.classList.add("font-[400]");
    regionValue.innerText=data.region;
    subRegionHeading.classList.add("font-[800]", "text-lg","mr-2");
    subRegionHeading.innerText="Sub Region:";
    subRegionValue.classList.add("font-[400]");
    subRegionValue.innerText=data.subregion;
    capitalHeading.classList.add("font-[800]", "text-lg","mr-2");
    capitalHeading.innerText="Capital:";
    capitalValue.classList.add("font-[400]");
    capitalValue.innerText=data.capital || "N/A";
    subDetails.classList.add("space-y-2");
    topLevelDomainHeading.classList.add("font-[800]", "text-lg","mr-2");
    topLevelDomainHeading.innerText="Top Level Domain:";
    topLevelDomainValue.classList.add("font-[400]");
    topLevelDomainValue.innerText=data.topLevelDomain[0] || "N/A";
    currenciesHeading.classList.add("font-[800]", "text-lg","mr-2");
    currenciesHeading.innerText="Currencies:";
    currenciesValue.classList.add("font-[400]");
    let totalCurrencies="";
    if(data.currencies){
        data.currencies.forEach((element,index) => {
            totalCurrencies+=element.code;
            if(index!=data.currencies.length-1){
                totalCurrencies+=", ";
            }
        });
    }
    currenciesValue.innerText=totalCurrencies || "N/A";
    languagesHeading.classList.add("font-[800]", "text-lg","mr-2");
    languagesHeading.innerText="Languages:";
    languagesValue.classList.add("font-[400]");
    let totalLanguages="";
    if(data.languages){
        data.languages.forEach((element,index) => {
            totalLanguages+=element.name;
            if(index!=data.languages.length-1){
                totalLanguages+=", ";
            }
        });
    }
    languagesValue.innerText=totalLanguages || "N/A";
    borderCountries.classList.add("flex","flex-col","gap-3","sm:flex-row","sm:items-start")
    borderCountriesHeading.classList.add("font-[800]", "text-lg");
    borderCountriesHeading.innerText="Border Countries:";
    borderCountriesValue.classList.add("flex","space-x-2","flex-wrap","space-y-6","items-start");
    if(data.borders){
        data.borders.forEach(element => {
            const borderCountry=document.createElement("span");
            borderCountry.classList.add("element","px-6","py-2","font-[400]");
            const countryNameByCode=countriesData.find(country => {
                return country.alpha3Code===element;
            });
            borderCountry.innerText=countryNameByCode.name;
            borderCountriesValue.appendChild(borderCountry);
        });
    }
    container.appendChild(back);
    back.addEventListener("click",backToCountriesPage);
    countryContainer.appendChild(image);
    properties.appendChild(name);
    nativeName.appendChild(nativeNameHeading);
    nativeName.appendChild(nativeNameValue);
    mainDetails.appendChild(nativeName);
    population.appendChild(populationHeading);
    population.appendChild(populationValue);
    mainDetails.appendChild(population);
    regionItem.appendChild(regionHeading);
    regionItem.appendChild(regionValue);
    mainDetails.appendChild(regionItem);
    subRegion.appendChild(subRegionHeading);
    subRegion.appendChild(subRegionValue);
    mainDetails.appendChild(subRegion);
    capital.appendChild(capitalHeading);
    capital.appendChild(capitalValue);
    mainDetails.appendChild(capital);
    detailsContainer.appendChild(mainDetails);
    topLevelDomain.appendChild(topLevelDomainHeading);
    topLevelDomain.appendChild(topLevelDomainValue);
    subDetails.appendChild(topLevelDomain);
    currencies.appendChild(currenciesHeading);
    currencies.appendChild(currenciesValue);
    subDetails.appendChild(currencies);
    languages.appendChild(languagesHeading);
    languages.appendChild(languagesValue);
    subDetails.appendChild(languages);
    detailsContainer.appendChild(subDetails);
    properties.append(detailsContainer);
    borderCountries.appendChild(borderCountriesHeading);
    borderCountries.appendChild(borderCountriesValue);
    properties.appendChild(borderCountries);
    countryContainer.appendChild(properties);
    container.appendChild(countryContainer);
    detail.appendChild(container);
    document.querySelector(".main").appendChild(detail);    
}

function displayDetailPageOfCountry(e){
    const element=e.target;
    if(element.closest(".countryBox")){
        const findCountry=countriesData.find(country => {
            return country.name===element.closest(".countryBox").querySelector(".name").innerText;
        });
        console.log(findCountry);
        document.querySelector(".description").classList.add("hidden");
        createDetailPage(findCountry);
        displayMode();
        details.countryName="";
        details.currentRegion="";
        search.value="";
        region.querySelector(".name").innerText="Filter by Region";
        filterAndDisplayData();
    }
}

function backToCountriesPage(){
    document.querySelector(".detail").remove();
    document.querySelector(".description").classList.remove("hidden");
}

loadData();