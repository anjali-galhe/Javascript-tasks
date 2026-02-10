function convert(){
    alert("button is clicked");
    let inputValue = parseFloat(document.getElementById("inputValue").value);
    let from = document.getElementById("fromUnit");
    let to = document.getElementById("toUnit") ;
    let result = document.getElementById("result");

    let fromUnit = from.options[from.selectedIndex].value;
    let toUnit = to.options[to.selectedIndex].value;

    let meters;
    switch(fromUnit){
        case "meters":
            meters = inputValue;
            break;
            case "kilometers":
            meters = inputValue * 1000;
            break;
            case "centimeters":
            meters = inputValue / 100;
            break;
            case "inches":
            meters = inputValue * 0.0254;
            break;
            case "foot":
            meters = inputValue * 0.3048;
            break;
            default:
                   result.innerText = "unknown inputunit" 
                return;   
              }
let convertedValue;
switch(toUnit){
        case "meters":
            convertedValue = meters;
            break;
            case "kilometers":
            convertedValue = meters / 1000;
            break;
            case "centimeters":
            convertedValue = meters * 100;
            break;
            case "inches":
            convertedValue = meters / 0.0254;
            break;
            case "foot":
            convertedValue = meters / 0.3048;
            break;
            default:
                   result.innerText = "unknown outputunit" 
                return;     
}
result.innerText = `${inputValue} ${fromUnit} = ${convertedValue.toFixed(4)} ${toUnit}`;

}
