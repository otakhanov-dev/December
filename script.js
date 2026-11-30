const cover=document.querySelector('#cover');const letter=document.querySelector('#letter');
document.querySelector('#open').addEventListener('click',()=>{cover.hidden=true;letter.hidden=false;window.scrollTo({top:0,behavior:'smooth'});});
document.querySelector('#back').addEventListener('click',()=>{letter.hidden=true;cover.hidden=false;window.scrollTo({top:0,behavior:'smooth'});});
