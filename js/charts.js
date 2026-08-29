const Charts={
 renderHourly(data,unit='C'){
   const el=document.getElementById('hourly'); const h=data.hourly; const now=data.current.time;
   let start=Math.max(0,h.time.findIndex(t=>t>=now)); if(start<0) start=0;
   el.innerHTML=h.time.slice(start,start+12).map((t,i)=>{const idx=start+i,[name,ico]=weatherInfo(h.weather_code[idx]);return `<div class="hour ${i===0?'current':''}"><div class="time">${i===0?'Agora':new Date(t).toLocaleTimeString('pt-BR',{hour:'2-digit',minute:'2-digit'})}</div><div class="ico">${ico}</div><div class="temp">${formatTemp(h.temperature_2m[idx],unit)}</div><div class="rain">💧 ${h.precipitation_probability[idx]??0}%</div></div>`}).join('');
 },
 renderDaily(data,unit='C'){
   const el=document.getElementById('daily'),d=data.daily; const max=Math.max(...d.temperature_2m_max);
   el.innerHTML=d.time.map((t,i)=>{const [name,ico]=weatherInfo(d.weather_code[i]);const date=new Date(`${t}T12:00:00`);const day=i===0?'Hoje':date.toLocaleDateString('pt-BR',{weekday:'short'}).replace('.','');const w=Math.max(15,Math.round(d.temperature_2m_max[i]/max*100));return `<div class="day"><div class="day-name">${day}</div><div class="day-weather"><span>${ico}</span><span>${name}</span></div><div class="bar"><span style="--w:${w}%"></span></div><div class="day-temp">${formatTemp(d.temperature_2m_max[i],unit)} <span class="day-range">/ ${formatTemp(d.temperature_2m_min[i],unit)}</span></div></div>`}).join('');
 }
};
function formatTemp(c,unit){return unit==='F'?`${Math.round(c*9/5+32)}°F`:`${Math.round(c)}°C`}
