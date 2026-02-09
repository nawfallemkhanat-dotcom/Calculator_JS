let displayCalculatrice = document.getElementById("testcalculatrice")

function displaynum(x){
    displayCalculatrice.value += x
}

function displayoperator(x){
    displayCalculatrice.value += '' x '' 
}

function calculator(){
    displayCalculatrice.value = eval(displayCalculatrice.value)
}

function deleteall(){
    displayCalculatrice.value = ""
}

function deleteone(){
    displayCalculatrice.value =
        displayCalculatrice.value.slice(0, -1)
}
