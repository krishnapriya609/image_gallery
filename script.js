const displayedImg = document.getElementById("displayed-img");
const imageTitle = document.getElementById("image-title");
const imageDescription = document.getElementById("image-description");
const thumbBar = document.querySelector(".thumbnail-bar");
const themeBtn = document.getElementById("themeBtn");

const planets = [
{
name:"Mercury",
image:"https://upload.wikimedia.org/wikipedia/commons/4/4a/Mercury_in_true_color.jpg",
description:"Mercury is the closest planet to the Sun and the smallest planet in our Solar System."
},
{
name:"Venus",
image:"https://upload.wikimedia.org/wikipedia/commons/e/e5/Venus-real_color.jpg",
description:"Venus is the hottest planet and is often called Earth's twin."
},
{
name:"Earth",
image:"https://upload.wikimedia.org/wikipedia/commons/9/97/The_Earth_seen_from_Apollo_17.jpg",
description:"Earth is the only known planet that supports life."
},
{
name:"Mars",
image:"https://upload.wikimedia.org/wikipedia/commons/0/02/OSIRIS_Mars_true_color.jpg",
description:"Mars is known as the Red Planet because of its reddish appearance."
},
{
name:"Jupiter",
image:"https://upload.wikimedia.org/wikipedia/commons/e/e2/Jupiter.jpg",
description:"Jupiter is the largest planet in the Solar System."
},
{
name:"Saturn",
image:"https://upload.wikimedia.org/wikipedia/commons/c/c7/Saturn_during_Equinox.jpg",
description:"Saturn is famous for its spectacular ring system."
},
{
name:"Uranus",
image:"https://upload.wikimedia.org/wikipedia/commons/3/3d/Uranus2.jpg",
description:"Uranus rotates on its side unlike most planets."
},
{
name:"Neptune",
image:"https://upload.wikimedia.org/wikipedia/commons/5/56/Neptune_Full.jpg",
description:"Neptune is the farthest planet from the Sun and has powerful winds."
}
];

// Default Planet
displayPlanet(planets[0]);

// Create thumbnails using loop
for(let planet of planets){

    const thumbnail = document.createElement("img");

    thumbnail.src = planet.image;
    thumbnail.alt = planet.name;

    thumbBar.appendChild(thumbnail);

    thumbnail.addEventListener("click", () => {
        displayPlanet(planet);
    });
}

// Function
function displayPlanet(planet){

    displayedImg.src = planet.image;
    imageTitle.textContent = planet.name;
    imageDescription.textContent = planet.description;

}

// Dark / Light Mode
themeBtn.addEventListener("click", () => {

    document.body.classList.toggle("dark");

    if(document.body.classList.contains("dark")){
        themeBtn.textContent = "🌙 Dark Mode";
    }else{
        themeBtn.textContent = "☀️ Light Mode";
    }

});