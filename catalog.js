const URL_BASE='https://bhsexrfugadibsyjexji.supabase.co',KEY='sb_publishable_4t2kTVWZi7x1xcWNQbVszA_WXBNFnB6';
const $=id=>document.getElementById(id);let categories=[],products=[],productImages=[],productCategoryLinks=[],selectedCategory='',selectedVehicle='',cart=[];const icons=['🛢️','⚡','🔩','🌀','⚙️','🔧','🔘','〰️','🔩','📟','🛠️'];
try{cart=JSON.parse(localStorage.getItem('tvd-catalog-cart')||'[]');localStorage.removeItem('tvd-selected-vehicle')}catch{}if(!Array.isArray(cart))cart=[];
async function get(table,query){let response=await fetch(`${URL_BASE}/rest/v1/${table}?${query}`,{headers:{apikey:KEY,Authorization:`Bearer ${KEY}`}});if(!response.ok)throw Error('No se pudo cargar el catálogo.');return response.json()}
async function getAll(table,query){let rows=[],offset=0;for(;;){let batch=await get(table,query+'&limit=1000&offset='+offset);rows.push(...batch);if(batch.length<1000)return rows;offset+=batch.length}}
// Índice inicial público: marca, modelo e intervalos inclusivos. Nunca guarda la selección del cliente.
const initialDirectory={
  "Ford":[["EcoSport",2003,2021],["Fiesta",1994,2019],["Focus",2000,2019],["Ka",1997,2023],["Ka+",2014,2023],["Verona",1993,1996],["Ranger",2012,2019],["Courier",1997,2013],["Escort",1994,2003],["Escort SW",2000,2002],["Orion",1993,1998],["Royale",1991,1996],["Versailles",1991,1996]],
  "Fiat":[["147",1976,1995],["500",2007,2022],["Argo",2017,2026],["Cronos",2017,2026],["Fastback",2022,2026],["Fiorino/V700",1980,2026],["Grand Siena",2012,2023],["Mobi",2016,2026],["Palio",1996,2023],["Pulse",2021,2026],["Strada/Ram700",1998,2026],["Uno",1984,2023],["Croma",2005,2011],["Stilo",2002,2011],["Stilo Multi Wagon",2004,2008],["Brava",1998,2003],["Doblo",2001,2021],["Elba",1985,1996],["Idea",2003,2016],["Marea",1998,2007],["Marea Weekend",1998,2007],["Palio Weekend",1996,2020],["Premio",1985,1995],["Siena",1996,2020],["Punto",1999,2020],["Strada",2020,2026],["Bravo",1998,2002,2010,2017],["Linea",2008,2016],["Toro",2016,2026],["Cinquecento",1994,1998],["Panda",2003,2012],["Qubo",2012,2016],["Seicento",1998,2010],["Tipo",1993,1997],["Uno/Furgoneta",1984,2016],["Uno/Mille",1984,2013],["Elba Weekend",1986,1990,1992,1996],["Oggi",1983,1985],["Panorama",1981,1986],["Pick-up 147",1978,1993],["Spazio",1982,1984],["Albea",2002,2009]],
  "Peugeot":[["206",2001,2010],["207",2008,2013],["208",2013,2016],["Partner Rapid",2022,2025],["206 SW",2005,2008],["207 SW",2008,2013],["Hoggar",2010,2014]],
  "Nissan":[["Kubistar",2003,2009],["Livina",2009,2014],["Kicks",2016,2021],["March",2011,2015]],
  "Renault":[["Clio",1996,2016],["Duster",2011,2026],["Kangoo",2000,2017],["Laguna",1998,2001],["Logan",2007,2025],["Megane",1998,2010],["Megane Grand Tour",2006,2013],["Megane II",2005,2012],["Oroch",2015,2026],["Sandero",2006,2025],["Scenic",1998,2012],["Symbol",2009,2018],["Captur",2015,2026],["Fluence",2011,2018],["Grand Scenic",2004,2009],["Megane CC",2008,2010],["Stepway",2008,2025],["Arkana",2021,2026],["Clio IV",2016,2019],["Kangoo III",2018,2026],["Kardian",2024,2026],["Kwid",2017,2025],["Twingo",2001,2002],["Laguna II",2002,2007]],
  "Alfa Romeo":[["145",1995,1999],["146",1998,2001],["159",2006,2011],["MiTo",2009,2021]],
  "Chevrolet":[["Aveo",2009,2015],["Aveo5",2009,2011],["Cruze",2009,2016],["Cruze Limited",2016,2016],["Cruze Sport6",2012,2016],["Cruze Station Wagon",2012,2015],["Orlando",2011,2015],["Sonic",2012,2018],["Tracker",2013,2026],["Trax",2013,2020],["Montana",2003,2021,2023,2026],["Onix",2012,2026],["Onix Plus",2019,2026],["Agile",2009,2015],["Astra",1994,2012],["Blazer",1995,2011],["Celta",2000,2016],["Classic",2002,2016],["Cobalt",2011,2020],["Corsa",1994,2012],["Meriva",2002,2012],["Prisma",2006,2020],["S10",1995,2011],["Spin",2012,2026],["Tigra",1994,2000],["Vectra",1994,2011],["Zafira",2001,2012],["Equinox",2018,2021],["Joy",2017,2024],["Joy Plus",2020,2024],["Calibra",1993,1997],["Chevette",1973,1994],["Chevy 500",1983,1995],["Ipanema",1989,1998],["Kadett",1989,1998],["Monza",1982,1996],["Omega",1992,2004],["Silverado",1997,2000],["Suprema",1993,1996]],
  "Pontiac":[["G3",2009,2010],["G3 Wave",2009,2010]],
  "Saturn":[["Astra",2008,2009]],
  "Volkswagen":[["Caddy II",2005,2009],["Gol / Voyage",1994,2023],["Gol Country",1997,2008,2011,2014],["Parati",1994,2014],["Quantum",1994,2006],["Santana",1994,2007],["Saveiro",1990,2026],["CrossFox",2005,2019],["Fox",2003,2022],["Golf",1995,1998,2001,2014],["Polo",1994,2018],["SpaceCross",2011,2017],["SpaceFox",2006,2022],["Suran",2006,2022],["Suran Cross",2011,2015],["Kombi",2006,2013],["Gacel",1987,1994],["Logus",1993,1997],["Pointer",1993,1997],["Senda",1989,1997]],
  "Audi":[["A3",2002,2006]],
  "Seat":[["Córdoba",1996,2009],["Ibiza",1995,2009],["Inca",1995,2005]],
  "Daewoo":[["Lanos",1997,2001],["Leganza",1997,2002],["Matiz",1998,2002],["Nubira",1997,1999],["Tacuma",2000,2002],["Espero",1993,1998],["Prince",1994,1995],["Super Salon",1994,1995]],
  "Honda":[["City",2009,2021],["Civic",2007,2021],["Fit",2008,2021],["HR-V",2015,2021],["WR-V",2017,2021]],
  "Hyundai":[["Trajet",2000,2001],["Tucson",2004,2006]],
  "Jeep":[["Compass",2017,2026],["Renegade",2015,2026]],
  "Mitsubishi":[["Pajero TR4",2007,2015]],
  "Lancia":[["Musa",2004,2012],["Y",1996,2003],["Ypsilon",2003,2021]],
  "Dodge":[["Vision",2015,2018]],
  "Citroën":[["C3",2003,2016],["C3 Picasso",2012,2015]]
};
const directoryKey='tvd-models-v1';
function readDirectory(){
  try{
    const saved=JSON.parse(localStorage.getItem(directoryKey));
    if(saved && Date.now()-saved.time<86400000 && Array.isArray(saved.rows) && saved.rows.length &&
       saved.rows.every(r=>Array.isArray(r)&&typeof r[0]==='string'&&typeof r[1]==='string'&&Array.isArray(r[2])&&r[2].every(Number.isInteger)))return saved.rows;
  }catch{}
  return Object.entries(initialDirectory).flatMap(([make,models])=>models.map(([model,...ranges])=>{
    const years=[];
    for(let i=0;i<ranges.length;i+=2)for(let y=ranges[i];y<=ranges[i+1];y++)years.push(y);
    return [make,model,years];
  }));
}
let directory=readDirectory();
// Cada consulta se comparte entre el selector, los resultados y las sugerencias.
// Conservar solo un conjunto pequeño durante la visita, sin guardar la selección.
const requests=new Map();
function reuse(key,start){
  if(requests.has(key))return requests.get(key);
  const pending=start().catch(err=>{
    if(requests.get(key)===pending)requests.delete(key);
    throw err;
  });
  if(requests.size>=20)requests.delete(requests.keys().next().value);
  requests.set(key,pending);
  return pending;
}
function forModel(make,model){
  const family=modelGroup(make,model);
  const names=family?unique([...family.names,...directory.filter(([m,n])=>modelGroup(m,n)===family).map(r=>r[1])]):[model];
  const models=names.length===1?'eq.'+encodeURIComponent(model):'in.'+encodeURIComponent('('+names.map(n=>JSON.stringify(n)).join(',')+')');
  return applications('make=eq.'+encodeURIComponent(make)+'&model='+models);
}
function applications(filter){
  return reuse('v:'+filter,async()=>{
    const rows=await getAll('vehicles','select=id,make,model,year,version,p:product_vehicles!inner(i:product_id)&order=id&p.order=product_id&'+filter);
    const links=[],byProduct=new Map();
    for(const v of rows){
      let items=v.p;
      if(items.length>=1000)items=await getAll('product_vehicles','select=i:product_id&vehicle_id=eq.'+v.id+'&order=product_id');
      delete v.p;
      for(const {i} of items){
        links.push({vehicle_id:v.id,product_id:i});
        if(!byProduct.has(i))byProduct.set(i,[]);
        byProduct.get(i).push(v);
      }
    }
    return {rows,links,byProduct};
  });
}
function forProduct(id){
  return reuse('p:'+id,()=>getAll('vehicles','select=id,make,model,year,version,p:product_vehicles!inner()&p.product_id=eq.'+encodeURIComponent(id)+'&order=id'));
}
function groupModels(rows){
  const groups=new Map();
  for(const v of rows){
    const model=v.model,key=JSON.stringify([v.make,model]);
    if(!groups.has(key))groups.set(key,[v.make,model,new Set()]);
    groups.get(key)[2].add(v.year);
  }
  return Array.from(groups.values(),([make,model,years])=>[make,model,[...years].sort((a,b)=>a-b)]);
}
let vocabulary, directoryReady;
function indexFields(models,versions){
  const fields={make:new Set(),model:new Set(),year:new Set(),version:new Set(versions)};
  for(const [make,model,years] of models){
    fields.make.add(make);
    if(make==='Volkswagen'&&model==='Gol / Voyage'){fields.model.add('Gol');fields.model.add('Voyage')}
    else fields.model.add(model);
    for(const year of years)fields.year.add(year);
  }
  return Object.entries(fields).map(([name,values])=>[name,Array.from(values,v=>[v,searchTokens(v)])]);
}
async function refreshDirectory(){
  let versions;
  try{
    const res=await fetch('/api/modelos');
    if(!res.ok)throw Error('Directorio');
    const next=await res.json();
    if(!Array.isArray(next.versions)||!Array.isArray(next.models)||next.models.some(r=>!Array.isArray(r)||!Array.isArray(r[2])))throw Error('Formato');
    directory=next.models;
    versions=next.versions;
  }catch{
    // Si no hay función disponible, recuperar el vocabulario público sin vínculos entre repuestos y vehículos.
    const rows=await getAll('vehicles','select=make,model,year,version,p:product_vehicles!inner()&order=id');
    directory=groupModels(rows);
    versions=rows.map(v=>v.version).filter(Boolean);
  }
  vocabulary=indexFields(directory,versions);
  try{localStorage.setItem(directoryKey,JSON.stringify({time:Date.now(),rows:directory}))}catch{}
  fillMakes(true);
  fillModels(true);
}
let versionRequest=0;
async function fillVersions(keep=false){
  const seq=++versionRequest,make=$('make').value,model=$('model').value;
  if(!model){options($('version'),[],'Todas las versiones');return}
  if(!keep)options($('version'),[],'Cargando versiones…');
  try{
    const {rows,links}=await forModel(make,model);
    if(seq!==versionRequest)return;
    const years=unique(rows.map(v=>v.year));
    options($('year'),years,'Todos los años',true);
    const year=$('year').value;
    const current=year?rows.filter(v=>String(v.year)===year):rows;
    options($('version'),vehicleVersions(current,links),'Todas las versiones',keep);
  }catch{
    if(seq===versionRequest)options($('version'),[],'Sin conexión. Reintenta la búsqueda');
  }
}
function unique(values){return [...new Set(values)].sort(fitOrder.compare)}
function options(el,values,placeholder,keep=false){
  const previous=keep?el.value:'';
  // Evitar cerrar un selector móvil abierto cuando llegan los mismos datos.
  if(el.options.length!==values.length+1 || el.options[0].text!==placeholder ||
     values.some((v,i)=>el.options[i+1].value!==String(v))){
    el.replaceChildren(new Option(placeholder,''),...values.map(v=>new Option(v,v)));
  }
  el.disabled=!values.length;
  if(previous!==el.value)el.value=previous&&values.some(v=>String(v)===previous)?previous:'';
}
function fillMakes(keep=false){
  const priority=['Fiat','Renault','Chevrolet','Volkswagen','Nissan','Peugeot','Ford','Jeep','Audi'];
  const makes=unique(directory.map(row=>row[0]));
  options($('make'),[...priority.filter(m=>makes.includes(m)),...makes.filter(m=>!priority.includes(m))],'Selecciona marca',keep);
}
function fillModels(keep=false){
  const models=directory.filter(row=>row[0]===$('make').value).map(([make,model])=>displayModel({make,model}));
  options($('model'),unique(models),'Selecciona modelo',keep);
  fillYears(keep);
}
function fillYears(keep=false){
  const years=directory.filter(([make,model])=>make===$('make').value&&displayModel({make,model})===$('model').value).flatMap(r=>r[2]);
  options($('year'),unique(years),'Todos los años',keep);
  fillVersions(keep);
}
function resetVehicle(){selectedVehicle='';fillMakes();fillModels()}
$('make').onchange=()=>fillModels();
$('model').onchange=()=>fillYears();
$('year').onchange=()=>fillVersions();
function inCategory(p,id){return p.category_id===id||productCategoryLinks.some(link=>link.product_id===p.id&&link.category_id===id)}function categoryNames(p){return categories.filter(c=>inCategory(p,c.id)).map(c=>c.name).join(' ')}function categoryIcon(id){let i=categories.findIndex(c=>c.id===id);return icons[i%icons.length]||'🔩'}
// Desenhos locais e decorativos, associados ao nome da categoria, sem depender da ordem do banco.
const CATEGORY_ART={
  'Filtros':`<ellipse cx="48" cy="62" rx="25" ry="5" fill="#dce8e5" stroke="none"/><path d="M28 19v34c0 7 40 7 40 0V19" fill="#e4eceb"/><ellipse cx="48" cy="19" rx="20" ry="7" fill="#f8fbfa"/><ellipse cx="48" cy="19" rx="9" ry="3" fill="#c5fa20"/><path d="M33 30v17M38 31v18M58 31v18M63 30v17" stroke="#879b9c"/><path d="M30 54c7 5 29 5 36 0"/>`,
  'Bujías':`<g transform="rotate(28 48 40)"><path d="M43 7h10v13H43z" fill="#d6e0df"/><path d="M40 20h16l-2 21H42z" fill="#f9fbfa"/><path d="M43 25h10M42 30h12M42 35h12" stroke="#9aabac"/><path d="M39 41l4-5h10l4 5-4 6H43z" fill="#b9c8c8"/><path d="M43 47h10v15H43z" fill="#d4dedd"/><path d="M43 50h10M43 54h10M43 58h10" stroke="#879999"/><path d="M48 62v7h6v-4"/><path d="M45 15h6" stroke="#91ca17"/></g>`,
  'Amortiguadores':`<g transform="rotate(30 48 40)"><circle cx="48" cy="7" r="4" fill="#e1e9e7"/><path d="M48 11v10"/><path d="M44 21h8v12h-8z" fill="#d6e2df"/><path d="M39 34h18v25H39z" fill="#7c9291"/><path d="M37 37h22M37 44h22M37 51h22M37 58h22" stroke="#0879d1" stroke-width="4"/><path d="M43 59v7h10v-7" fill="#bdceca"/><circle cx="48" cy="70" r="4" fill="#e1e9e7"/></g>`,
  'Resortes':`<path d="M31 14c0-6 34-6 34 0s-34 6-34 12 34 6 34 0M31 26c0 6 34 6 34 0M31 26v10c0 6 34 6 34 0V26M31 36v10c0 6 34 6 34 0V36M31 46v10c0 6 34 6 34 0V46M31 56v6c0 6 34 6 34 0v-6" stroke="#0879d1" stroke-width="4"/><path d="M36 15c4-3 20-3 24 0" stroke="#c5fa20"/>`,
  'Rodamientos y Maceros':`<circle cx="48" cy="39" r="29" fill="#c8d6d4"/><circle cx="48" cy="39" r="22" fill="#edf3f1"/><circle cx="48" cy="39" r="10" fill="#f8fbfa"/><g fill="#859b99"><circle cx="48" cy="23" r="3.1"/><circle cx="59" cy="28" r="3.1"/><circle cx="64" cy="39" r="3.1"/><circle cx="59" cy="50" r="3.1"/><circle cx="48" cy="55" r="3.1"/><circle cx="37" cy="50" r="3.1"/><circle cx="32" cy="39" r="3.1"/><circle cx="37" cy="28" r="3.1"/></g><path d="M30 18l3-3" stroke="#80c400"/>`,
  'Juntas homocinéticas y capuchones':`<path d="M9 42h20l5-7 9 2 7-4v17l-7-4-9 2-5-6H9z" fill="#dce6e3"/><path d="M50 32l6-3 5 4 4-5 5 5 4-5 5 5 4-3v23l-4-3-5 5-4-5-5 5-4-5-5 4-6-3z" fill="#465c5c"/><path d="M56 32v18M65 32v18M74 32v18" stroke="#a4b7b2"/><path d="M83 34h5v15h-5" fill="#c8d6d4"/><circle cx="21" cy="42" r="5" fill="#f9fbfa"/><path d="M57 26h16" stroke="#a2d317"/>`,
  'Rótulas':`<path d="M35 45h27l8 12-7 5H32l-6-5z" fill="#b8c9c6"/><path d="M34 54h28M34 58h28" stroke="#7d9390"/><path d="M39 45v-8c0-9 18-9 18 0v8" fill="#667d7d"/><path d="M43 33l2-16h6l2 16" fill="#dbe5e2"/><path d="M45 17l1-7h4l1 7" fill="#c2d3d0"/><path d="M42 40c4 2 8 2 12 0" stroke="#a1d018"/><circle cx="32" cy="55" r="2" fill="#f9fbfa"/><circle cx="64" cy="55" r="2" fill="#f9fbfa"/>`,
  'Estabilizadores de suspensión':`<g transform="rotate(42 48 40)"><path d="M44 16h8v48h-8z" fill="#a7bcb8"/><path d="M44 25h8M44 30h8M44 54h8M44 58h8" stroke="#6a8380"/><circle cx="48" cy="12" r="8" fill="#c9d7d4"/><circle cx="48" cy="12" r="3" fill="#f9fbfa"/><circle cx="48" cy="67" r="8" fill="#c9d7d4"/><circle cx="48" cy="67" r="3" fill="#f9fbfa"/><path d="M46 36h4v12h-4z" fill="#c5fa20"/></g>`,
  'Terminales de dirección':`<path d="M10 31h31l10 5v12l-10 4H10z" fill="#bdceca"/><path d="M10 35h22M10 39h22M10 43h22M10 47h22" stroke="#7e9691"/><path d="M33 29h9l8 5v15l-8 5h-9z" fill="#dce7e3"/><path d="M38 32v19M43 33v17" stroke="#8da39d"/><path d="M50 36c4-7 10-10 17-9 9 1 15 8 15 16 0 8-7 13-16 13H50z" fill="#889e99"/><path d="M55 38c3-5 8-7 13-6 5 1 9 4 10 9H55z" fill="#455f5e"/><path d="M56 46h22c-1 5-5 8-11 9H56z" fill="#b6c9c4"/><path d="M62 55l2 12h6l2-12" fill="#d9e4e1"/><path d="M64 59h6M64 63h6" stroke="#7e9691"/><path d="M58 36h14" stroke="#a6d915"/>`,
  'Sensores':`<path d="M28 26h40l6 5v15H23V31z" fill="#536b6b"/><path d="M24 29h-7v13h7M68 29h11v13H68" fill="#b9ccc6"/><circle cx="19.5" cy="35.5" r="2" fill="#f7faf9"/><circle cx="74.5" cy="35.5" r="2" fill="#f7faf9"/><path d="M34 26V16h24v10" fill="#374f50"/><path d="M38 18h16v6H38z" fill="#d7e4e0"/><path d="M42 20v3M47 20v3M52 20v3" stroke="#748c86"/><path d="M38 46v8h20v-8" fill="#93a9a4"/><path d="M42 54v11c0 4 12 4 12 0V54" fill="#bdcdc9"/><ellipse cx="48" cy="65" rx="6" ry="2" fill="#f7faf9"/><path d="M33 34h30M36 39h24" stroke="#b8cebe"/><path d="M41 30h14" stroke="#a6da15"/>`,
  'Motor':`<path d="M27 14c0-6 42-6 42 0v26c0 7-42 7-42 0z" fill="#dbe6e3"/><ellipse cx="48" cy="14" rx="21" ry="6" fill="#f7faf9"/><path d="M28 21c8 5 32 5 40 0M28 27c8 5 32 5 40 0" stroke="#768e8c"/><path d="M34 42h28l-4 8H38z" fill="#b4c7c2"/><path d="M43 50h10l4 17H39z" fill="#9fb4af"/><circle cx="48" cy="66" r="6" fill="#f7faf9"/><path d="M31 33c8 4 26 4 34 0" stroke="#a4d519"/>`,
  'Soportes':`<path d="M14 54h68l-3 10H17z" fill="#b9cac6"/><circle cx="23" cy="59" r="2.4" fill="#f8fbfa"/><circle cx="73" cy="59" r="2.4" fill="#f8fbfa"/><path d="M24 54l5-22c1-6 6-10 12-10h14c6 0 11 4 12 10l5 22" fill="#dbe6e3"/><path d="M34 53l3-17c1-4 3-6 7-6h8c4 0 6 2 7 6l3 17" fill="#4a6261"/><circle cx="48" cy="42" r="9" fill="#a9bbb7"/><circle cx="48" cy="42" r="4" fill="#f7faf9"/><path d="M41 22v-7h14v7" fill="#c4d4d0"/><path d="M43 18h10" stroke="#a5d918"/><path d="M31 52h34" stroke="#7e9691"/>`,
  'Termostatos':`<ellipse cx="48" cy="65" rx="28" ry="5" fill="#dce8e5" stroke="none"/><path d="M21 53v7c0 5 54 5 54 0v-7" fill="#b8c9c5"/><ellipse cx="48" cy="53" rx="27" ry="7" fill="#e9f0ed"/><ellipse cx="48" cy="53" rx="17" ry="4.5" fill="#9fb5af"/><path d="M37 49V31c0-4 22-4 22 0v18" fill="#d8e5e0"/><path d="M36 32c0 5 24 5 24 0M36 38c0 5 24 5 24 0M36 44c0 5 24 5 24 0" stroke="#0879d1" stroke-width="3"/><path d="M42 27V18h12v9" fill="#c0d0cb"/><path d="M45 18v-6h6v6" fill="#f8fbfa"/><path d="M42 27c3 2 9 2 12 0" stroke="#a3d71b"/><path d="M27 53h4M65 53h4" stroke="#7c948d"/>`,
  'Mangueras':`<path d="M27 17v16c0 11 5 16 16 16h12c9 0 14 4 14 13" stroke="#304c4e" stroke-width="20"/><path d="M27 17v16c0 11 5 16 16 16h12c9 0 14 4 14 13" stroke="#637d78" stroke-width="15"/><path d="M23 17v16c0 12 7 20 20 20h12" stroke="#a8bbb4" stroke-width="2"/><path d="M18 19h18M18 24h18M60 58h18M60 63h18" stroke="#dbe6e3" stroke-width="3"/><path d="M22 28h10M63 54h11" stroke="#b9eb31" stroke-width="2.5"/>`,
  'Kit de embrague':`<circle cx="40" cy="40" r="26" fill="#dce6e3"/><circle cx="40" cy="40" r="19" fill="#8da4a0"/><circle cx="40" cy="40" r="10" fill="#f4f8f6"/><circle cx="40" cy="40" r="4" fill="#a9c5bb"/><path d="M40 22v8M40 50v8M22 40h8M50 40h8M27 27l6 6M47 47l6 6M53 27l-6 6M33 47l-6 6" stroke="#405b59"/><circle cx="65" cy="47" r="15" fill="#b7c8c4"/><circle cx="65" cy="47" r="8" fill="#f8fbfa"/><circle cx="65" cy="47" r="3" fill="#c5fa20"/>`,
  'Pastillas de freno':`<path d="M15 31c5-10 21-14 35-12l5 8-4 23-34 5-5-7z" fill="#526a69"/><path d="M17 31c8-7 21-9 32-7l-3 20-29 5z" fill="#d9e4e0"/><path d="M19 32c6-5 17-7 27-5l-1 3c-10-1-18 1-26 6z" fill="#a4d618"/><path d="M47 43c5-9 20-13 32-10l4 7-4 19-30 4-5-6z" fill="#536c6a"/><path d="M49 43c7-6 18-8 28-6l-2 16-26 4z" fill="#d5e1dd"/><path d="M53 42c6-3 13-4 20-3" stroke="#97d214"/>`,
  'Bobinas':`<path d="M31 20h29l5 7v22l-5 5H31l-5-5V27z" fill="#435d5d"/><path d="M35 25h21v21H35z" fill="#718d88"/><path d="M39 28h13v13H39z" fill="#d6e4df"/><path d="M35 18v-7h20v7" fill="#536e6a"/><path d="M39 11V7h4v4M48 11V7h4v4" stroke="#6e8982"/><path d="M37 54v10h17V54" fill="#a7bcb5"/><path d="M41 64v7h9v-7" fill="#d5e2dd"/><path d="M29 31h-8v15h8M64 31h11v15H64" fill="#9eb6af"/><circle cx="24" cy="38" r="2" fill="#f8fbfa"/><circle cx="71" cy="38" r="2" fill="#f8fbfa"/><path d="M37 48h20" stroke="#a6d91b"/>`,
  'Bujes':`<ellipse cx="48" cy="65" rx="28" ry="5" fill="#dce8e5" stroke="none"/><path d="M25 24v27c0 8 46 8 46 0V24" fill="#728b87"/><ellipse cx="48" cy="24" rx="23" ry="10" fill="#c6d7d1"/><ellipse cx="48" cy="24" rx="14" ry="6" fill="#4c6663"/><ellipse cx="48" cy="24" rx="7" ry="3" fill="#f8fbfa"/><path d="M25 34c3 11 43 11 46 0M25 44c3 11 43 11 46 0" stroke="#9eb7af"/><path d="M31 29v18M65 29v18" stroke="#526f6a"/><path d="M37 17c6-2 16-2 22 0" stroke="#a7d61b"/>`,
  'Correas':`<ellipse cx="48" cy="66" rx="28" ry="4" fill="#dce8e5" stroke="none"/><g transform="rotate(-35 48 40)"><ellipse cx="48" cy="40" rx="30" ry="15" fill="none" stroke="#354e4c" stroke-width="13"/><ellipse cx="48" cy="40" rx="30" ry="15" fill="none" stroke="#718c85" stroke-width="7"/><ellipse cx="48" cy="40" rx="30" ry="15" fill="none" stroke="#334e4b" stroke-width="5" stroke-dasharray="1 3" stroke-linecap="butt"/><ellipse cx="48" cy="40" rx="25" ry="10" fill="none" stroke="#a5bcb3" stroke-width="1.5"/><path d="M35 25c7-3 15-3 22-2" stroke="#a7d719" stroke-width="2"/></g>`,
  'Electroventiladores':`<rect x="18" y="10" width="60" height="60" rx="7" fill="#dce7e3"/><circle cx="48" cy="40" r="26" fill="#b5c9c3"/><circle cx="48" cy="40" r="22" fill="#f8fbfa"/><g fill="#688783"><path d="M47 37c-3-4-4-13 0-17 4-4 9-2 10 1 1 4-3 11-7 16z"/><path d="M51 39c5-2 13-1 15 4 2 5-1 9-5 9-5 0-10-6-12-10z"/><path d="M48 44c0 5-4 13-9 13s-8-4-7-8c1-4 9-7 13-8z"/><path d="M44 40c-5 2-12 0-14-4-2-5 2-9 6-8 4 1 8 6 10 10z"/></g><circle cx="48" cy="40" r="6" fill="#a7d91d"/><circle cx="48" cy="40" r="2" fill="#f8fbfa"/><path d="M23 16h3M70 16h3M23 64h3M70 64h3" stroke="#738e87"/>`,
  'Retenes':`<circle cx="48" cy="40" r="28" fill="#536b69"/><circle cx="48" cy="40" r="22" fill="#a7b9b4"/><circle cx="48" cy="40" r="16" fill="#425a59"/><circle cx="48" cy="40" r="11" fill="#f8fbfa"/><path d="M29 28c3-5 8-8 14-9M64 54c-4 4-9 6-15 7" stroke="#b4c5bd"/><path d="M34 23c4-3 9-5 14-5" stroke="#a5d919"/>`
};
CATEGORY_ART['Tensores y correas']=`<ellipse cx="48" cy="67" rx="40" ry="4" fill="#dce8e5" stroke="none"/><g transform="translate(-12 1) scale(.78)"><g transform="rotate(-35 48 40)"><ellipse cx="48" cy="40" rx="30" ry="15" fill="none" stroke="#354e4c" stroke-width="13"/><ellipse cx="48" cy="40" rx="30" ry="15" fill="none" stroke="#718c85" stroke-width="7"/><ellipse cx="48" cy="40" rx="30" ry="15" fill="none" stroke="#334e4b" stroke-width="5" stroke-dasharray="1 3" stroke-linecap="butt"/><ellipse cx="48" cy="40" rx="25" ry="10" fill="none" stroke="#a5bcb3" stroke-width="1.5"/><path d="M35 25c7-3 15-3 22-2" stroke="#a7d719" stroke-width="2"/></g></g><path d="M54 54l5-20 11-7 11 6 4 16-9 8z" fill="#b9cac6"/><path d="M58 45l3-12 8-5" stroke="#7e9691"/><circle cx="70" cy="45" r="16" fill="#526b68"/><circle cx="70" cy="45" r="12" fill="#dce7e3"/><circle cx="70" cy="45" r="7" fill="#8fa8a1"/><circle cx="70" cy="45" r="3" fill="#f8fbfa"/><path d="M62 34c3-2 6-3 9-3" stroke="#a7d719"/><circle cx="58" cy="56" r="3" fill="#f8fbfa"/>`;
CATEGORY_ART['Correas']=CATEGORY_ART['Tensores y correas'];
CATEGORY_ART['Tensores, Poleas y Correas']=CATEGORY_ART['Tensores y correas'];
CATEGORY_ART['Soportes y bujes']=`<g transform="translate(-8 18) scale(.68)">${CATEGORY_ART['Soportes']}</g><g transform="translate(43 21) scale(.68)">${CATEGORY_ART['Bujes']}</g>`;
CATEGORY_ART['Bujías y cables de bujías']=`<ellipse cx="48" cy="68" rx="39" ry="4" fill="#dce8e5" stroke="none"/><g transform="translate(-4 6) scale(.74)">${CATEGORY_ART['Bujías']}</g><g transform="translate(5 0)"><path d="M62 53c13 2 21-4 21-14 0-9-6-15-15-15h-5" stroke="#304c4e" stroke-width="7"/><path d="M62 53c13 2 21-4 21-14 0-9-6-15-15-15h-5" stroke="#0879d1" stroke-width="3.5"/><path d="M58 17h8v15h-8z" fill="#526b68"/><path d="M60 14h4v4h-4z" fill="#c5d8d1"/><path d="M56 23h12M57 28h10" stroke="#9cb4ad"/><g transform="rotate(-35 58 54)"><path d="M53 46h10v15H53z" fill="#536d69"/><path d="M55 61h6v5h-6z" fill="#c5d7d0"/><path d="M54 50h8" stroke="#a7d719"/></g></g>`;
CATEGORY_ART['Cuerpos de aceleración']=`<ellipse cx="48" cy="69" rx="34" ry="4" fill="#dce8e5" stroke="none"/><path d="M17 24h43l8 7v29l-8 7H17l-7-7V31z" fill="#bdcfca"/><path d="M18 27h41l5 5v25l-5 6H18l-4-6V32z" fill="#e0eae6"/><circle cx="38" cy="45" r="18" fill="#78928d"/><circle cx="38" cy="45" r="13" fill="#f4f8f6"/><path d="M29 54l17-18c3 5 3 12-1 16-4 4-11 5-16 2z" fill="#b7c9c3"/><path d="M26 57l24-24" stroke="#435f5b" stroke-width="3"/><circle cx="38" cy="45" r="2" fill="#f8fbfa"/><path d="M65 32h12l6 5v16l-6 5H65z" fill="#536e69"/><path d="M75 36h9v17h-9z" fill="#8da8a0"/><path d="M78 39h6M78 43h6M78 47h6" stroke="#d8e7e0"/><path d="M20 28h7M49 28h7" stroke="#a6d91a"/><circle cx="19" cy="32" r="2" fill="#f8fbfa"/><circle cx="57" cy="58" r="2" fill="#f8fbfa"/>`;
CATEGORY_ART['Embrague']=CATEGORY_ART['Kit de embrague'];
CATEGORY_ART['Sistema de frenos']=CATEGORY_ART['Pastillas de freno'];
CATEGORY_ART['Empaques']=`<path d="M12 25l5-6h62l5 6v30l-5 6H17l-5-6z" fill="#b8cbc6"/><path d="M17 24h62v32H17z" fill="#e6efeb"/><g fill="#f8fbfa" stroke="#526f69" stroke-width="2"><circle cx="26" cy="40" r="7"/><circle cx="41" cy="40" r="7"/><circle cx="56" cy="40" r="7"/><circle cx="71" cy="40" r="7"/></g><g fill="#728b85" stroke="none"><circle cx="20" cy="27" r="2"/><circle cx="34" cy="27" r="2"/><circle cx="49" cy="27" r="2"/><circle cx="64" cy="27" r="2"/><circle cx="77" cy="27" r="2"/><circle cx="20" cy="53" r="2"/><circle cx="34" cy="53" r="2"/><circle cx="49" cy="53" r="2"/><circle cx="64" cy="53" r="2"/><circle cx="77" cy="53" r="2"/></g><path d="M21 22h28" stroke="#a6d91a" stroke-width="2"/>`;
CATEGORY_ART['Bombas']=`<ellipse cx="48" cy="67" rx="34" ry="4" fill="#dce8e5" stroke="none"/><path d="M24 30l-6-8 6-7 10 5c5-3 11-4 17-3l6-8 9 4v10c5 4 8 9 9 15l9 4-2 10-10 1c-3 6-8 10-14 12l-4 8-10-2-1-7c-7-1-13-5-17-11l-9-1-2-10 8-4z" fill="#c8d8d3"/><circle cx="49" cy="42" r="20" fill="#edf4f1"/><circle cx="49" cy="42" r="13" fill="#829d96"/><circle cx="49" cy="42" r="5" fill="#f8fbfa"/><path d="M49 29v7M36 42h7M49 48v7M55 42h7" stroke="#d6e5df"/><path d="M36 25c4-4 9-5 14-5" stroke="#a7d719"/><circle cx="24" cy="22" r="2" fill="#f8fbfa"/><circle cx="78" cy="47" r="2" fill="#f8fbfa"/>`;
CATEGORY_ART['Electroventiladores y Resistencias']=CATEGORY_ART['Electroventiladores'];
CATEGORY_ART['Amortiguadores y kits de reparación']=CATEGORY_ART['Amortiguadores'];
function renderCategories(){$('category-grid').replaceChildren();categories.forEach(c=>{let b=document.createElement('button');b.className='category';if(c.name==='Soportes y bujes')b.classList.add('category-soportes-bujes');let icon=document.createElement('span');icon.className='icon';icon.setAttribute('aria-hidden','true');let art=CATEGORY_ART[c.name];if(art){b.classList.add('has-illustration');icon.classList.add('category-illustration');art=art.replace(/<ellipse\b[^>]*fill="#dce8e5"[^>]*\/>/g,'');let shadow=c.name==='Soportes y bujes'?'<ellipse cx="24" cy="67" rx="21" ry="3.5"/><ellipse cx="76" cy="67" rx="17" ry="3.5"/>':'<ellipse cx="48" cy="73" rx="30" ry="4"/>';icon.innerHTML=`<svg viewBox="0 0 96 80" aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg"><g fill="#dce8e5" stroke="none">${shadow}</g><g fill="none" stroke="#304c4e" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">${art}</g></svg>`}else icon.textContent=categoryIcon(c.id);let bottom=document.createElement('span');bottom.className='cat-bottom';let name=document.createElement('strong');name.textContent=c.name;let arrow=document.createElement('span');arrow.className='arrow';arrow.textContent='↗';bottom.append(name,arrow);b.append(icon,bottom);b.onclick=()=>{resetVehicle();selectedCategory=c.id;$('query').value='';$('quick-query').value='';showCatalog()};$('category-grid').append(b)})}
const defaultQueryHint = $('query').placeholder;
const pumpExamples = 'Ej. bomba de agua, bomba de aceite, bomba de embrague, bomba hidráulica…';

function updateSearchHint() {
  const input = $('query');
  const help = $('query-help');
  const category = categories.find(c => c.id === selectedCategory);
  if (category?.name === 'Bombas') {
    const width = input.clientWidth;
    input.placeholder = width >= 630 ? pumpExamples : width >= 180 ? 'Ej. bomba de agua' : 'Ej. agua';
    help.textContent = width >= 630 ? 'Escribe el tipo de bomba o el vehículo que buscas.' : pumpExamples;
  } else {
    input.placeholder = defaultQueryHint;
    help.textContent = category
      ? 'Esta búsqueda muestra solo repuestos de la categoría ' + category.name + '. Escribe un repuesto o vehículo.'
      : 'Escribe el repuesto o el vehículo que buscas.';
  }
}
if ('ResizeObserver' in window) {
  new ResizeObserver(updateSearchHint).observe($('query'));
}
function vehicleLabel(v){return [v.make,v.model,v.year,v.version].filter(Boolean).join(' ')}function showCatalog(){$('catalog').hidden=false;$('catalog-heading').textContent=categories.find(c=>c.id===selectedCategory)?.name||($('query').value?'Resultados de búsqueda':'Repuestos para tu vehículo');$('vehicle-summary').textContent=selectedVehicle?'Vehículo seleccionado: '+vehicleLabel(selectedVehicle)+' · Confirma la compatibilidad con nuestro equipo.':'Explora los repuestos disponibles o selecciona tu vehículo arriba.';let category=categories.find(c=>c.id===selectedCategory);$('query-label').textContent=category?'Buscar en '+category.name:'Buscar en estos resultados';updateSearchHint();$('catalog').scrollIntoView({behavior:'smooth'});renderProducts()}
$('vehicle-form').onsubmit=e=>{e.preventDefault();let make=$('make').value,model=$('model').value;if(!make||!model){alert('Selecciona al menos marca y modelo para continuar.');return}selectedVehicle={make,model,year:$('year').value,version:$('version').value};selectedCategory='';$('query').value='';$('quick-query').value='';showCatalog()};$('quick-search-form').onsubmit=e=>{e.preventDefault();let value=$('quick-query').value.trim();if(!value){$('quick-query').focus();return}resetVehicle();selectedCategory='';$('query').value=value;showCatalog()};$('back').onclick=()=>{resetVehicle();$('catalog').hidden=true;$('categorias').scrollIntoView({behavior:'smooth'})};$('clear').onclick=()=>{$('query').value='';$('quick-query').value='';renderProducts();$('query').focus()};$('query').addEventListener('input',()=>{$('quick-query').value=$('query').value;deferResults()});
const SEARCH_ALIASES={kit:['kit','kits'],cable:['cable','cables','cabo','cabos'],amortiguador:['amortiguador','amortiguadores','amortecedor','amortecedores'],delantero:['delantero','delantera','delanteros','delanteras','dianteiro','dianteira','dianteiros','dianteiras'],trasero:['trasero','trasera','traseros','traseras','traseiro','traseira','traseiros','traseiras'],bujia:['bujia','bujias','vela','velas'],filtro:['filtro','filtros'],rodamiento:['rodamiento','rodamientos','rolamento','rolamentos'],resorte:['resorte','resortes','mola','molas']};const STOP_WORDS=new Set(['de','del','da','do','dos','das','para','por','el','la','las','los','y','e']);function canonical(word){for(const [key,forms] of Object.entries(SEARCH_ALIASES)){if(forms.some(f=>f===word||(word.length>=4&&f.startsWith(word))))return key}return word.length>4&&word.endsWith('s')?word.slice(0,-1):word}function searchTokens(value){return String(value||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().match(/[a-z0-9]+/g)?.filter(w=>!STOP_WORDS.has(w)).map(canonical)||[]}function distance(a,b){if(Math.abs(a.length-b.length)>2)return 99;let row=Array.from({length:b.length+1},(_,i)=>i);for(let i=1;i<=a.length;i++){let next=[i];for(let j=1;j<=b.length;j++)next[j]=Math.min(next[j-1]+1,row[j]+1,row[j-1]+(a[i-1]===b[j-1]?0:1));row=next}return row[b.length]}
function swappedLetters(a,b){
  if(a.length!==b.length||a.length<4)return false;
  let i=0;
  while(i<a.length&&a[i]===b[i])i++;
  return i+1<a.length&&a[i]===b[i+1]&&a[i+1]===b[i]&&a.slice(i+2)===b.slice(i+2);
}
function matchesWord(w,h){if(w===h)return true;if(/\d/.test(w)||/\d/.test(h))return false;if((w.length>=2&&h.startsWith(w))||swappedLetters(w,h))return true;let limit=w.length>=8?2:w.length>=5?1:0;return limit>0&&distance(w,h)<=limit}
function searchMatches(query,fields){const hay=searchTokens(fields);return searchTokens(query).every(w=>hay.some(h=>matchesWord(w,h)))}
// Agrupar nombres comerciales solo en la vitrina. Mantener los vínculos
// originales para filtrar por año, motorización y carrocería.
const GOL_FAMILY='Gol / Voyage / Country (Parati)', COUNTRY='Country / Parati', ALL_TRIMS='Todas las versiones';
const modelGroups=[
  {make:'Fiat',model:'Strada / RAM 700',names:['Strada','Strada/Ram700','RAM 700','Ram700']},
  {make:'Fiat',model:'Elba (Weekend)',names:['Elba','Elba Weekend']},
  {make:'Volkswagen',model:'SpaceCross / Suran Cross',names:['SpaceCross','Suran Cross']},
  {make:'Volkswagen',model:'SpaceFox / Suran',names:['SpaceFox','Suran']},
  {make:'Volkswagen',model:GOL_FAMILY,names:['Gol','Voyage','Gol Country','Parati','Gol / Voyage','Gol Country / Parati']}
];
const modelKey=value=>value.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]/g,'');
const groupIndex=new Map();
for(const group of modelGroups){
  for(const label of [...group.names,group.model])groupIndex.set(group.make+'|'+modelKey(label),group);
}
function modelGroup(make,model){return groupIndex.get(make+'|'+modelKey(model))}
function displayModel(v){return modelGroup(v.make,v.model)?.model||v.model}
function golBody(v){
  if(displayModel(v)!==GOL_FAMILY)return '';
  const key=modelKey(v.model);
  if(key.includes('country')||key==='parati')return COUNTRY;
  return key==='gol'?'Hatch':key==='voyage'?'Sedán':'';
}
function applicationModel(v){
  const body=golBody(v);
  if(body===COUNTRY)return 'Gol Country / Parati';
  return body?v.model:displayModel(v);
}
function bodyVersion(version,body){return body?version+' ('+body+')':version}
function vehicleVersions(rows,links){
  if(!rows.some(v=>golBody(v)===COUNTRY))return trimOptions(rows,links);
  const wagon=rows.filter(v=>golBody(v)===COUNTRY);
  const others=rows.filter(v=>golBody(v)!==COUNTRY);
  const versions=trimOptions(wagon,links,true);
  return unique([...trimOptions(others,links),...versions.map(v=>bodyVersion(v,COUNTRY))]);
}
function trimOptions(rows,links,wagon=false){
  // No quitar la única vía de acceso a un repuesto con versión genérica.
  const byId=new Map(rows.map(v=>[v.id,v])),byProduct=new Map();
  for(const link of links){
    const v=byId.get(link.vehicle_id);
    if(!v)continue;
    if(!byProduct.has(link.product_id))byProduct.set(link.product_id,[]);
    byProduct.get(link.product_id).push(v);
  }
  const names=new Set();
  for(const applications of byProduct.values()){
    for(const v of visibleApplications(applications))names.add(v.version);
  }
  if(wagon)return [...names];
  if(!rows.some(golBody))return unique([...names].filter(x=>x!==ALL_TRIMS));
  // Comparar por carrocería también los resultados de búsquedas abreviadas.
  const groups=new Map();
  for(const [id,applications] of byProduct){
    for(const v of applications){
      const name=standardVersion(v.version);
      for(const version of [name,...versionAbbreviations(name)]){
        if(!names.has(version))continue;
        if(!groups.has(version))groups.set(version,{Hatch:new Set(),'Sedán':new Set()});
        const body=golBody(v);
        for(const side of body?[body]:['Hatch','Sedán'])groups.get(version)[side].add(v.year+'|'+id);
      }
    }
  }
  const result=[],all=groups.get(ALL_TRIMS);
  for(const [version,pair] of groups){
    const h=pair.Hatch,s=pair['Sedán'];
    if((!all||all.Hatch.size===all['Sedán'].size&&[...all.Hatch].every(x=>all['Sedán'].has(x)))&&h.size===s.size&&[...h].every(x=>s.has(x))){
      if(version!==ALL_TRIMS)result.push(version);
    }else{
      for(const body of Object.keys(pair))if(pair[body].size)result.push(bodyVersion(version,body));
    }
  }
  return unique(result);
}
function fitsVehicle(v,chosen){
  if(v.make!==chosen.make||displayModel(v)!==chosen.model||(chosen.year&&String(v.year)!==String(chosen.year)))return false;
  if(!chosen.version)return true;
  const body=chosen.model===GOL_FAMILY&&chosen.version.match(/ \((Hatch|Sedán|Country \/ Parati)\)$/);
  if(!body&&golBody(v)===COUNTRY)return false;
  if(body&&body[1]!==golBody(v)&&!(body[1]!==COUNTRY&&modelKey(v.model)==='golvoyage'))return false;
  const version=body?chosen.version.slice(0,body.index):chosen.version;
  const name=standardVersion(v.version);
  return name===ALL_TRIMS||version===ALL_TRIMS||name===version||versionAbbreviations(name).includes(version);
}
// Solo se ocultan abreviaturas si el mismo repuesto tiene el detalle en ese año.
const detailedEngines=new Set([
  'Fiasa','Fire','Fire Evo','Fire MPI','Fire Flex MPI','Firefly','EtorQ',
  'K4M','K7M','SCe H4M','F4R','VHC','SPE','EconoFlex','EA111',
  'EA111 BAH / CFZA','EA111 CFZA','MI AT / EA111','CNBA','AP',
  'Zetec Rocam Flex','Zetec Rocam Gasolina'
]);
function versionAbbreviations(version){
  const [size,valves,...rest]=version.split(' ');
  if(!/^\d+\.\d+$/.test(size)||!/^\d+V$/i.test(valves))return [];
  const engine=rest.join(' '), base=size+' '+valves;
  const names=/\b(Turbo|Supercharger|MT|Attractive|Sedán|Classic)\b/i.test(engine)?[]:[size];
  // No confundir, por ejemplo, 1.0 12V y 1.0 12V Turbo, ni Fire y Fire Evo.
  if(detailedEngines.has(engine))names.push(base);
  if(/^(Fire Evo|Firefly|EtorQ)$/i.test(engine))names.push(size+' '+engine);
  if(engine==='Fire MPI')names.push(base+' Fire',base+' MPI');
  return names;
}
function standardVersion(name){
  return (name||ALL_TRIMS).trim().replace(/\s+/g,' ').replace(/\b(\d+)v\b/g,'$1V');
}
function visibleApplications(rows){
  const batches=new Map(),result=[];
  for(const row of rows){
    const model=applicationModel(row);
    const key=JSON.stringify([row.make,model,row.year]);
    if(!batches.has(key))batches.set(key,new Map());
    const version=standardVersion(row.version);
    batches.get(key).set(version,{...row,model,version});
  }
  for(const versions of batches.values()){
    const covered=new Set();
    for(const version of versions.keys()){
      for(const short of versionAbbreviations(version))covered.add(short);
    }
    for(const [name,v] of versions)if(!covered.has(name))result.push(v);
  }
  return result;
}
const fitOrder=new Intl.Collator('es',{numeric:true,sensitivity:'base'});
function sortedApplications(groups){
  // Mostrar la restricción junto al motor, con sus propios años, si también figura la versión base.
  const entries=[];
  for(const [key,years] of groups){
    const [model,version]=JSON.parse(key);
    const trim=version.match(/^(.*) (MT|Attractive)$/);
    const parent=trim&&groups.get(JSON.stringify([model,trim[1]]));
    if(parent&&years.every(year=>parent.includes(year)))continue;
    const notes=[];
    for(const label of ['MT','Attractive']){
      const subset=groups.get(JSON.stringify([model,version+' '+label]));
      if(subset&&subset.every(year=>years.includes(year))){
        notes.push(label+(years.every(year=>subset.includes(year))?'':' '+compactYears(subset)));
      }
    }
    entries.push({model,version,years,notes});
  }
  return entries.sort((a,b)=>fitOrder.compare(a.model,b.model)||fitOrder.compare(a.version,b.version));
}
function compatibilityGroups(rows){
  const groups=new Map(),bodies=new Map();
  function add(model,version,year){
    const key=JSON.stringify([model,version]);
    if(!groups.has(key))groups.set(key,[]);
    groups.get(key).push(year);
  }
  for(const v of visibleApplications(rows)){
    const body=golBody(v);
    if(!body||body===COUNTRY){add(v.model,v.version,v.year);continue}
    const key=JSON.stringify([v.version,v.year]);
    if(!bodies.has(key))bodies.set(key,new Set());
    bodies.get(key).add(body);
  }
  for(const [key,set] of bodies){
    const [version,year]=JSON.parse(key);
    add('Gol / Voyage',bodyVersion(version,set.size===1?[...set][0]:''),year);
  }
  return sortedApplications(groups);
}
// Separar los nombres de vehículos del texto comercial. Solo se buscan
// nombres conocidos del directorio, nunca se envía al filtro el texto escrito.
function vehicleWords(value){
  return value.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase()
    .replace(/\+/g,' plus ').match(/[a-z0-9]+/g)||[];
}
let indexedDirectory,vehicleIndex;
function vehicleVocabulary(){
  if(directory===indexedDirectory)return vehicleIndex;
  const makes=new Map(),models=new Map();
  function add(make,name,raw){
    const parts=vehicleWords(name);
    if(!parts.length)return;
    const key=make+'|'+parts.join(' ');
    if(!models.has(key))models.set(key,{make,parts,names:new Set(),label:name});
    for(const value of raw)models.get(key).names.add(value);
  }
  for(const [make,model] of directory){
    makes.set(make,vehicleWords(make));
    if(modelGroup(make,model))continue;
    add(make,model,[model]);
    if(model.includes('/'))for(const name of model.split('/'))add(make,name.trim(),[model]);
    if(model.includes('-'))add(make,model.replace(/-/g,''),[model]);
  }
  // El nombre corto incluye las variantes. El nombre completo conserva su alcance.
  for(const entry of models.values()){
    for(let i=0;i<entry.parts.length;i++)for(let j=i+1;j<=entry.parts.length;j++){
      if(j-i===entry.parts.length)continue;
      const parent=models.get(entry.make+'|'+entry.parts.slice(i,j).join(' '));
      if(parent)for(const name of entry.names)parent.names.add(name);
    }
  }
  add('Chevrolet','Aveo',['Aveo5']);
  add('Ford','Ka Más',['Ka+']);
  add('Ford','Ka Sedán',['Ka+']);
  add('Ford','KaPlus',['Ka+']);
  add('Fiat','V 700',['Fiorino/V700']);
  for(const g of modelGroups){
    const names=unique([...g.names,...directory.filter(([m,n])=>modelGroup(m,n)===g).map(r=>r[1])]);
    if(g.model===GOL_FAMILY){
      const country=names.filter(model=>golBody({make:g.make,model})===COUNTRY);
      for(const label of ['Parati','Gol Country','Country','Gol Country / Parati'])add(g.make,label,country);
      for(const [body,labels] of [['Hatch',['Gol Hatch','Gol Hatchback','GolHatch']],['Sedán',['Voyage','Gol Sedán','GolSedán']]]){
        for(const label of labels)add(g.make,label,names.filter(model=>golBody({make:g.make,model})===body));
      }
      for(const label of ['Gol','Gol / Voyage',GOL_FAMILY])add(g.make,label,names);
    }else{
      for(const label of [...g.names,g.model])add(g.make,label,names);
      if(g.model.startsWith('Space'))add(g.make,g.names[0].replace('Space','Space '),names);
      if(g.model.includes('Suran Cross'))add(g.make,'Surancross',names);
    }
  }
  const brands=[...makes].map(([make,parts])=>({make,parts}));
  brands.push({make:'Volkswagen',parts:['vw']},{make:'Chevrolet',parts:['chevy']});
  indexedDirectory=directory;
  return vehicleIndex={brands,models:[...models.values()]};
}
// No corregir palabras habituales de repuestos como si fueran modelos.
const partWords=new Set(['fij','punta','puntas','cubo','cubos','doble','marco','marcos','aro','con','sin','del','por','kit','gas','eje','par','dos','uno','una','mil','mas','aceite','aire','agua','fire','evo','filtro','bujia','motor','lado','cable','caja','bomba','polea','juego','resorte','sensor','tapa','goma','tubo','auto','freno']);
const partPrefixes=new Set([...partWords,...Object.values(SEARCH_ALIASES).flat(),
  'correa','combustible','empaque','pastilla','reten','manguera','terminal','embrague','bobina','rotula','soporte'
].map(w=>w.slice(0,3)));
function wordScore(a,b,short=false){
  if(a===b)return 0;
  if(/\d/.test(a+b))return Infinity;
  if(short&&a.length===2&&b.startsWith(a)&&!STOP_WORDS.has(a)&&!['en','no'].includes(a))return 1;
  if(a.length<3||b.length<3)return Infinity;
  if(b.startsWith(a))return 1;
  if(partWords.has(a)||STOP_WORDS.has(a))return Infinity;
  if((a.length<4||b.length<4)&&!short)return Infinity;
  if(swappedLetters(a,b))return 2;
  const d=distance(a,b);
  return d<=(b.length>=8?2:1)?d+1:Infinity;
}
// Reservar una posición distinta para cada palabra del modelo. No consumir
// el repuesto, el año ni el motor que el cliente escribió entre ellas.
function namePositions(words,parts,short){
  if(parts.length>words.length)return null;
  const used=new Set(),missing=[];
  for(const part of parts){
    const i=words.findIndex((word,j)=>word===part&&!used.has(j));
    if(i<0)missing.push(part);else used.add(i);
  }
  let cost=0;
  for(const part of missing){
    let index=-1,min=Infinity;
    for(let i=0;i<words.length;i++){
      if(used.has(i))continue;
      const score=wordScore(words[i],part,short);
      if(score<min){min=score;index=i}
    }
    if(index<0)return null;
    used.add(index);
    cost+=min;
  }
  return {positions:[...used].sort((a,b)=>a-b),cost};
}
function bestNames(words,entries,short=false){
  let best=Infinity,hits=[];
  for(const entry of entries){
    const parts=entry.parts;
    if(parts.length===1&&parts[0]==='y'&&words.length>1)continue;
    const match=namePositions(words,parts,short);
    if(!match)continue;
    const {positions,cost}=match;
    // Una variante con un error leve (Palio Wekend) prima sobre el modelo base.
    const score=cost>0&&parts.length>1&&cost<=2&&parts.some(w=>words.includes(w))?
      -parts.length+0.5:cost*20-parts.length;
    if(score<best){best=score;hits=[]}
    if(score===best)hits.push({...entry,positions,cost});
  }
  return hits;
}
function modelSearch(value){
  const {brands,models}=vehicleVocabulary();
  const words=vehicleWords(value.replace(/\bvolks\s+wagen\b/ig,'volkswagen'));
  if(!words.length)return null;
  const brand=bestNames(words,brands.filter(b=>b.parts[0]!=='chevy'||!words.includes('500')))[0];
  const rest=words.filter((_,i)=>!brand?.positions.includes(i));
  const candidates=brand?models.filter(x=>x.make===brand.make):models;
  let matches=bestNames(rest,candidates);
  if(!matches.length&&(brand||rest.length===1))matches=bestNames(rest,candidates,true);
  if(!matches.length)return null;
  const first=matches[0];
  if(!brand&&first.cost&&(rest[first.positions[0]].length<3||partPrefixes.has(rest[first.positions[0]])))return null;
  const byMake=new Map(),labels=new Set();
  for(const hit of matches){
    if(hit.positions.some((pos,i)=>pos!==first.positions[i]))continue;
    labels.add(hit.label);
    if(!byMake.has(hit.make))byMake.set(hit.make,new Set());
    for(const name of hit.names)byMake.get(hit.make).add(name);
  }
  const terms=searchTokens(rest.filter((_,i)=>!first.positions.includes(i)).join(' '));
  const motor=value.match(/\b(\d)[.,](\d)\b/);
  return {byMake,label:[...labels].join(' / '),terms,motor:motor?motor[1]+'.'+motor[2]:'',needsVersion:terms.some(w=>/\d/.test(w)||engineWords.has(w))};
}
const engineWords=new Set(['fire','evo','firefly','etorq','flex','turbo','diesel','gasolina','mpi','fiasa','ap','rocam','sigma','dragon','zetec','vht','ecotec','mi','sce','spe','sdi','tjet']);
function matchesPart(terms,base){
  if(!terms.length)return true;
  const clean=base.replace(/electroventiladores y resistencias/gi,'electroventiladores').replace(/\bsin (?:deflector ni |marco ni )?resistencia\b/gi,'');
  const hay=searchTokens(clean);
  return terms.every(w=>hay.some(h=>matchesWord(w,h)));
}
function matchesApplication(q,base,v,scope){
  if(!scope)return searchMatches(q,base+' '+[v.make,v.model,v.year,v.version].join(' '));
  if(!scope.byMake.get(v.make)?.has(v.model))return false;
  if(!scope.needsVersion)return matchesPart(scope.terms,base);
  const generic=!v.version||v.version===ALL_TRIMS;
  if(scope.motor&&!generic&&!v.version.replace(',','.').includes(scope.motor))return false;
  const vehicle=searchTokens([v.year,v.version].join(' '));
  const pending=[];
  for(const w of scope.terms){
    if(/^\d{4}$/.test(w)){if(String(v.year)!==w)return false;continue}
    if(vehicle.includes(w))continue;
    if(/^\d$|^\d+v$/.test(w)||engineWords.has(w)){if(!generic)return false;continue}
    pending.push(w);
  }
  return matchesPart(pending,base+' '+v.version);
}
// Para búsquedas sin motor ni año basta un ID por repuesto. Compartir la
// consulta entre sugerencias y resultados, también dentro de cada categoría.
async function modelMatches(scope,chosen){
  if(chosen){
    const data=await forModel(chosen.make,chosen.model);
    return p=>data.byProduct.get(p.id)?.some(v=>fitsVehicle(v,chosen)&&
      (!scope||matchesApplication('',baseText(p),v,scope)));
  }
  const tests=await Promise.all([...scope.byMake].map(async([make,names])=>{
    const list=encodeURIComponent('('+unique(names).map(n=>JSON.stringify(n)).join(',')+')');
    const brand=encodeURIComponent(make);
    if(scope.needsVersion){
      const data=await applications('make=eq.'+brand+'&model=in.'+list);
      return p=>{
        const base=baseText(p);
        return data.byProduct.get(p.id)?.some(v=>matchesApplication('',base,v,scope));
      };
    }
    const query='select=id,vehicles!inner(id)&vehicles.limit=1&vehicles.make=eq.'+brand+'&vehicles.model=in.'+list+'&order=id';
    const ids=await reuse('m:'+query,async()=>new Set((await getAll('products',query)).map(p=>p.id)));
    return p=>ids.has(p.id)&&(!scope.terms.length||matchesPart(scope.terms,baseText(p)));
  }));
  return p=>tests.some(test=>test(p));
}
// La categoría puede reunir varios repuestos. El título identifica cuál
// se ofrece. Conservar los relacionados después de los resultados directos.
const partTypes=['kit','cable','resistencia','soporte','portamacero','macero','rodamiento',
  'amortiguador','bujia','electroventilador','filtro','bomba','manguera','termostato',
  'resorte','rotula','sensor','bobina','buje','tensor','polea','correa','empaque','reten'];
const partDetails={
  filtro:['aceite','aire','cabina','combustible'],
  bomba:['agua','aceite','embrague','direccion','combustible'],
  kit:['amortiguador','embrague'],soporte:['amortiguador','motor'],
  rodamiento:['palier','amortiguador'],cable:['bujia']
};
function partIntent(terms){
  const has=word=>terms.some(t=>t.length>=3&&matchesWord(t,word));
  const type=partTypes.find(has);
  if(!type)return null;
  const detail=partDetails[type]?.find(has);
  return p=>{
    const title=searchTokens(p.name);
    const head=title[0]||'';
    const exact=head.startsWith(type)
      ||(title[1]===type&&['juego','par','conjunto'].includes(head))
      ||(type==='rodamiento'&&detail==='amortiguador'&&title.includes(type));
    return exact&&(!detail||title.includes(detail));
  };
}
function orderParts(items,terms){
  const direct=partIntent(terms);
  if(!direct)return {items,split:-1};
  const primary=[],related=[];
  for(const p of items)(direct(p)?primary:related).push(p);
  if(!related.length)return {items,split:-1};
  return {items:primary.concat(related),split:primary.length};
}
async function suggestionItems(value,withinCategory){
  let query=value.trim();if(query.length<2||!searchTokens(query).length)return [];
  let items=[],seen=new Set(),scope=modelSearch(query);
  const chosen=withinCategory&&selectedVehicle;
  const match=(scope||chosen)?await modelMatches(scope,chosen):null;
  function add(label,type,matchedAlias,product){let k=product?.id||label.toLocaleLowerCase('es');if(!seen.has(k)){seen.add(k);items.push({label,type,matchedAlias,product})}}
  const terms=scope?scope.terms:searchTokens(query);
  const direct=partIntent(terms);
  function addCategories(){
    if(!withinCategory&&!scope)for(const c of categories)if(searchMatches(query,c.name))add(c.name,'Categoría');
  }
  if(!direct)addCategories();
  for(let p of products){
    if(withinCategory&&selectedCategory&&!inCategory(p,selectedCategory))continue;
    if((match&&!match(p))||(direct&&!direct(p)))continue;
    if(scope){
      add(p.name,'Repuesto',scope.label,p);
      if(items.length>=6)break;
      continue;
    }
    let aliases=(p.search_aliases||'').split(/[,;\n]+/).map(x=>x.trim()).filter(Boolean);
    let matchingAlias=aliases.find(alias=>searchMatches(query,alias));
    if(searchMatches(query,p.name)||matchingAlias)add(p.name,'Repuesto',matchingAlias&&!searchMatches(query,p.name)?matchingAlias:'');
  }
  if(direct)addCategories();
  return items.slice(0,6)
}
function setupSearchSuggestions(id,withinCategory){
  let input=$(id),wrap=document.createElement('div'),list=document.createElement('div');wrap.className='search-suggest-wrap';list.className='search-suggest-list';list.hidden=true;list.setAttribute('role','listbox');list.id=id+'-suggestions';input.setAttribute('aria-autocomplete','list');input.setAttribute('aria-controls',list.id);input.setAttribute('aria-expanded','false');input.parentNode.insertBefore(wrap,input);wrap.append(input,list);
  let active=-1,paintSeq=0,suggestTimer;
  function hide(){clearTimeout(suggestTimer);paintSeq++;list.hidden=true;input.setAttribute('aria-expanded','false');active=-1}
  function choose(item){if(item.product){hide();if(!withinCategory)$('quick-search-form').requestSubmit();else renderProducts();openProduct(item.product);return}input.value=item.label;input.dispatchEvent(new Event('input',{bubbles:true}));hide();if(!withinCategory)$('quick-search-form').requestSubmit();else input.focus()}
  async function paint(){
    const seq=++paintSeq,value=input.value;
    list.replaceChildren();active=-1;list.hidden=true;
    const items=await suggestionItems(value,withinCategory).catch(()=>[]);
    if(seq!==paintSeq||value!==input.value)return;
    if(!items.length){hide();return}
    items.forEach(item=>{let button=document.createElement('button');button.type='button';button.className='search-suggestion';button.setAttribute('role','option');let label=document.createElement('span');label.textContent=item.label;let kind=document.createElement('small');kind.textContent=item.product?item.matchedAlias:item.matchedAlias?'También: '+item.matchedAlias:item.type;button.append(label,kind);button.addEventListener('pointerdown',e=>e.preventDefault());button.onclick=()=>choose(item);list.append(button)});
    list.hidden=false;input.setAttribute('aria-expanded','true')
  }
  input.addEventListener('input',()=>{hide();suggestTimer=setTimeout(paint,150)});
  input.addEventListener('focus',paint);
  input.addEventListener('keydown',e=>{let buttons=[...list.children];if(e.key==='Escape'){hide();return}if(list.hidden||!buttons.length)return;if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();active=(active+(e.key==='ArrowDown'?1:-1)+buttons.length)%buttons.length;buttons.forEach((b,i)=>b.setAttribute('aria-selected',String(i===active)));input.setAttribute('aria-activedescendant',buttons[active].id||(buttons[active].id=id+'-option-'+active))}else if(e.key==='Enter'&&active>=0){e.preventDefault();buttons[active].click()}});
  input.addEventListener('blur',()=>setTimeout(hide,150));
}
setupSearchSuggestions('quick-query',false);setupSearchSuggestions('query',true);
// Para texto, pedir solo IDs. Todos los términos pendientes deben coincidir
// en el mismo vehículo. Los demás pueden estar en la descripción del repuesto.
function fieldCondition(word){
  const parts=[];
  for(const [name,entries] of vocabulary){
    const values=entries.filter(([,tokens])=>tokens.some(h=>matchesWord(word,h))).map(([value])=>
      typeof value==='number'?String(value):'"'+value.replace(/["\\]/g,'\\$&')+'"');
    if(!values.length)continue;
    // Usar límites de palabra para distinguir 1.4, 14 y 14V. Solo tokens
    // alfanuméricos del vocabulario público, nunca expresiones del usuario.
    if(name==='version'&&values.length>6){
      const words=unique(entries.flatMap(([,tokens])=>tokens.filter(h=>matchesWord(word,h))));
      if(words.every(h=>/^[a-z0-9]+$/.test(h)&&h.length<=24&&
        entries.every(([value])=>!searchTokens(value).includes(h)||value.toLowerCase().split(/[^a-z0-9]+/).includes(h)))){
        parts.push(name+'.imatch."(^|[^a-z0-9])('+words.join('|')+')([^a-z0-9]|$)"');
        continue;
      }
    }
    parts.push(name+'.in.('+values.join(',')+')');
  }
  return parts.length?'or('+parts.join(',')+')':'';
}
function baseText(p){
  return [p.name,p.description,p.brand,p.search_aliases,categoryNames(p)].filter(Boolean).join(' ');
}
async function textResults(q,pool,seq){
  const terms=unique(searchTokens(q));
  const found=new Set(),groups=new Map();
  for(const p of pool){
    const tokens=searchTokens(baseText(p));
    const rest=terms.filter(w=>!tokens.some(h=>matchesWord(w,h)));
    if(!rest.length){found.add(p.id);continue}
    const key=rest.join(' ');
    if(!groups.has(key))groups.set(key,{rest,items:[]});
    groups.get(key).items.push(p);
  }
  if(!groups.size)return found;
  await directoryReady;
  if(seq!==renderRequest)return found;
  if(!vocabulary)throw Error('No se pudo actualizar el directorio');
  const conditions=new Map(terms.map(t=>[t,fieldCondition(t)]));
  const work=[],batches=[];
  let size=0;
  for(const {rest,items} of groups.values()){
    const filters=rest.map(w=>conditions.get(w));
    if(filters.some(x=>!x))continue;
    const filter=encodeURIComponent('('+filters.join(',')+')');
    if(filter.length>5000){
      for(let i=0;i<items.length;i+=50){
        const batch=items.slice(i,i+50);
        work.push(async()=>{
          const data=await applications('p.product_id=in.('+batch.map(p=>p.id).join(',')+')');
          for(const p of batch){
            const base=baseText(p);
            if(data.byProduct.get(p.id)?.some(v=>matchesApplication(q,base,v,null)))found.add(p.id);
          }
        });
      }
      continue;
    }
    if(!batches.length||size+filter.length>5200||batches[batches.length-1].length>=8){
      batches.push([]);size=0;
    }
    batches[batches.length-1].push({filter,items});
    size+=filter.length+100;
  }
  for(const batch of batches)work.push(async()=>{
    const names=batch.map((_,i)=>'v'+i);
    const select=names.map(n=>n+':vehicles(id)').join(',');
    const clauses=batch.map(({filter},i)=>names[i]+'.and='+filter+'&'+names[i]+'.limit=1');
    const any=names.map(n=>n+'.not.is.null').join(',');
    const query='select=id,'+select+'&'+clauses.join('&')+'&or=('+any+')&order=id';
    const hits=await reuse('t:'+query,()=>getAll('products',query));
    const index=new Map(hits.map(p=>[p.id,p]));
    batch.forEach(({items},i)=>{
      for(const p of items)if(index.get(p.id)?.[names[i]]?.length)found.add(p.id);
    });
  });
  async function worker(){
    while(work.length&&seq===renderRequest)await work.shift()();
  }
  await Promise.all([worker(),worker(),worker()]);
  return found;
}
async function searchResults(q,chosen,category,seq,scope=modelSearch(q)){
  const pool=category?products.filter(p=>inCategory(p,category)):products;
  if(!q&&!chosen)return pool;
  if(scope)return pool.filter(await modelMatches(scope,chosen));
  if(!chosen){
    const found=await textResults(q,pool,seq);
    return pool.filter(p=>found.has(p.id));
  }
  const data=await forModel(chosen.make,chosen.model);
  return pool.filter(p=>data.byProduct.get(p.id)?.some(v=>
    fitsVehicle(v,chosen)&&(!q||matchesApplication(q,baseText(p),v,null))));
}
let renderRequest=0, queryTimer;
function deferResults(){
  ++renderRequest;
  clearTimeout(queryTimer);
  queryTimer=setTimeout(renderProducts,180);
}
function retryLoad(el,fn){
  const button=node('button','','Reintentar');
  button.type='button';button.onclick=()=>fn();
  el.textContent='No se pudieron cargar las aplicaciones. ';
  el.append(button);
}
async function renderProducts(){
  clearTimeout(queryTimer);
  const seq=++renderRequest;
  if(!catalogReady){$('empty').hidden=true;pendingMessage($('result-count'));return}
  const q=$('query').value.trim();
  const chosen=selectedVehicle,category=selectedCategory;
  $('empty').hidden=true;
  $('result-count').textContent='Buscando repuestos…';
  $('product-grid').replaceChildren();
  let found,scope;
  try{
    scope=q?modelSearch(q):null;
    found=await searchResults(q,chosen,category,seq,scope);
  }
  catch(err){
    if(seq===renderRequest)retryLoad($('result-count'),()=>{
      if(!vocabulary)startDirectory();
      renderProducts();
    });
    return;
  }
  if(seq!==renderRequest)return;
  const ordered=orderParts(found,scope?.terms||searchTokens(q));
  const count=ordered.split<0?found.length:ordered.split;
  const related=found.length-count;
  $('result-count').textContent=count+' resultado'+(count===1?'':'s')+
    (related?' · '+related+' relacionado'+(related===1?'':'s'):'');
  $('empty').hidden=found.length>0;
  $('product-grid').replaceChildren();
  ordered.items.forEach((p,index)=>{
    if(index===ordered.split){
      const heading=node('h3','related-heading','Repuestos relacionados');
      heading.style.cssText='grid-column:1/-1;margin:12px 0 0;padding-top:14px;border-top:1px solid var(--line);font-size:16px';
      $('product-grid').append(heading);
    }
    let card=document.createElement('article');card.className='product';let art=document.createElement('div');art.className='product-art';let urls=[...new Set([p.image_url,...productImages.filter(i=>i.product_id===p.id).map(i=>i.image_url)].filter(Boolean))];let controls=null;if(urls.length){let img=document.createElement('img');img.loading='lazy';img.src=urls[0];img.alt=p.name;img.style.cssText='display:block;max-width:100%;max-height:100%;width:auto;height:auto;object-fit:contain';let imageButton=document.createElement('button');imageButton.type='button';imageButton.className='product-image-link';imageButton.setAttribute('aria-label','Ver detalles de '+p.name);imageButton.onclick=()=>openProduct(p);imageButton.append(img);art.append(imageButton);if(urls.length>1){let position=0;controls=document.createElement('div');controls.className='photo-nav';let prev=document.createElement('button'),next=document.createElement('button'),counter=document.createElement('span');prev.type='button';next.type='button';prev.textContent='‹';next.textContent='›';prev.setAttribute('aria-label','Foto anterior de '+p.name);next.setAttribute('aria-label','Foto siguiente de '+p.name);let update=()=>{img.src=urls[position];counter.textContent=(position+1)+' / '+urls.length};prev.onclick=()=>{position=(position+urls.length-1)%urls.length;update()};next.onclick=()=>{position=(position+1)%urls.length;update()};update();controls.append(prev,counter,next)}}else art.textContent=categoryIcon(p.category_id);let h=document.createElement('h3');h.style.marginTop='15px';let detailLink=document.createElement('button');detailLink.type='button';detailLink.className='product-detail-link';detailLink.textContent=p.name;detailLink.onclick=()=>openProduct(p);h.append(detailLink);let desc=document.createElement('p');desc.textContent=[p.brand,p.description].filter(Boolean).join(' · ');let btn=document.createElement('button');btn.className='add';btn.textContent='+ Agregar a la consulta';btn.onclick=()=>add(p);card.append(art);if(controls)card.append(controls);card.append(h,desc,btn);$('product-grid').append(card)})}
function save(){localStorage.setItem('tvd-catalog-cart',JSON.stringify(cart));renderCart()}function add(p){let item=cart.find(i=>i.id===p.id);if(item)item.qty++;else cart.push({id:p.id,qty:1});save();openCart()}
function renderCart(){if(!catalogReady){$('send').disabled=true;pendingMessage($('cart-items'));return}cart=cart.filter(i=>products.some(p=>p.id===i.id)&&i.qty>0);let count=cart.reduce((n,i)=>n+i.qty,0);$('cart-count').textContent=count;$('drawer-count').textContent=`(${count})`;$('send').disabled=!count;$('cart-items').replaceChildren();if(!count){$('cart-items').textContent='Aún no agregaste repuestos a tu consulta.';return}cart.forEach(i=>{let p=products.find(p=>p.id===i.id),row=document.createElement('div');row.className='cart-item';let info=document.createElement('div');info.className='cart-info';let title=document.createElement('strong');title.textContent=p.name;let detail=document.createElement('p');detail.textContent=[p.brand,p.description].filter(Boolean).join(' · ');let q=document.createElement('div');q.className='qty';let minus=document.createElement('button');minus.textContent='−';minus.setAttribute('aria-label','Disminuir cantidad');minus.onclick=()=>{i.qty--;save()};let n=document.createElement('span');n.textContent=i.qty;let plus=document.createElement('button');plus.textContent='+';plus.setAttribute('aria-label','Aumentar cantidad');plus.onclick=()=>{i.qty++;save()};q.append(minus,n,plus);info.append(title,detail,q);let remove=document.createElement('button');remove.className='remove';remove.textContent='Quitar';remove.onclick=()=>{cart=cart.filter(x=>x.id!==i.id);save()};row.append(info,remove);$('cart-items').append(row)})}
const cartReminder=document.createElement('section');cartReminder.className='cart-reminder';cartReminder.hidden=true;cartReminder.tabIndex=-1;cartReminder.setAttribute('aria-label','Información sobre mi consulta');let reminderText=document.createElement('div');reminderText.setAttribute('role','status');let reminderTitle=document.createElement('strong');reminderTitle.textContent='Tus repuestos siguen en Mi consulta';let reminderDescription=document.createElement('p');reminderDescription.textContent='Puedes agregar más repuestos y consultar tu lista cuando quieras.';reminderText.append(reminderTitle,reminderDescription);let reminderActions=document.createElement('div');reminderActions.className='cart-reminder-actions';let reminderView=document.createElement('button');reminderView.type='button';reminderView.className='cart-reminder-view';reminderView.textContent='Ver mi consulta';let reminderDismiss=document.createElement('button');reminderDismiss.type='button';reminderDismiss.className='cart-reminder-dismiss';reminderDismiss.textContent='Entendido';reminderActions.append(reminderView,reminderDismiss);cartReminder.append(reminderText,reminderActions);document.body.append(cartReminder);function openCart(){cartReminder.hidden=true;$('overlay').hidden=false;renderCart()}function closeCart(){$('overlay').hidden=true}reminderView.onclick=openCart;reminderDismiss.onclick=()=>{cartReminder.hidden=true};$('open-cart').onclick=openCart;$('close-cart').onclick=closeCart;$('continue').onclick=()=>{closeCart();if(cart.length){cartReminder.hidden=false;cartReminder.focus({preventScroll:true})}};$('overlay').onclick=e=>{if(e.target===$('overlay'))closeCart()};document.addEventListener('keydown',e=>{if(e.key==='Escape')closeCart()});$('send').onclick=async()=>{if(!cart.length)return;const selectedItems=cart.map(i=>({qty:i.qty,product:products.find(p=>p.id===i.id)})).filter(i=>i.product);if(!selectedItems.length)return;const chosen=selectedVehicle||null;const popup=window.open('about:blank','_blank');if(!popup){alert('Permite las ventanas emergentes para abrir WhatsApp.');return}popup.opener=null;$('send').disabled=true;try{const ids=selectedItems.map(i=>i.product.id);const codes=await get('product_codes','select=product_id,code&product_id=in.('+encodeURIComponent(ids.join(','))+')');const lines=selectedItems.map(i=>{let p=i.product,code=codes.find(c=>c.product_id===p.id)?.code;return [`• ${p.name}`,p.description?`  Descripción: ${p.description}`:'',p.brand?`  Marca: ${p.brand}`:'',code?`  Código: ${code}`:'',`  Cantidad: ${i.qty}`].filter(Boolean).join('\n')});const msg=['Hola, TVD REPUESTOS. Quisiera consultar por:',...lines,chosen?`Mi vehículo: ${vehicleLabel(chosen)}`:''].filter(Boolean).join('\n\n');popup.location.replace('https://wa.me/59178798194?text='+encodeURIComponent(msg))}catch(err){popup.close();alert('No pudimos preparar la consulta. Intenta de nuevo.')}finally{$('send').disabled=false}};
const detailSection=document.createElement('section');detailSection.className='product-detail wrap';detailSection.hidden=true;detailSection.setAttribute('aria-label','Detalles del repuesto');document.querySelector('main').after(detailSection);let previousScroll=0,activeProductId=null,catalogReady=false;function node(tag,cls,text){let e=document.createElement(tag);if(cls)e.className=cls;if(text!==undefined)e.textContent=text;return e}function compactYears(input){let years=[...new Set(input.map(Number).filter(Number.isInteger))].sort((a,b)=>a-b),out=[];for(let i=0;i<years.length;i++){let first=years[i],last=first;while(i+1<years.length&&years[i+1]===last+1)last=years[++i];out.push(first===last?String(first):first+'–'+last)}return out.join(', ')}function productUrl(id){let url=new URL('./',window.location.href);url.searchParams.set('repuesto',id);return url.toString()}function clearProductUrl(){let url=new URL(window.location.href);url.searchParams.delete('repuesto');history.replaceState(null,'',url)}function closeProductView(){activeProductId=null;detailSection.hidden=true;document.querySelector('main').hidden=false;document.querySelector('footer').hidden=false;window.scrollTo({top:previousScroll,behavior:'auto'})}function closeProduct(){if(history.state?.tvdProductEntry&&new URL(window.location.href).searchParams.has('repuesto')){history.back();return}clearProductUrl();closeProductView()}async function consultProduct(p,button){let popup=window.open('about:blank','_blank');if(!popup){alert('Permite las ventanas emergentes para abrir WhatsApp.');return}popup.opener=null;button.disabled=true;let code='';try{let codes=await Promise.race([get('product_codes','select=product_id,code&product_id=eq.'+encodeURIComponent(p.id)),new Promise(resolve=>setTimeout(()=>resolve([]),5000))]);code=codes?.find(item=>String(item.product_id)===String(p.id))?.code||''}catch{}let lines=['Hola, TVD REPUESTOS. Quisiera consultar por este repuesto:',p.name,p.description?'Descripción: '+p.description:'',p.brand?'Marca: '+p.brand:'',code?'Código: '+code:'',selectedVehicle?'Mi vehículo: '+vehicleLabel(selectedVehicle):'','Enlace: '+productUrl(p.id)].filter(Boolean);popup.location.replace('https://wa.me/59178798194?text='+encodeURIComponent(lines.join('\n')));button.disabled=false}async function loadProductApplications(id,applications){
  const status=node('p','detail-empty','Cargando vehículos…');
  status.setAttribute('role','status');
  applications.append(status);
  let related;
  try{related=await forProduct(id)}
  catch{
    retryLoad(status,()=>{status.remove();loadProductApplications(id,applications)});
    return;
  }
  if(activeProductId!==id||!applications.isConnected)return;
  status.remove();
  if(!related.length)applications.append(node('p','detail-empty','No hay aplicaciones registradas. Consúltanos por WhatsApp.'));else{let makes=unique(related.map(v=>v.make));for(let make of makes){let group=document.createElement('details');group.className='fit-group';let summary=document.createElement('summary');let brand=node('span','fit-make',make),hint=node('span','fit-toggle-label','Ver modelos y años'),icon=node('span','fit-toggle-icon','+');icon.setAttribute('aria-hidden','true');summary.append(brand,hint,icon);group.addEventListener('toggle',()=>{hint.textContent=group.open?'Ocultar modelos y años':'Ver modelos y años';icon.textContent=group.open?'−':'+'});group.append(summary);let entries=compatibilityGroups(related.filter(v=>v.make===make));for(const {model,version,years,notes} of entries){const extra=notes.length?' (incluye '+notes.join(', ')+')':'';group.append(node('p','fit-row',model+' · '+version+' · '+compactYears(years)+extra))}applications.append(group)}}
}
function openProduct(p,{updateUrl=true}={}){if(detailSection.hidden)previousScroll=window.scrollY;if(updateUrl)history.pushState({tvdProductEntry:true},'',productUrl(p.id));activeProductId=p.id;detailSection.replaceChildren();let back=node('button','detail-back',history.state?.tvdProductEntry?'← Volver a los resultados':'← Volver al catálogo');back.type='button';back.onclick=closeProduct;detailSection.append(back);let layout=node('div','detail-layout'),gallery=node('div','detail-gallery'),info=node('div','detail-info');let urls=[...new Set([p.image_url,...productImages.filter(i=>i.product_id===p.id).map(i=>i.image_url)].filter(Boolean))];if(urls.length){let position=0,openImage=node('button','detail-image');openImage.type='button';openImage.setAttribute('aria-label','Ampliar foto de '+p.name);let img=document.createElement('img');img.src=urls[0];img.alt=p.name;openImage.append(img);let lightbox=node('dialog','image-lightbox');let close=node('button','lightbox-close','Cerrar ×');close.type='button';close.onclick=()=>lightbox.close();let large=document.createElement('img');large.alt=p.name;lightbox.append(close,large);let counter=null,modalCounter=null;let update=()=>{img.src=urls[position];large.src=urls[position];if(counter)counter.textContent=(position+1)+' / '+urls.length;if(modalCounter)modalCounter.textContent=(position+1)+' / '+urls.length};let move=delta=>{position=(position+delta+urls.length)%urls.length;update()};openImage.onclick=()=>{update();lightbox.showModal()};lightbox.addEventListener('click',e=>{if(e.target===lightbox)lightbox.close()});gallery.append(openImage,node('p','detail-zoom-hint','Selecciona la foto para ampliarla.'),lightbox);if(urls.length>1){lightbox.classList.add('lightbox-multiple');let nav=node('div','photo-nav'),prev=node('button','','‹'),next=node('button','','›');counter=node('span');prev.type=next.type='button';prev.setAttribute('aria-label','Foto anterior');next.setAttribute('aria-label','Foto siguiente');prev.onclick=()=>move(-1);next.onclick=()=>move(1);nav.append(prev,counter,next);gallery.append(nav);let modalPrev=node('button','lightbox-prev','‹'),modalNext=node('button','lightbox-next','›');modalCounter=node('span','lightbox-counter');modalCounter.setAttribute('aria-live','polite');modalPrev.type=modalNext.type='button';modalPrev.setAttribute('aria-label','Foto anterior');modalNext.setAttribute('aria-label','Foto siguiente');modalPrev.onclick=()=>move(-1);modalNext.onclick=()=>move(1);lightbox.append(modalPrev,modalNext,modalCounter);lightbox.addEventListener('keydown',e=>{if(e.key==='ArrowLeft'){e.preventDefault();move(-1)}else if(e.key==='ArrowRight'){e.preventDefault();move(1)}})}update()}else gallery.append(node('div','detail-no-image','Imagen no disponible'));info.append(node('div','small-label','DETALLES DEL REPUESTO'),node('h1','detail-title',p.name));if(p.brand)info.append(node('p','detail-brand','Marca: '+p.brand));if(p.description){info.append(node('h2','','Descripción'),node('p','detail-description',p.description))}let addButton=node('button','detail-add','+ Agregar a mi consulta');addButton.type='button';addButton.onclick=()=>add(p);let whatsappButton=node('button','detail-whatsapp','Consultar por WhatsApp');whatsappButton.type='button';whatsappButton.onclick=()=>consultProduct(p,whatsappButton);info.append(addButton,whatsappButton,node('p','detail-note','La disponibilidad y compatibilidad se confirman con nuestro equipo.'));layout.append(gallery,info);detailSection.append(layout);let applications=node('div','detail-applications');applications.append(node('h2','','Vehículos compatibles'),node('p','','Selecciona una marca para ver sus modelos, años y versiones.'),node('p','fit-years-notice','Los años indicados pueden no incluir todos los años compatibles. Si no encuentras el año de tu vehículo, consúltanos por WhatsApp.'));loadProductApplications(p.id,applications);detailSection.append(applications);document.querySelector('main').hidden=true;document.querySelector('footer').hidden=true;detailSection.hidden=false;window.scrollTo({top:0,behavior:'auto'});back.focus({preventScroll:true})}document.querySelectorAll('header a[href^="#"]').forEach(link=>link.addEventListener('click',()=>{if(!detailSection.hidden){clearProductUrl();closeProductView()}}));function showUnavailableProduct(){activeProductId=null;previousScroll=0;detailSection.replaceChildren();let title=node('h1','detail-title','Repuesto no disponible'),description=node('p','detail-description','No encontramos este repuesto o ya no está disponible. Puedes volver al catálogo o consultarnos por WhatsApp.'),back=node('button','detail-back','Volver al catálogo');back.type='button';back.onclick=closeProduct;detailSection.append(back,title,description);document.querySelector('main').hidden=true;document.querySelector('footer').hidden=true;detailSection.hidden=false;window.scrollTo({top:0,behavior:'auto'});back.focus({preventScroll:true})}function syncProductRoute(){if(!catalogReady)return;let id=new URL(window.location.href).searchParams.get('repuesto');if(!id){if(!detailSection.hidden)closeProductView();return}let p=products.find(item=>String(item.id)===id);if(!p){showUnavailableProduct();return}if(detailSection.hidden||activeProductId!==p.id)openProduct(p,{updateUrl:false})}window.addEventListener('popstate',syncProductRoute);
function startDirectory(){
  directoryReady=refreshDirectory().catch(err=>{console.error(err)});
}
let loading=false,loadFailed=false,lastUpdate=0;
function pendingMessage(target){
  target.textContent=loadFailed?'No se pudo cargar el catálogo. ':'Cargando repuestos…';
  if(loadFailed){
    const retry=node('button','','Reintentar');
    retry.type='button';
    retry.onclick=()=>init();
    target.append(retry);
  }
}
async function init(){
  if(loading)return;
  loading=true;
  loadFailed=false;
  if(!catalogReady){
    pendingMessage($('category-grid'));
    if(!$('catalog').hidden)renderProducts();
    if(!$('overlay').hidden)renderCart();
    fillVersions();
  }
  try{
    if(catalogReady)requests.clear();
    startDirectory();
    const [cats,items,images,extras]=await Promise.all([
      getAll('categories','select=id,name&order=id'),
      getAll('products','select=id,name,description,brand,search_aliases,image_url,category_id&order=created_at.desc,id'),
      getAll('product_images','select=product_id,image_url,sort_order,created_at,id&order=product_id,sort_order,created_at,id'),
      getAll('product_extra_categories','select=product_id,category_id&order=product_id,category_id')
    ]);
    categories=cats;products=items;productImages=images;productCategoryLinks=extras;
    const firstLoad=!catalogReady;
    catalogReady=true;
    renderCategories();
    renderCart();
    if(!$('catalog').hidden)renderProducts();
    if(firstLoad||new URL(window.location.href).searchParams.has('repuesto'))syncProductRoute();
    lastUpdate=Date.now();
  }catch(err){
    if(!catalogReady){
      loadFailed=true;
      pendingMessage($('category-grid'));
      fillVersions(true);
      if(!$('catalog').hidden)renderProducts();
      if(!$('overlay').hidden)renderCart();
    }
    console.error(err);
  }finally{loading=false}
}
fillMakes();
init();
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&Date.now()-lastUpdate>60000)init()});
window.addEventListener('online',()=>{if(loadFailed)init();else if(!vocabulary)startDirectory()});

// Una tableta puede tener pantalla táctil y un ratón o trackpad conectado.
const waFloat = $('wa-float');
if (waFloat) {
  const clearHover = () => waFloat.classList.remove('wa-hover');
  waFloat.addEventListener('pointerenter', event => {
    waFloat.classList.toggle('wa-hover', event.pointerType === 'mouse' ||
      (event.pointerType === 'pen' && event.buttons === 0));
  });
  waFloat.addEventListener('pointerleave', clearHover);
  waFloat.addEventListener('pointercancel', clearHover);
  window.addEventListener('blur', clearHover);
}

// En la ficha, conservar el repuesto y su código en la consulta directa.
waFloat?.addEventListener('click', event => {
  if(detailSection.hidden) return;
  const contact = detailSection.querySelector('.detail-whatsapp');
  if(!contact) return;
  event.preventDefault();
  contact.click();
});
