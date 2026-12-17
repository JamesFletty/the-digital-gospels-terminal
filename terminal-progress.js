/* One storage key across all chapters. Only final scenes record completion. */
function finishTerminalGospel(id) {
  if (id !== "g1" && id !== "g2") return;
  const key="dg-terminal-live-state-v1";
  try {
    const saved=JSON.parse(localStorage.getItem(key)||"null");
    const list=Array.isArray(saved?.readIds)?saved.readIds.filter(id=>typeof id==="string"):[];
    if (!list.includes(id)) list.push(id);
    localStorage.setItem(key,JSON.stringify({readIds:list,crashSeen:saved?.crashSeen===true}));
  } catch (_) { /* The site remains readable when browser storage is unavailable. */ }
}
