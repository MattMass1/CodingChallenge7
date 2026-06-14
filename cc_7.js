var input = document.getElementById("headline-input");   
var button = document.getElementById("update-btn");      
var headline = document.getElementById("cta-headline");  
button.addEventListener("click", function () {

  var newText = input.value;

  if (newText !== "") {
   
    headline.textContent = newText;

    
    input.value = "";
  }

});

// Added a live typing tracker for DOM as a bonus 
   input.addEventListener("keyup", function () {
     headline.textContent = input.value;
   });
gri