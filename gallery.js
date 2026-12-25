const get=id=>document.getElementById(id);
const blades={
 epee:['Шпага · Старинная академия','Попадите остриём в любую часть тела. Если оба спортсмена успели нанести укол почти одновременно, очко могут получить оба.'],
 foil:['Рапира · Крыша мегаполиса','Цельтесь в туловище. Если загорелись оба сигнала, важна правота атаки. Парируйте клинок, чтобы получить право на ответ.'],
 sabre:['Сабля · Олимпийская арена','Наносите уколы и рубящие удары по верхней части тела. Маска и руки до запястий тоже входят в цель.']
};
function choose(k){
 document.querySelectorAll('[data-blade]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.blade===k)));
 const [name,info]=blades[k];get('about').textContent=info;get('caption').textContent=name;get('shot').src='./'+k+'.webp';get('shot').alt=name;
}
choose('epee');
document.querySelectorAll('[data-blade]').forEach(b=>b.onclick=()=>choose(b.dataset.blade));
