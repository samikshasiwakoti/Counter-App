const countDisplay = document.getElementById("count");
const increaseBtn = document.getElementById("increase");
const decreaseBtn = document.getElementById("decrease");
const resetBtn = document.getElementById("reset");

let count = 0;

function display()
{
    countDisplay.textContent = count;

}

increaseBtn.addEventListener("click", function()
{
    count++;
    display();

});

decreaseBtn.addEventListener("click",function()
{
    count--;
    display();
})

resetBtn.addEventListener("click",function()

{
    count =0;
    display();
})
