// Solo lectura. El mismo acceso público que usa el catálogo, sin credenciales administrativas.
const URL_BASE='https://bhsexrfugadibsyjexji.supabase.co',KEY='sb_publishable_4t2kTVWZi7x1xcWNQbVszA_WXBNFnB6';
async function page(offset){
  const query='select=make,model,year,version,p:product_vehicles!inner()&order=id&limit=1000&offset='+offset;
  const headers={apikey:KEY,Authorization:'Bearer '+KEY};
  if(!offset)headers.Prefer='count=exact';
  const response=await fetch(URL_BASE+'/rest/v1/vehicles?'+query,{headers,signal:AbortSignal.timeout(10000)});
  if(!response.ok)throw Error('Consulta de vehículos: '+response.status);
  const total=Number(response.headers.get('content-range')?.split('/')[1]);
  return {rows:await response.json(),total};
}
export async function GET(){
  try{
    const {rows,total}=await page(0);
    if(!Number.isInteger(total)||rows.length!==Math.min(total,1000))throw Error('Recuento incompleto');
    const models=new Map(),versions=new Set();
    function add(batch){
      for(const {make,model,year,version} of batch){
        if(version)versions.add(version);
        const name=make==='Volkswagen'&&(model==='Gol'||model==='Voyage')?'Gol / Voyage':model;
        const key=JSON.stringify([make,name]);
        if(!models.has(key))models.set(key,[make,name,new Set()]);
        models.get(key)[2].add(year);
      }
    }
    add(rows);
    for(let start=1000;start<total;start+=4000){
      const pages=[];
      for(let i=start;i<Math.min(total,start+4000);i+=1000)pages.push(page(i));
      for(const batch of await Promise.all(pages))add(batch.rows);
    }
    const result=Array.from(models.values(),([make,model,years])=>[make,model,[...years].sort((a,b)=>a-b)]);
    return Response.json({models:result,versions:[...versions]},{headers:{'Cache-Control':'public, max-age=15','Vercel-CDN-Cache-Control':'public, s-maxage=60, stale-while-revalidate=60'}});
  }catch(e){
    console.error('Directorio TVD',e.message);
    return Response.json({error:'Directorio no disponible'},{status:503,headers:{'Cache-Control':'no-store'}});
  }
}
