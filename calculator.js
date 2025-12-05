let display = document.getElementById('display')
let currentinput = "0";

function updateDisplay()
{
    display.textContent = currentinput; 
}

function appendNumber(num)
{
    currentinput += num
    updateDisplay();
}
function clearDisplay() 
{
    currentinput = "0"
    updateDisplay()
}

function del()
{

    currentinput = currentinput.slice(0, -1) || "0"
    updateDisplay()
}


