
export const numeroALetras = (num: number): string => {
    if (num < 1 || num > 1000) return "Solo números del 1 al 1000";
    
    // CASO ESPECIAL: 1000 y 100
    if (num === 1000) return "mil";
    if (num === 100) return "cien";

    const unidades = ["", "uno", "dos", "tres", "cuatro", "cinco", "seis", "siete", "ocho", "nueve"];
    const especiales = ["diez", "once", "doce", "trece", "catorce", "quince", "dieciséis", "diecisiete", "dieciocho", "diecinueve"];
    const decenas = ["", "diez", "veinte", "treinta", "cuarenta", "cincuenta", "sesenta", "setenta", "ochenta", "noventa"];
    const centenas = ["", "ciento", "doscientos", "trescientos", "cuatrocientos", "quinientos", "seiscientos", "setecientos", "ochocientos", "novecientos"];
  
    let texto = "";
    
    // 1. CALCULAMOS CENTENAS
    const c = Math.floor(num / 100);
    const resto = num % 100;
  
    if (c > 0) texto += centenas[c] + " ";
  
    // 2. CALCULAMOS EL RESTO (Decenas y Unidades)
    if (resto === 0) {
      return texto.trim(); // Ej: 200, 300...
    } else if (resto < 10) {
      texto += unidades[resto];
    } else if (resto < 20) {
      texto += especiales[resto - 10];
    } else if (resto < 30) {
      // Caso especial 21-29 (veintiuno, veintidós...)
      if (resto === 20) texto += "veinte";
      else texto += "veinti" + unidades[resto % 10];
    } else {
      const d = Math.floor(resto / 10);
      const u = resto % 10;
      texto += decenas[d];
      if (u > 0) texto += " y " + unidades[u];
    }
    
    return texto.trim();
  };