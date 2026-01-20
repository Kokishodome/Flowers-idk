let bigImage = document.getElementById('myFav')
let miniFlowers = document.getElementById('miniFlowers')
let circles = miniFlowers.children

for (let i = 0; i < 6; i++){
    circles[i].onmouseenter = function(){
        bigImage.src = circles[i].src
    }
}

// make a new site for the 67 site 