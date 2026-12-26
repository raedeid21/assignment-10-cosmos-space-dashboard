
const apodURL = "https://science.nasa.gov/wp-json/wp/v2/apod-basic";
const launchesURL = "https://lldev.thespacedevs.com/2.3.0/launches/upcoming/?limit=10";


const placeholderImage = "./assets/images/placeholder.webp";
const launchPlaceholder = "./assets/images/launch-placeholder.png";


const navLinks = document.querySelectorAll(".nav-link");
const sections = document.querySelectorAll(".app-section");
const sidebar = document.getElementById("sidebar");
const sidebarToggle = document.getElementById("sidebar-toggle");

const apodImage = document.getElementById("apod-image");
const apodTitle = document.getElementById("apod-title");
const apodDate = document.getElementById("apod-date");
const apodDateDetail = document.getElementById("apod-date-detail");
const apodExplanation = document.getElementById("apod-explanation");
const apodCopyright = document.getElementById("apod-copyright");
const apodDateInfo = document.getElementById("apod-date-info");
const apodMediaType = document.getElementById("apod-media-type");
const apodDateInput = document.getElementById("apod-date-input");
const apodDateLabel = document.querySelector(".date-input-wrapper span");
const loadDateBtn = document.getElementById("load-date-btn");
const todayApodBtn = document.getElementById("today-apod-btn");
const apodLoading = document.getElementById("apod-loading");
const apodImageContainer = document.getElementById("apod-image-container");
const fullResolutionBtn = document.querySelector("#apod-image-container button");

const featuredLaunch = document.getElementById("featured-launch");
const launchesGrid = document.getElementById("launches-grid");
const launchesCount = document.getElementById("launches-count");
const launchesCountMobile = document.getElementById("launches-count-mobile");


const planetCards = document.querySelectorAll(".planet-card");
const planetDetailImage = document.getElementById("planet-detail-image");
const planetDetailName = document.getElementById("planet-detail-name");
const planetDetailDescription = document.getElementById("planet-detail-description");
const planetDistance = document.getElementById("planet-distance");
const planetRadius = document.getElementById("planet-radius");
const planetMass = document.getElementById("planet-mass");
const planetDensity = document.getElementById("planet-density");
const planetOrbitalPeriod = document.getElementById("planet-orbital-period");
const planetRotation = document.getElementById("planet-rotation");
const planetMoons = document.getElementById("planet-moons");
const planetGravity = document.getElementById("planet-gravity");
const planetDiscoverer = document.getElementById("planet-discoverer");
const planetDiscoveryDate = document.getElementById("planet-discovery-date");
const planetBodyType = document.getElementById("planet-body-type");
const planetVolume = document.getElementById("planet-volume");
const planetFacts = document.getElementById("planet-facts");
const planetPerihelion = document.getElementById("planet-perihelion");
const planetAphelion = document.getElementById("planet-aphelion");
const planetEccentricity = document.getElementById("planet-eccentricity");
const planetInclination = document.getElementById("planet-inclination");
const planetAxialTilt = document.getElementById("planet-axial-tilt");
const planetTemp = document.getElementById("planet-temp");
const planetEscape = document.getElementById("planet-escape");
const planetComparisonTbody = document.getElementById("planet-comparison-tbody");


const planets = {
    mercury: {
        name: "Mercury", color: "#eab308", type: "Terrestrial", moons: 0,
        semimajorAxis: 57909000, perihelion: 46002000, aphelion: 69817000, eccentricity: 0.2056, inclination: 7.0,
        radius: 2439.7, mass: [3.30, 23], density: 5.43, volume: [6.08, 10], gravity: 3.7, escape: 4.25,
        orbit: 87.97, rotation: 1407.6, tilt: 0.03, temp: 167,
        discoverer: "Known since antiquity", discovered: "Ancient",
        description: "Mercury is the smallest planet and the closest one to the Sun.",
        facts: ["Smallest planet in the Solar System", "A year lasts only 88 Earth days", "Has no moons"]
    },
    venus: {
        name: "Venus", color: "#f97316", type: "Terrestrial", moons: 0,
        semimajorAxis: 108209000, perihelion: 107477000, aphelion: 108939000, eccentricity: 0.0068, inclination: 3.39,
        radius: 6051.8, mass: [4.87, 24], density: 5.24, volume: [9.28, 11], gravity: 8.87, escape: 10.36,
        orbit: 224.7, rotation: -5832.5, tilt: 177.4, temp: 464,
        discoverer: "Known since antiquity", discovered: "Ancient",
        description: "Venus is the hottest planet, wrapped in a thick carbon dioxide atmosphere.",
        facts: ["Hottest planet in the Solar System", "Spins backwards", "A day is longer than its year"]
    },
    earth: {
        name: "Earth", color: "#3b82f6", type: "Terrestrial", moons: 1,
        semimajorAxis: 149598000, perihelion: 147095000, aphelion: 152100000, eccentricity: 0.0167, inclination: 0,
        radius: 6371, mass: [5.97, 24], density: 5.51, volume: [1.08, 12], gravity: 9.8, escape: 11.19,
        orbit: 365.26, rotation: 23.93, tilt: 23.44, temp: 15,
        discoverer: "Known since antiquity", discovered: "Ancient",
        description: "Earth is the third planet from the Sun and the only known world with life.",
        facts: ["Only known planet with liquid water on its surface", "Atmosphere is about 78% nitrogen", "Formed about 4.5 billion years ago"]
    },
    mars: {
        name: "Mars", color: "#ef4444", type: "Terrestrial", moons: 2,
        semimajorAxis: 227956000, perihelion: 206700000, aphelion: 249200000, eccentricity: 0.0935, inclination: 1.85,
        radius: 3389.5, mass: [6.42, 23], density: 3.93, volume: [1.63, 11], gravity: 3.72, escape: 5.03,
        orbit: 686.98, rotation: 24.62, tilt: 25.19, temp: -65,
        discoverer: "Known since antiquity", discovered: "Ancient",
        description: "Mars is the Red Planet, coloured by iron oxide on its surface.",
        facts: ["Home of Olympus Mons, a giant volcano", "Has two moons: Phobos and Deimos", "A day is slightly longer than Earth's"]
    },
    jupiter: {
        name: "Jupiter", color: "#fb923c", type: "Gas Giant", moons: 101,
        semimajorAxis: 778479000, perihelion: 740595000, aphelion: 816363000, eccentricity: 0.0487, inclination: 1.3,
        radius: 69911, mass: [1.898, 27], density: 1.33, volume: [1.43, 15], gravity: 24.79, escape: 59.5,
        orbit: 4332.59, rotation: 9.93, tilt: 3.13, temp: -110,
        discoverer: "Known since antiquity", discovered: "Ancient",
        description: "Jupiter is the largest planet in the Solar System, a gas giant.",
        facts: ["Largest planet", "The Great Red Spot is a huge storm", "Has the shortest day of all planets"]
    },
    saturn: {
        name: "Saturn", color: "#facc15", type: "Gas Giant", moons: 285,
        semimajorAxis: 1432041000, perihelion: 1357554000, aphelion: 1506527000, eccentricity: 0.052, inclination: 2.49,
        radius: 58232, mass: [5.68, 26], density: 0.69, volume: [8.27, 14], gravity: 10.44, escape: 35.5,
        orbit: 10759.22, rotation: 10.66, tilt: 26.73, temp: -140,
        discoverer: "Known since antiquity", discovered: "Ancient",
        description: "Saturn is a gas giant famous for its bright ring system.",
        facts: ["Has the most spectacular rings", "Less dense than water", "Has the most known moons"]
    },
    uranus: {
        name: "Uranus", color: "#06b6d4", type: "Ice Giant", moons: 29,
        semimajorAxis: 2867043000, perihelion: 2732696000, aphelion: 3001390000, eccentricity: 0.047, inclination: 0.77,
        radius: 25362, mass: [8.68, 25], density: 1.27, volume: [6.83, 13], gravity: 8.69, escape: 21.3,
        orbit: 30688.5, rotation: -17.24, tilt: 97.77, temp: -195,
        discoverer: "William Herschel", discovered: "13/03/1781",
        description: "Uranus is an ice giant that rotates tipped on its side.",
        facts: ["Rotates on its side", "First planet discovered with a telescope", "Has faint rings"]
    },
    neptune: {
        name: "Neptune", color: "#2563eb", type: "Ice Giant", moons: 16,
        semimajorAxis: 4514953000, perihelion: 4471050000, aphelion: 4558857000, eccentricity: 0.0097, inclination: 1.77,
        radius: 24622, mass: [1.02, 26], density: 1.64, volume: [6.25, 13], gravity: 11.15, escape: 23.5,
        orbit: 60182, rotation: 16.11, tilt: 28.32, temp: -200,
        discoverer: "Johann Galle", discovered: "23/09/1846",
        description: "Neptune is the farthest planet from the Sun, a cold and windy ice giant.",
        facts: ["Has extremely fast winds", "Its position was predicted mathematically", "One orbit takes about 165 years"]
    }
};


for (let i = 0; i < navLinks.length; i++) {
    navLinks[i].addEventListener("click", function (event) {
        event.preventDefault();

        const sectionName = navLinks[i].getAttribute("data-section");

        for (let j = 0; j < sections.length; j++) {
            sections[j].classList.add("hidden");
        }

        document.getElementById(sectionName).classList.remove("hidden");

        for (let j = 0; j < navLinks.length; j++) {
            navLinks[j].classList.remove("bg-blue-500/10");
            navLinks[j].classList.remove("text-blue-400");
            navLinks[j].classList.add("text-slate-300");
        }

        navLinks[i].classList.add("bg-blue-500/10");
        navLinks[i].classList.add("text-blue-400");
        navLinks[i].classList.remove("text-slate-300");

        
        if (window.innerWidth < 1024) {
            sidebar.style.transform = "translateX(-100%)";
        }
    });
}

sidebarToggle.addEventListener("click", function () {
    
    if (sidebar.getBoundingClientRect().right > 0) {
        sidebar.style.transform = "translateX(-100%)";
    } else {
        sidebar.style.transform = "translateX(0)";
    }
});

window.addEventListener("resize", function () {
    if (window.innerWidth >= 1024) {
        sidebar.style.transform = "";
    }
});

function getNasaDate(daysAgo) {
    const day = new Date();
    day.setDate(day.getDate() - daysAgo);

    return day.toLocaleDateString("en-CA", { timeZone: "America/New_York" });
}

function showDateLabel(date) {
    const day = new Date(date);

    apodDateLabel.innerText = day.toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
        timeZone: "UTC"
    });
}


function getPlainText(text) {
    const element = new DOMParser().parseFromString(text, "text/html");

    return element.body.textContent.trim();
}

async function fetchApod(date) {
    
    const dateCode = date.slice(2).replaceAll("-", "");

    const response = await fetch(apodURL + "/" + dateCode);

    if (response.ok == false) {
        throw new Error("NASA APOD Error: " + response.status);
    }

    const data = await response.json();

    return data;
}

async function getApod(date) {
    apodLoading.classList.remove("hidden");
    apodImage.classList.add("hidden");
    removeVideo();

    try {
        let data;

        if (date == "") {
            
            date = getNasaDate(0);

            try {
                data = await fetchApod(date);
            } catch (error) {
                
                date = getNasaDate(1);
                data = await fetchApod(date);
            }
        } else {
            data = await fetchApod(date);
        }

        displayApod(data, date);

    } catch (error) {
        console.log("APOD Error:", error);

        apodTitle.innerText = "Unable to load space image";
        apodExplanation.innerText = "Please try again later.";

        apodImage.src = placeholderImage;
        apodImage.classList.remove("hidden");
    }

    apodLoading.classList.add("hidden");
}

function removeVideo() {
    const oldMedia = apodImageContainer.querySelectorAll("iframe, video, .apod-link");

    for (let i = 0; i < oldMedia.length; i++) {
        oldMedia[i].remove();
    }
}

function displayApod(data, date) {
    let title = "No title available";
    if (data.title) {
        title = getPlainText(data.title);
    }

    let explanation = "No explanation available.";
    if (data.explanation) {
        explanation = getPlainText(data.explanation);
    }

    let credit = "© NASA";
    if (data.credit) {
        credit = "Credit: " + getPlainText(data.credit);
    } else if (data.copyright) {
        credit = "Credit: " + getPlainText(data.copyright);
    }

    apodTitle.innerText = title;
    apodDate.innerText = "Astronomy Picture of the Day - " + date;
    apodDateDetail.innerText = date;
    apodDateInfo.innerText = date;
    apodExplanation.innerText = explanation;
    apodCopyright.innerText = credit;
    apodMediaType.innerText = data.media_type;

    apodDateInput.value = date;
    showDateLabel(date);

    if (data.media_type == "image") {
        if (data.hdurl) {
            apodImage.src = data.hdurl;
        } else {
            apodImage.src = data.url;
        }

        apodImage.alt = title;
        apodImage.classList.remove("hidden");
    } else {
        displayVideo(data);
    }
}

function displayVideo(data) {
    let videoLink = data.permalink;

    if (data.url) {
        videoLink = data.url;
    } else if (data.hdurl) {
        videoLink = data.hdurl;
    }

    let media;

    if (videoLink.includes(".mp4") || videoLink.includes(".webm")) {
        media = document.createElement("video");
        media.src = videoLink;
        media.controls = true;
        media.className = "absolute inset-0 w-full h-full z-10";
    } else if (videoLink.includes("youtube") || videoLink.includes("youtu.be") || videoLink.includes("vimeo")) {
        media = document.createElement("iframe");
        media.src = videoLink;
        media.allowFullscreen = true;
        media.className = "absolute inset-0 w-full h-full z-10";
    } else {
        media = document.createElement("a");
        media.href = videoLink;
        media.target = "_blank";
        media.innerText = "Open on NASA website";
        media.className = "apod-link absolute inset-0 flex items-center justify-center text-blue-400 underline z-10";
    }

    apodImageContainer.appendChild(media);
}

loadDateBtn.addEventListener("click", function () {
    if (apodDateInput.value != "") {
        getApod(apodDateInput.value);
    }
});

todayApodBtn.addEventListener("click", function () {
    getApod("");
});

apodDateInput.addEventListener("change", function () {
    if (apodDateInput.value != "") {
        showDateLabel(apodDateInput.value);
    }
});

fullResolutionBtn.addEventListener("click", function () {
    if (apodImage.classList.contains("hidden") == false) {
        window.open(apodImage.src, "_blank");
    }
});


function addImageFallback(image, fallback) {
    image.addEventListener("error", function () {
        
        if (image.getAttribute("src") != fallback) {
            image.src = fallback;
        }
    });
}



async function getLaunches() {
    try {
        const response = await fetch(launchesURL);

        if (response.ok == false) {
            throw new Error("Launch API Error: " + response.status);
        }

        const data = await response.json();

        displayLaunches(data.results);

    } catch (error) {
        console.log("Launches Error:", error);

        featuredLaunch.innerHTML = '<p class="text-red-400 p-4">Unable to load upcoming launches.</p>';
        launchesGrid.innerHTML = "";
        launchesCount.innerText = "0 Launches";
        launchesCountMobile.innerText = "0";
    }
}


function getLaunchInfo(launch) {
    const info = {
        name: "Unknown Mission",
        provider: "Unknown Provider",
        rocket: "Unknown Rocket",
        location: "Unknown Location",
        country: "Unknown Country",
        description: "No mission description available.",
        status: "TBD",
        image: launchPlaceholder,
        date: "Date unavailable",
        time: "Time unavailable",
        daysUntil: "N/A",
        link: ""
    };

    if (launch.name) {
        info.name = launch.name;
    }

    if (launch.launch_service_provider) {
        info.provider = launch.launch_service_provider.name;
    }

    if (launch.rocket && launch.rocket.configuration) {
        info.rocket = launch.rocket.configuration.full_name;
    }

    if (launch.pad) {
        info.location = launch.pad.name;

        if (launch.pad.location && launch.pad.location.country) {
            info.country = launch.pad.location.country.name;
        } else if (launch.pad.country) {
            info.country = launch.pad.country.name;
        }
    }

    if (launch.mission && launch.mission.description) {
        info.description = launch.mission.description;
    }

    if (launch.status) {
        info.status = launch.status.name;
    }

    if (launch.image) {
        info.image = launch.image.image_url;
    }

    if (launch.net) {
        const launchDate = new Date(launch.net);

        info.date = launchDate.toLocaleDateString("en-US", {
            month: "short",
            day: "numeric",
            year: "numeric",
            timeZone: "UTC"
        });

        info.time = launchDate.toLocaleTimeString("en-GB", {
            hour: "2-digit",
            minute: "2-digit",
            timeZone: "UTC"
        }) + " UTC";

        const difference = launchDate - new Date();
        info.daysUntil = Math.ceil(difference / (1000 * 60 * 60 * 24));

        if (info.daysUntil < 0) {
            info.daysUntil = 0;
        }
    }

    info.link = "https://www.google.com/search?q=" + encodeURIComponent(info.name);

    return info;
}

function displayLaunches(launches) {
    launchesCount.innerText = launches.length + " Launches";
    launchesCountMobile.innerText = launches.length;

    if (launches.length == 0) {
        featuredLaunch.innerHTML = '<p class="text-slate-400 p-4">No upcoming launches found.</p>';
        launchesGrid.innerHTML = "";
        return;
    }

    displayFeaturedLaunch(getLaunchInfo(launches[0]));

    let cartona = "";

    for (let i = 1; i < launches.length; i++) {
        const launch = getLaunchInfo(launches[i]);

        cartona += `
            <div class="bg-slate-800/50 border border-slate-700 rounded-2xl overflow-hidden hover:border-blue-500/30 transition-all group">
                <div class="relative h-48 bg-slate-900/50">
                    <img src="${launch.image}" alt="rocket launch" class="w-full h-full object-cover launch-image">
                    <div class="absolute top-3 right-3">
                        <span class="px-3 py-1 bg-blue-500/90 text-white rounded-full text-xs font-semibold">${launch.status}</span>
                    </div>
                </div>
                <div class="p-5">
                    <h4 class="font-bold text-lg mb-2 line-clamp-2 group-hover:text-blue-400 transition-colors">${launch.name}</h4>
                    <p class="text-sm text-slate-400 mb-3"><i class="fas fa-building text-xs"></i> ${launch.provider}</p>
                    <div class="space-y-2 mb-4 text-sm text-slate-300">
                        <p><i class="fas fa-calendar text-slate-500 w-4"></i> ${launch.date}</p>
                        <p><i class="fas fa-clock text-slate-500 w-4"></i> ${launch.time}</p>
                        <p><i class="fas fa-rocket text-slate-500 w-4"></i> ${launch.rocket}</p>
                        <p class="line-clamp-1"><i class="fas fa-map-marker-alt text-slate-500 w-4"></i> ${launch.location}</p>
                    </div>
                    <div class="flex pt-4 border-t border-slate-700">
                        <a href="${launch.link}" target="_blank" class="flex-1 text-center px-4 py-2 bg-slate-700 rounded-lg hover:bg-slate-600 transition-colors text-sm font-semibold">Details</a>
                    </div>
                </div>
            </div>`;
    }

    launchesGrid.innerHTML = cartona;

    const launchImages = document.querySelectorAll(".launch-image");

    for (let i = 0; i < launchImages.length; i++) {
        addImageFallback(launchImages[i], launchPlaceholder);
    }
}

function displayFeaturedLaunch(launch) {
    featuredLaunch.innerHTML = `
        <div class="relative bg-slate-800/30 border border-slate-700 rounded-3xl overflow-hidden">
            <div class="relative grid grid-cols-1 lg:grid-cols-2 gap-6 p-8">
                <div class="flex flex-col justify-between">
                    <div>
                        <div class="flex items-center gap-3 mb-4">
                            <span class="px-4 py-1.5 bg-blue-500/20 text-blue-400 rounded-full text-sm font-semibold"><i class="fas fa-star"></i> Featured Launch</span>
                            <span class="px-4 py-1.5 bg-green-500/20 text-green-400 rounded-full text-sm font-semibold">${launch.status}</span>
                        </div>
                        <h3 class="text-3xl font-bold mb-3 leading-tight">${launch.name}</h3>
                        <div class="flex flex-col xl:flex-row gap-4 mb-6 text-slate-400">
                            <span><i class="fas fa-building"></i> ${launch.provider}</span>
                            <span><i class="fas fa-rocket"></i> ${launch.rocket}</span>
                        </div>
                        <div class="inline-block px-6 py-3 bg-blue-500/20 rounded-xl mb-6">
                            <p class="text-2xl font-bold text-blue-400">${launch.daysUntil}</p>
                            <p class="text-xs text-slate-400">Days Until Launch</p>
                        </div>
                        <div class="grid xl:grid-cols-2 gap-4 mb-6">
                            <div class="bg-slate-900/50 rounded-xl p-4">
                                <p class="text-xs text-slate-400 mb-1"><i class="fas fa-calendar"></i> Launch Date</p>
                                <p class="font-semibold">${launch.date}</p>
                            </div>
                            <div class="bg-slate-900/50 rounded-xl p-4">
                                <p class="text-xs text-slate-400 mb-1"><i class="fas fa-clock"></i> Launch Time</p>
                                <p class="font-semibold">${launch.time}</p>
                            </div>
                            <div class="bg-slate-900/50 rounded-xl p-4">
                                <p class="text-xs text-slate-400 mb-1"><i class="fas fa-map-marker-alt"></i> Location</p>
                                <p class="font-semibold">${launch.location}</p>
                            </div>
                            <div class="bg-slate-900/50 rounded-xl p-4">
                                <p class="text-xs text-slate-400 mb-1"><i class="fas fa-globe"></i> Country</p>
                                <p class="font-semibold">${launch.country}</p>
                            </div>
                        </div>
                        <p class="text-slate-300 leading-relaxed mb-6">${launch.description}</p>
                    </div>
                    <a href="${launch.link}" target="_blank" class="self-start px-6 py-3 bg-blue-500 rounded-xl hover:bg-blue-600 transition-colors font-semibold">
                        <i class="fas fa-info-circle"></i> View Full Details
                    </a>
                </div>
                <div class="relative min-h-[300px] rounded-2xl overflow-hidden bg-slate-900/50">
                    <img src="${launch.image}" alt="rocket launch" class="featured-launch-image w-full h-full object-cover">
                </div>
            </div>
        </div>`;

    addImageFallback(document.querySelector(".featured-launch-image"), launchPlaceholder);
}


function toMillions(number) {
    return (number / 1000000).toFixed(2) + "M km";
}

function displayPlanetDetails(planetId) {
    const planet = planets[planetId];

    planetDetailImage.src = "./assets/images/" + planetId + ".png";
    planetDetailImage.alt = planet.name;

    planetDetailName.innerText = planet.name;
    planetDetailDescription.innerText = planet.description;
    planetDistance.innerText = toMillions(planet.semimajorAxis);
    planetRadius.innerText = planet.radius.toLocaleString("en-US") + " km";
    planetMass.innerText = planet.mass[0] + " × 10^" + planet.mass[1] + " kg";
    planetDensity.innerText = planet.density + " g/cm³";
    planetOrbitalPeriod.innerText = planet.orbit.toLocaleString("en-US") + " days";
    planetRotation.innerText = planet.rotation + " hours";
    planetMoons.innerText = planet.moons;
    planetGravity.innerText = planet.gravity + " m/s²";
    planetDiscoverer.innerText = planet.discoverer;
    planetDiscoveryDate.innerText = planet.discovered;
    planetBodyType.innerText = planet.type;
    planetVolume.innerText = planet.volume[0] + " × 10^" + planet.volume[1] + " km³";
    planetPerihelion.innerText = toMillions(planet.perihelion);
    planetAphelion.innerText = toMillions(planet.aphelion);
    planetEccentricity.innerText = planet.eccentricity;
    planetInclination.innerText = planet.inclination + "°";
    planetAxialTilt.innerText = planet.tilt + "°";
    planetTemp.innerText = planet.temp + "°C";
    planetEscape.innerText = planet.escape + " km/s";

    let cartona = "";

    for (let i = 0; i < planet.facts.length; i++) {
        cartona += `
            <li class="flex items-start">
                <i class="fas fa-check text-green-400 mt-1 mr-2"></i>
                <span class="text-slate-300">${planet.facts[i]}</span>
            </li>`;
    }

    planetFacts.innerHTML = cartona;

   
    for (let i = 0; i < planetCards.length; i++) {
        if (planetCards[i].getAttribute("data-planet-id") == planetId) {
            planetCards[i].style.boxShadow = "0 0 0 2px " + planet.color;
        } else {
            planetCards[i].style.boxShadow = "";
        }
    }
}

for (let i = 0; i < planetCards.length; i++) {
    planetCards[i].addEventListener("click", function () {
        displayPlanetDetails(planetCards[i].getAttribute("data-planet-id"));

        
        const details = document.getElementById("planet-detail-name").closest(".grid");
        details.style.scrollMarginTop = "100px";
        details.scrollIntoView({ behavior: "smooth" });
    });

    addImageFallback(planetCards[i].querySelector("img"), placeholderImage);
}

function displayPlanetComparison() {
    const ids = ["mercury", "venus", "earth", "mars", "jupiter", "saturn", "uranus", "neptune"];
    const cell = "px-4 md:px-6 py-3 md:py-4 text-slate-300 text-sm md:text-base whitespace-nowrap";

    let cartona = "";

    for (let i = 0; i < ids.length; i++) {
        const planet = planets[ids[i]];

       
        const distance = (planet.semimajorAxis / 149597870.7).toFixed(2);
        const diameter = Math.round(planet.radius * 2).toLocaleString("en-US");

        
        const mass = (planet.mass[0] * Math.pow(10, planet.mass[1]) / (5.97 * Math.pow(10, 24))).toFixed(3);

        cartona += `
            <tr class="hover:bg-slate-800/30 transition-colors">
                <td class="${cell} sticky left-0 bg-slate-800 z-10">
                    <div class="flex items-center space-x-2">
                        <div class="w-6 h-6 rounded-full" style="background-color: ${planet.color}"></div>
                        <span class="font-semibold">${planet.name}</span>
                    </div>
                </td>
                <td class="${cell}">${distance}</td>
                <td class="${cell}">${diameter}</td>
                <td class="${cell}">${mass}</td>
                <td class="${cell}">${planet.orbit.toLocaleString("en-US")} days</td>
                <td class="${cell}">${planet.moons}</td>
                <td class="${cell}"><span class="px-2 py-1 rounded text-xs bg-blue-500/50 text-blue-200">${planet.type}</span></td>
            </tr>`;
    }

    planetComparisonTbody.innerHTML = cartona;
}


apodDateInput.max = getNasaDate(0);
addImageFallback(apodImage, placeholderImage);
addImageFallback(planetDetailImage, placeholderImage);

displayPlanetDetails("earth");
displayPlanetComparison();
getApod("");
getLaunches();