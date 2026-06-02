let currentLoc = 1;
const maxLocation = 4; // Total Pages count + 1

const p1 = document.querySelector("#p1");
const p2 = document.querySelector("#p2");
const p3 = document.querySelector("#p3");

function nextPage() {
    if(currentLoc < maxLocation) {
        switch(currentLoc) {
            case 1:
                p1.classList.add("flipped");
                p1.style.zIndex = 1;
                break;
            case 2:
                p2.classList.add("flipped");
                p2.style.zIndex = 2;
                break;
            case 3:
                p3.classList.add("flipped");
                p3.style.zIndex = 3;
                break;
        }
        currentLoc++;
    }
}

function goFirstPage() {
    p1.classList.remove("flipped");
    p1.style.zIndex = 3;
    
    p2.classList.remove("flipped");
    p2.style.zIndex = 2;
    
    p3.classList.remove("flipped");
    p3.style.zIndex = 1;
    
    currentLoc = 1;
}