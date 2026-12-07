import './styles/hero-model.css';
export function initOfficeExplorer() {
  const dialog=document.getElementById('office-explorer');
  const open=document.querySelector('[data-open-office]');
  if (!dialog || !open) return;
  const host=dialog.querySelector('[data-office-model]');
  let initialized=false, previousOverflow='';
  open.addEventListener('click',async()=>{
    previousOverflow=document.body.style.overflow;
    dialog.showModal();document.body.style.overflow='hidden';
    if(initialized)return;
    initialized=true;
    try { const {initHeroModel}=await import('./hero-model.js');initHeroModel(host); }
    catch(error){ console.warn('Office explorer could not start:',error);host.dataset.modelState='fallback';host.dataset.modelReady='false';host.querySelector('.model-fallback').hidden=false;host.querySelector('canvas')?.remove(); }
  });
  dialog.querySelector('[data-close-office]').addEventListener('click',()=>dialog.close());
  dialog.addEventListener('close',()=>{document.body.style.overflow=previousOverflow;host.dispatchEvent(new Event('model-pause'));open.focus();});
}
