function showSection(id){
    document.querySelectorAll("main section").forEach(sec => sec.classList.add("hidden"));
    document.getElementById(id).classList.remove("hidden");
}

function buyStars(amount){
    alert("Stars sotib olish: " + amount);
    // Telegram bot API orqali purchase request yuboriladi
}

function buyStarsCustom(){
    let amount = document.getElementById("customStars").value;
    buyStars(amount);
}

function buyPremium(days){
    alert("Premium sotib olish: " + days + " kun");
}
