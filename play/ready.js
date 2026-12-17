const allowed=new Set(["https://screw.games","https://digoutthevillage.xyz","https://everylastgraingame.online"]);
function reply(e){if(e.source!==parent||!allowed.has(e.origin)||e.data!=='check-game')return;
if(document.querySelector('.bayMain button'))parent.postMessage('game-ready',e.origin)}
addEventListener('message',reply)