let sumas = [];
let repeticion = 1;

for (let i = 1; i <= 50; i++) {
  let numero1 = Math.ceil(Math.random() * 6);
  let numero2 = Math.ceil(Math.random() * 6);
  let suma = numero1 + numero2;

  sumas.push(suma);
}
console.log(sumas)
sumas.sort((a,b) => a - b)
console.log(sumas)

for(let j = 0; j < sumas.length; j++)
{
  if(sumas[j] === sumas[j+1])
  {
    repeticion++
  } else{
    document.write(
      `<p>La suma ${sumas[j]} tiene ${repeticion} repeticiones</p>`
    );
    repeticion = 1;
  }
}