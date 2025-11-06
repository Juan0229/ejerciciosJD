/* Ejercicios con IF (solo IF)
1. Crea una variable llamada edad y asígnale un valor numérico. Si la edad es mayor o igual a
18, muestra el mensaje &quot;Puedes votar en las elecciones&quot;. */
let edad = 20;
if (edad >= 18) {
    console.log("Puedes votar en las elecciones");
}
/*2. Desarrolla un sistema que muestre &quot;Stock crítico, reabastecer urgente&quot; cuando el stock
sea menor a 5 unidades.*/
let stock = 3;
if (stock < 5) {
    console.log("Stock crítico, reabastecer urgente");
}
/* 3. Crea una variable llamada número con cualquier valor entero. Si el número es par
(divisible entre 2), muestra el mensaje &quot;El número [numero] es par&quot;. */
let numero = 8;
if (numero % 2 === 0) {
    console.log("El número " + numero + " es par");
}
/*4. Crea un validador que muestre &quot;Contraseña segura&quot; solo si la contraseña tiene 8
caracteres o más. Nota: averiguar para que sirve length*/
let contraseña = "segura123";
if (contraseña.length >= 8) {
    console.log("Contraseña segura");
}
/* 5. Crea una variable totalCompra con un valor numérico. Si el total de la compra es mayor a
$10000, muestra &quot;¡Felicidades! Obtienes un 10% de descuento&quot;.*/
let totalCompra = 12000;
if (totalCompra > 10000) {
    console.log("¡Felicidades! Obtienes un 10% de descuento");
}

/* Ejercicios con ELSE (IF + ELSE)
1. Crea un sistema que reciba una calificación y muestre: &quot;Aprobado&quot; si la nota es 3 o más,
&quot;Reprobado&quot; si es menor.*/
let calificacion = 4;
if (calificacion >= 3) {
    console.log("Aprobado");
} else {
    console.log("Reprobado");
}

/*2. Crea una variable número. Si el número es par, muestra &quot;El número es par&quot;, de lo
contrario muestra &quot;El número es impar&quot;.*/
let numero1 = 6 ;
if (numero1 % 2 === 0) {
    console.log("El número :"+numero1+" es par");
} else {
    console.log("El número:"+numero1+" es impar");
}
/*3. Implementa un control de acceso que muestre: &quot;Acceso concedido&quot; si el usuario es
premium, “Acceso denegado&quot; si no lo es.*/
let esPremium = false;
if (esPremium) {
    console.log("Acceso concedido");
} else {
    console.log("Acceso denegado");
}       

/*4. Crea un programa que calcule el precio final de un producto. Si el cliente tiene membresía
(variable booleana tienemembresia), aplica un 15% de descuento al precio original, de lo
contrario el precio se mantiene igual. Muestra el precio final.*/
let precioOriginal = 200;
let tieneMembresia = true;
let precioFinal;    
if (tieneMembresia) {
    precioFinal = precioOriginal * 0.85;
} else {    
    precioFinal = precioOriginal;
}
console.log("El precio final es: $" + precioFinal);

/*5. Desarrolla un programa que verifique si una persona puede conducir. Debe tener 18 años
o más y poseer licencia.*/
let Edad = 20;
let tienelicencia = true ;
if (Edad >= 18 && tienelicencia === true) {
    console.log("Puedes conducir");
} else {
    console.log("No puedes conducir");
}

/*Ejercicios con ELSE IF
1. Crea un conversor de calificaciones que asigne: A (4.0-5.0), B (3.5-3.9), C (3.4-3.0), D (&lt;2.9)*/
let conversorCalificacion = 3.7;
if (conversorCalificacion >= 4.0 && conversorCalificacion <= 5.0) {
    console.log("Calificación A");
} else if (conversorCalificacion >= 3.5 && conversorCalificacion <= 3.9) {
    console.log("Calificación B");
} else if (conversorCalificacion >= 3.0 && conversorCalificacion <= 3.4) {
    console.log("Calificación C");
} else if (conversorCalificacion < 2.9) {       
    console.log("Calificación D");
} else {
    console.log("Calificación inválida");
} 

/*2. Implementa un sistema de descuentos: 0% para compras &lt; $100000, 10% para compras
entre $100000-$500000, 20% para compras &gt; $500000.*/
let compra = 40000;
let descuento = 0;
if (compra <=100000) {
    descuento = 0
} else if (compra >= 100000 && compra <= 500000) {
    descuento = 0.10;
} else if (compra > 500000) {
    descuento = 0.20;
}
let precioConDescuento = compra - (compra * descuento);
console.log("El precio con descuento es: $" +precioConDescuento);

/* 3. Crea una variable talla con valores como &quot;S&quot;, &quot;M&quot;, &quot;L&quot;, &quot;XL&quot;. Muestra el equivalente
numérico:
&quot;S&quot; → &quot;Talla pequeña (36-38)&quot;
&quot;M&quot; → &quot;Talla mediana (40-42)&quot;
&quot;L&quot; → &quot;Talla grande (44-46)&quot;
&quot;XL&quot; → &quot;Talla extra grande (48-50)&quot;, De lo contrario: &quot;Talla no válida&quot;.*/
/*3. Crea una variable talla con valores como "S", "M", "L", "XL". Muestra el equivalente
numérico:
"S" → "Talla pequeña (36-38)"
"M" → "Talla mediana (40-42)"
"L" → "Talla grande (44-46)"
"XL" → "Talla extra grande (48-50)", De lo contrario: "Talla no válida".*/
let talla=51;
if(talla>=36&&talla<=38){
    console.log("Talla pequeña")
}else if(talla>=40&&talla<=42){
    console.log("Talla mediana")
}else if(talla>=44&&talla<=46){
    console.log("Talla grande")
}else if(talla>=48&&talla<=50){
    console.log("Talla extra grande")
}else{
    console.log("Talla no valida")
}
/*4. Crea dos variables: peso (en kg) y altura (en metros). Calcula el IMC con la fórmula: IMC = peso / (altura * altura). Clasifica según:
IMC menor a 18.5: "Bajo peso"
IMC entre 18.5 y 24.9: "Peso normal"
IMC entre 25 y 29.9: "Sobrepeso"
IMC 30 o más: "Obesidad"
Ejemplo: 
Tu IMC es: 22.5
Clasificación: Peso normal
*/
let peso=70;
let altura=1.70;
let IMC=peso/(altura*altura);
console.log("Tu IMC es: "+IMC);
let clasificacion;
if(IMC<18.5){
clasificacion="Bajo peso";
}else if(IMC>=18.5&&IMC<= 24.9){
clasificacion="Peso normal";
}else if(IMC>=25&&IMC<=29.9){
clasificacion="Sobrepeso";
}else{
clasificacion="Obesidad";
}
console.log("Clasificación:"+clasificacion);