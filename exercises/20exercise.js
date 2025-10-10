let valor1 = Number("123");
let valor2 = String(123);
let valor3 = Boolean(0);
let valor4 = Boolean("");

console.log(valor1, typeof valor1); 
console.log(valor2, typeof valor2); 
console.log(valor3, typeof valor3); 
console.log(valor4, typeof valor4); 

// se muestran conversiones de tipo: texto a número, número a texto y valores a booleanos.
// 0 y "" son considerados falsos en JS.