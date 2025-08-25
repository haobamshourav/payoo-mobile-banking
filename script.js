// login button functionality

document.getElementById("logInButton").addEventListener("click", function(event){
    event.preventDefault();
    const mobileNumber = 1710112860;
    const pinNumber = 1000;
    const mobilNumberValue = document.getElementById("mobile-number").value
    const mobileNumberConverted = parseInt(mobilNumberValue)
    const pinNumberValue = document.getElementById("pin-number").value
    const pinNumberConverted = parseInt(pinNumberValue)
    if(mobileNumberConverted === mobileNumber && pinNumberConverted === pinNumber){
        window.location.href="./home.html"
    }
    else{
        alert("Invalid")
    }
})