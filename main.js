document.writeln("<h1>clase 2: Bucles en JS</h1>")
document.writeln("Funcion for <br>")

for (let i=1;i<=1;i++){
    document.writeln("hola #"+i+"<br>")
}
    for (let i=1;i<=23;i++){
    document.writeln("juan23 #"+i+"<br>")
}

for (let i=1;i<=1;i++){
    document.writeln("01010001 #")
 
}
 document.writeln("<br> Todos los numeros de 2 cifras <br>")
for (let i=10;i<=99;i=i+1){
    document.writeln(i)
 }
 document.writeln("<br><br> Numeros Pares menores")
 for (let i=1;i<=50;i=i+2){
    document.writeln("Impar #"+i+"<br>")
 }
 document.writeln("<br><br> Numeros Impares mayores")
 for (let i=1;i<=50;i=i+2){
    document.writeln("Par #"+i+"<br>")
 }
 document.writeln("<br><br> Numeros Impares y Pares al 50")
 for (let i=1;i<=50;i=i+1){
    if(i%2==0){
document.writeln(+i+"Par<br>")
    }else{
        document.writeln(+i+" Impar<br>")
    }
    
 }

 document.writeln("<br>EJERCICIO INTEGRADOR<br>")
 document.writeln("10 PRIMEROS MÚLTIPLOS<br>")
 let number = parseInt(prompt("ingresa el número"))
document.writeln("El número elegido es "+number+"<br>")
 for (let i=0;i<=10;i=i+1){
    document.writeln(i*number)
}