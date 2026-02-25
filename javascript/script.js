const buttons = document.querySelectorAll(".counter_button");
const value = document.querySelector(".conter_value");

let count = 0;

buttons.forEach(function(btn) {
    btn.addEventListener("click", function() {
        if (btn.textContent === "+") {
            count++;
        } else {
            if (count > 0) {   
                count--;
            }
        }
        value.textContent = count;
    });
});