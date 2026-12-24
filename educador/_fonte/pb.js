// Converte um <svg> colorido em desenho para colorir (contorno marinho, fundo branco).
function paraPB(svg){
  const INK='#1B2A5E';
  svg.querySelectorAll('.sombra,.brilho').forEach(n=>n.remove());
  svg.querySelectorAll('*').forEach(n=>{
    if(n.closest('.tinta')){ if(n.getAttribute('fill')!=='none'&&n.tagName!=='g')n.setAttribute('fill',INK); if(n.getAttribute('stroke')&&n.getAttribute('stroke')!=='none')n.setAttribute('stroke',INK); return; }
    if(['g','svg','defs','clipPath','mask','title'].includes(n.tagName)){ if(n.getAttribute('fill')&&n.getAttribute('fill')!=='none')n.setAttribute('fill','#fff'); if(n.getAttribute('stroke')&&n.getAttribute('stroke')!=='none')n.setAttribute('stroke',INK); return; }
    const cs=getComputedStyle(n);
    if(cs.fill!=='none')n.setAttribute('fill','#fff');
    if(cs.stroke!=='none'){n.setAttribute('stroke',INK);}
    n.removeAttribute('opacity');n.style.opacity='';n.setAttribute('fill-opacity','1');
  });
}
if(typeof module!=='undefined')module.exports={paraPB};
