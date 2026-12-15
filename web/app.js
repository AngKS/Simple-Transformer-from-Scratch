const $ = id => document.getElementById(id);

function vector(pos){
 return Array.from({length:16},(_,i)=>(i%2?Math.cos:Math.sin)(pos/10000**(2*Math.floor(i/2)/16)));
}
function render(){
 const pos=Number($('pos').value);
 const start=Math.max(0,Math.min(pos-8,111));
 $('value').textContent=pos;
 $('map').replaceChildren();
 for(let n=start;n<start+17;n++){
 const row=document.createElement('div');
 if(n===pos)row.className='selected';
 row.textContent=n;
 vector(n).forEach((v,i)=>{
 const tile=document.createElement('span');
 tile.style.background=v<0?'#ff947b':'#bdb2ff';
 tile.style.opacity=Math.abs(v);
 tile.title='Position '+n+', dimension '+i+' = '+v.toFixed(4);
 row.append(tile);
 });
 $('map').append(row);
 }
 $('vector').textContent=vector(pos).map(x=>x.toFixed(3)).join('  ');
}
$('pos').oninput=render;
render();
