function calcular() {
    const num1 = parseInt(document.getElementById("num1").value);
    const num2 = parseInt(document.getElementById("num2").value);
    let operacion = document.getElementById("operacion").value;
    let resultado; 
  
    if (operacion === "+") { resultado = num1 + num2 }
    if (operacion === "-") { resultado = num1 - num2 }
    if (operacion === "*") { resultado = num1 * num2 }
    if (operacion === "/") { resultado = num1 / num2 }
  
    const parrafo = document.getElementById('resultado');
    parrafo.innerHTML = "Resultado: " + resultado;
  }
  