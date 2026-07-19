
let countel = document.getElementById("count-el")
let saveel = document.getElementById("save-el")
let totalel = document.getElementById("total-el")
let count = 0
let total = 0
function increment(){
    count += 1 ;
    countel.textContent =count

}

function save(){
    total += count 
    let countstr = count + " - "
    saveel.textContent += countstr 
    count = 0 
    countel.textContent = 0 
    totalel.textContent = "Total entries: "
    totalel.textContent += total
}