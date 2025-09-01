function encoding(string) {
    let resultado = ""
    let conteo = 1

    for (let i = 0; i < string.length; i++) {
        if (string[i] === string[i + 1]) {
            conteo++
        } else {
            resultado += conteo + string[i]
            conteo = 1
        }
    }

    return resultado
}

function decoding(string) {
  let resultado = "";
  let i = 0;

  while (i < string.length) {
    let numeroStr = "";

    while (!isNaN(string[i])) {
      numeroStr += string[i];
      i++;
    }

    let numero = parseInt(numeroStr);

    
    if (!string[i]) {
      throw new Error("falta letra después del número");
    }

    let letra = string[i];
    resultado += letra.repeat(numero);
    i++; 
  }

  return resultado;
}






module.exports = {
encoding,
decoding,
}


    
    






       
       
       
          
          
           
        
                
           
        
    
    
   










