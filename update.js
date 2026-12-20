let pddReg, pddApplying=false;
function pddStatus(t){document.getElementById('updateStatus').textContent=t}
function pddOffer(){if(pddReg?.waiting){document.getElementById('applyUpdate').hidden=false;pddStatus('Доступно обновление. Нажми «Обновить игру».');return true}return false}
function pddWatch(w){if(!w)return;w.addEventListener('statechange',()=>{if(w.state==='installed')pddOffer();if(w.state==='redundant')pddStatus('Не удалось загрузить обновление. Повтори проверку.')})}
if('serviceWorker' in navigator && location.protocol!=='file:'){
window.pddRegistration=navigator.serviceWorker.register('./sw.js',{updateViaCache:'none'}).then(r=>{pddReg=r;r.addEventListener('updatefound',()=>pddWatch(r.installing));pddWatch(r.installing);pddOffer();return r});window.pddRegistration.catch(()=>pddStatus('Офлайн-обновления недоступны.'));
navigator.serviceWorker.addEventListener('controllerchange',()=>{if(pddApplying)location.reload()});
}else pddStatus('Обновления доступны на HTTPS-сайте.');
async function checkPddUpdate(){try{if(!window.pddRegistration)throw Error('Нужен HTTPS-сайт');if(!navigator.onLine)throw Error('Нет интернета');let r=await window.pddRegistration;if(pddOffer())return;pddStatus('Проверяем обновления…');await r.update();if(pddOffer())return;if(r.installing){pddWatch(r.installing);pddStatus('Загружаем файлы…')}else pddStatus('Новых обновлений не найдено.')}catch(e){pddStatus('Проверка не выполнена: '+e.message)}}
async function applyPddUpdate(){try{if(!pddReg?.waiting)throw Error('Обновление пока не готово');let raw=localStorage.getItem('pdd-rpg-v1');if(raw){JSON.parse(raw);localStorage.setItem('pdd-rpg-before-update',raw);if(localStorage.getItem('pdd-rpg-before-update')!==raw)throw Error('Не удалось проверить резервную копию')}pddApplying=true;document.getElementById('applyUpdate').disabled=true;pddStatus('Обновляем игру…');pddReg.waiting.postMessage('SKIP_WAITING')}catch(e){pddApplying=false;pddStatus('Обновление отменено: '+e.message)}}
