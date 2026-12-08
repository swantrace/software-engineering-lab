console.log('A');
setTimeout(()=>console.log('B'),0);
Promise.resolve().then(()=>{
  console.log('C');
  queueMicrotask(()=>console.log('D'));
});
queueMicrotask(()=>console.log('E'));
async function work(){
  console.log('F');
  await 0;
  console.log('G');
}
work();
console.log('H');
