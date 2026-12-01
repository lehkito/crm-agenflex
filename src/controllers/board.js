async function loadBoard(){
 const token=await accessToken();
 await Promise.all([loadCatalog(token),loadManagement(token)]);
 audit=profile?.role==='Gestor'?await fetchRows('crm_removals','*','requested_at.desc,id',token):[];
 clients=await fetchRows('crm_clients','*','cnpj',token);
 const rows=await fetchRows('crm_opportunities','id,record,revision,seller_id','id',token);
 baseline=new Map(rows.map(r=>[r.id,{revision:r.revision,json:JSON.stringify({...r.record,sellerId:r.seller_id})}]));
 data=rows.map(r=>({...r.record,sellerId:r.seller_id}));
 render();
}
async function save(){
 if(busy)return;
 busy=true;document.querySelector('main').inert=true;
 const changes=data.filter(o=>JSON.stringify(o)!==baseline.get(o.id)?.json).map(record=>({record,revision:baseline.get(record.id)?.revision||0}));
 try{
  if(changes.length)await request('/rest/v1/rpc/crm_save_changes',{changes},await accessToken());
  await loadBoard();
 }catch(error){
  alert('Verifique o quadro atualizado antes de tentar novamente. '+error.message);
  try{await loadBoard()}catch{location.reload()}
 }finally{busy=false;document.querySelector('main').inert=false}
}
