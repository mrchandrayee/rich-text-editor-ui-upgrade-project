const basic=document.querySelector("#basicEditor");
const premium=document.querySelector("#premiumEditor");
let lastEditor= premium;
function focusEditor(el){lastEditor=el;el.focus();}
function exec(command,value=null){
  focusEditor(lastEditor);
  document.execCommand(command,false,value);
  updateCounts();
}
document.querySelectorAll(".basic-toolbar [data-command]").forEach(btn=>{
  btn.addEventListener("mousedown",e=>e.preventDefault());
  btn.addEventListener("click",()=>{lastEditor=basic;exec(btn.dataset.command);});
});
document.querySelectorAll(".premium-toolbar [data-command]").forEach(btn=>{
  btn.addEventListener("mousedown",e=>e.preventDefault());
  btn.addEventListener("click",()=>{lastEditor=premium;exec(btn.dataset.command);});
});
document.querySelector("#formatBlock").addEventListener("change",e=>{
  lastEditor=premium;exec("formatBlock",e.target.value);
});
document.querySelector("#textColor").addEventListener("input",e=>{
  lastEditor=premium;exec("foreColor",e.target.value);
});
document.querySelector("#insertLink").addEventListener("click",()=>{
  lastEditor=premium;const url=prompt("Enter link URL");
  if(url)exec("createLink",url);
});
document.querySelector("#insertImage").addEventListener("click",()=>{
  lastEditor=premium;const url=prompt("Enter image URL");
  if(url)exec("insertImage",url);
});
document.querySelector("#moreTools").addEventListener("click",()=>{
  lastEditor=premium;const choice=prompt("More tools: code, quote, clear");
  if(choice==="quote")exec("formatBlock","BLOCKQUOTE");
  else if(choice==="code")exec("formatBlock","PRE");
  else if(choice==="clear")exec("removeFormat");
});
function countText(el){
  const text=el.innerText.trim();
  const words=text?text.split(/\s+/).length:0;
  return {words,chars:text.length};
}
function updateCounts(){
  const b=countText(basic),p=countText(premium);
  document.querySelector(".basic-count").textContent=`${b.words} words · ${b.chars} characters`;
  document.querySelector("#premiumCount").textContent=`Words ${p.words}  ·  Characters ${p.chars}`;
}
[basic,premium].forEach(el=>el.addEventListener("input",()=>{
  updateCounts();
  document.querySelector("#saveStatus").textContent="Unsaved changes";
  document.querySelector("#saveStatus").style.color="#d49b35";
}));
document.querySelector(".save-basic").addEventListener("click",()=>{
  localStorage.setItem("rich-editor-basic",basic.innerHTML);
  document.querySelector(".basic-count").textContent += " · Saved";
});
document.querySelector("#savePremium").addEventListener("click",()=>{
  localStorage.setItem("rich-editor-premium",premium.innerHTML);
  const status=document.querySelector("#saveStatus");
  status.innerHTML="<i></i> Draft Saved";status.style.color="#21ad83";
});
const savedBasic=localStorage.getItem("rich-editor-basic");
const savedPremium=localStorage.getItem("rich-editor-premium");
if(savedBasic)basic.innerHTML=savedBasic;
if(savedPremium)premium.innerHTML=savedPremium;
updateCounts();
