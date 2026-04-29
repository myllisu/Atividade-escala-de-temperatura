document.addEventListener("DOMContentLoaded", () => {

    const inputFields = ['inserirvalor', 'marcarcelsius', 'marcarfareheint', 'marcarkelvin'];
    inputFields.forEach(id => {
        const element = document.getElementById(id);
        if (element.type === 'text' || element.type === 'number') {
            element.addEventListener('input', calculateTemperature);
        } else {
            element.addEventListener('change', calculateTemperature);
        }
    });
});

function calculateTemperature() {
    const inputValue = parseFloat(document.getElementById('inserirvalor').value);
    const resultElement = document.getElementById('Resultado');
    
  
    const isC = document.getElementById('marcarcelsius').checked;
    const isF = document.getElementById('marcarfareheint').checked;
    const isK = document.getElementById('marcarkelvin').checked;

    
    if (isNaN(inputValue)) {
        resultElement.innerText = "...";
        return;
    }

    
    let celsius = 0;
    if (isC) celsius = inputValue;
    else if (isF) celsius = (inputValue - 32) * 5/9;
    else if (isK) celsius = inputValue - 273.15;

    if (celsius < -273.15) {
        resultElement.innerText = "Error: Below Absolute Zero!";
        resultElement.style.color = "red";
        return;
    }

    resultElement.style.color = "black";
    
    let fahrenheit = (celsius * 9/5) + 32;
    let kelvin = celsius + 273.15;

    resultElement.innerHTML = `
        Celsius: ${celsius.toFixed(2)}°C <br>
        Fahrenheit: ${fahrenheit.toFixed(2)}°F <br>
        Kelvin: ${kelvin.toFixed(2)}K
    `;
}
