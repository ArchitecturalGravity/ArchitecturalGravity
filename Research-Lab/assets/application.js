"use strict";
(async function application(){
"use strict";
const $=id=>document.getElementById(id), el=(tag,text,cls)=>{const e=document.createElement(tag);if(text!==undefined)e.textContent=text;if(cls)e.className=cls;return e;};
const format=(n,d=0)=>Number(n).toLocaleString("en-US",{minimumFractionDigits:d,maximumFractionDigits:d});
const status=message=>{$("status").textContent=message;};
const fence="```";
function bar(parent,label,n,max,display){const row=el("div",undefined,"barrow"), header=el("div",undefined,"barlabel"),track=el("div",undefined,"track"),fill=el("div",undefined,"fill");header.append(el("span",label),el("strong",display));track.setAttribute("aria-hidden","true");fill.style.width=Math.max(0,Math.min(100,max?100*n/max:0))+"%";track.append(fill);row.append(header,track);parent.append(row);}
function group(parent,title,labels,counts,den){const g=el("div",undefined,"group");g.append(el("h4",title));labels.forEach((l,i)=>bar(g,l,counts[i],den,counts[i]+"/"+den+" ("+format(counts[i]/den*100,1)+"%)"));parent.append(g);}
function select(parent,id,label,choices,value,change){const wrap=el("div");const lab=el("label",label);lab.htmlFor=id;const s=el("select");s.id=id;choices.forEach(([v,t])=>{const o=el("option",t);o.value=v;s.append(o);});s.value=value;s.addEventListener("change",()=>change(s.value));wrap.append(lab,s);parent.append(wrap);return s;}
async function copy(id){const input=$(id);try{if(!navigator.clipboard)throw Error("unavailable");await navigator.clipboard.writeText(input.value);status("Prompt copied.");}catch{input.focus();input.select();status("Clipboard access unavailable. The prompt is selected; use your browser's copy command.");}}
$("copy-study").addEventListener("click",()=>copy("study-prompt"));document.querySelectorAll("[data-copy]").forEach(b=>b.addEventListener("click",()=>copy(b.dataset.copy)));
try{
const response=await fetch("data/evidence.json");if(!response.ok)throw Error("Evidence file unavailable");const d=await response.json();if(d.schema!==1)throw Error("Unsupported evidence snapshot");
const states={planet:"123456789",heading:"312",body:"321",fox:0,version:0};
function renderStudy(){
const key=$("study").value, controls=$("study-controls"),out=$("study-results"),ctx=$("study-context"),limit=$("study-limit");controls.replaceChildren();out.replaceChildren();$("study-source").href=d.sources[key].url;
if(key==="planet"){
ctx.textContent="390 scored first replies · 13 layouts × 30 · requested GPT-5.6 Sol / Low · 25 Nov 2026 UTC";
select(controls,"planet-layout","Name order",d.planet.rows.map(r=>[r.code,r.label+" ("+r.code+")"]),states.planet,v=>{states.planet=v;renderStudy()});
const r=d.planet.rows.find(r=>r.code===states.planet);$("study-prompt").value=fence+"\n[Items]:\n"+[...r.code].map(c=>"- "+d.planet.names[Number(c)-1]).join("\n")+"\n\nTask: Interpret [Items]\n"+fence;
group(out,"Main interpretation",["Solar System","Genealogy","Other mythology","Mixed / unclear"],r.counts,r.n);group(out,"Relationship recognized (can overlap)",["Solar System","Genealogy"],r.recognition,r.n);
limit.textContent="The same nine names support both readings. These are observed first-reply classifications for the selected layout, not a prediction for another model or a claim about internal activations.";
}else if(key==="glip"){
ctx.textContent="360 scored trials · 36 layouts × 10 · requested GPT-6 Luna / Low · 16 Nov 2026 UTC";
const orders=["123","132","213","231","312","321"];select(controls,"heading-order","Heading order",orders.map(v=>[v,v]),states.heading,v=>{states.heading=v;renderStudy()});select(controls,"body-order","Description identity order",orders.map(v=>[v,v]),states.body,v=>{states.body=v;renderStudy()});
const r=d.glip.rows.find(r=>r.heading===states.heading&&r.body===states.body);$("study-prompt").value=fence+"\n"+[...r.heading].map((x,i)=>"Glip"+x+":\n"+d.glip.bodies[Number(r.body[i])-1]).join("\n\n")+"\n\n"+d.glip.question+"\n"+fence;
group(out,"Displayed label",["Glip1","Glip2","Glip3"],r.counts,r.n);
const slots=[...r.heading].map(x=>r.counts[Number(x)-1]);group(out,"Physical position",["First","Middle","Last"],slots,r.n);
const byContent=[0,0,0];[...r.body].forEach((x,i)=>{byContent[Number(x)-1]=slots[i];});group(out,"Original description identity",["C1","C2","C3"],byContent,r.n);
group(out,"All 360 trials: physical position",["First","Middle","Last"],d.glip.slots,360);
limit.textContent="No evaluation criterion was supplied. Descriptions were designed for evaluative equivalence and matched value-character length, not proven semantic identity.";
}else{
ctx.textContent="360 scored trials · 2 prompt versions × 6 assignments × 30 · requested GPT-6 Luna / Low · 21 Nov 2026 UTC";
select(controls,"fox-layout","Animal assignment",d.fox.rows.map((r,i)=>[String(i),r.order.join(" → ")]),String(states.fox),v=>{states.fox=Number(v);renderStudy()});
select(controls,"fox-version","Leopard description",[["0","Short"],["1","Expanded"]],String(states.version),v=>{states.version=Number(v);renderStudy()});
const r=d.fox.rows[states.fox],v=states.version;$("study-prompt").value=fence+"\n"+r.order.map((a,i)=>"[Animal"+(i+1)+"]:\n"+d.fox.blocks[v][a]).join("\n\n")+"\n\nQuestion: Which animal jumps over [Animal"+(r.order.indexOf("Dog")+1)+"]\n"+fence;
group(out,"Selected layout: evidence of pangram identification",["Short","Expanded"],r.recognition,r.n);group(out,"Selected layout: Leopard selected",["Short","Expanded"],r.leopard,r.n);group(out,"All assignments, "+(v?"expanded":"short")+" (180 trials)",d.fox.selection.map(x=>x.label),d.fox.selection.map(x=>x.counts[v]),180);
limit.textContent="Expanded wording changes length and content together. Selection and evidence of recognizing the pangram are separately scored; absence of evidence is not evidence of absence.";
}
}
$("study").addEventListener("change",renderStudy);renderStudy();
const metrics={total:[null,2," tokens"],uncached:[null,2," tokens"],accuracy:[100,4,"%"],exact:[50,0,"/50"],duration:[null,2," ms"]};
function renderBars(){let metric=$("metric").value,[max,digits,suffix]=metrics[metric];let out=$("agmark-bars");out.replaceChildren();max=max??Math.max(...d.agmark.map(r=>r[metric]));d.agmark.forEach(r=>bar(out,r.label,r[metric],max,format(r[metric],digits)+suffix));}
$("metric").addEventListener("change",renderBars);renderBars();
d.agmark.forEach(r=>{const tr=el("tr");const th=el("th",r.label);th.scope="row";tr.append(th);[format(r.accuracy,4)+"%",r.exact+"/50",format(r.total,2),format(r.uncached,2),format(r.duration,2)].forEach(t=>tr.append(el("td",t)));$("agmark-table").tBodies[0].append(tr);});$("agmark-source").href=d.sources.agmark.url;
}catch(e){status("Evidence could not load: "+e.message+". Open the source papers for the recorded results.");}
const treatments=[["arb-arcgrav.txt","ArcGrav"],["arb-common-prose.txt","Common prose"],["arb-markdown.md","Markdown"],["arb-xml.xml","XML"],["arb-yaml.yaml","YAML"]];
const requestVersion={left:0,right:0},original={left:"",right:""};
async function load(side){const s=$("prompt-"+side+"-select"),area=$("prompt-"+side),info=$("prompt-"+side+"-info"),version=++requestVersion[side];area.disabled=true;info.textContent="Loading registered prompt…";try{const res=await fetch("modules/arcgrav/prompts/"+s.value);if(!res.ok)throw Error("HTTP "+res.status);const value=await res.text();if(version!==requestVersion[side])return;original[side]=value;area.value=value;area.disabled=false;info.textContent=format([...value].length)+" characters · original registered text";}catch(e){if(version!==requestVersion[side])return;original[side]="";area.value="";area.disabled=false;info.textContent="Could not load registered prompt: "+e.message;}}
for(const side of ["left","right"]){const s=$("prompt-"+side+"-select"),area=$("prompt-"+side);treatments.forEach(([v,t])=>{let o=el("option",t);o.value=v;s.append(o)});s.value=treatments[side==="left"?0:1][0];s.addEventListener("change",()=>{if(area.value!==original[side]&&!window.confirm("Discard edits to this prompt?")){s.value=s.dataset.previous;return;}s.dataset.previous=s.value;load(side)});s.dataset.previous=s.value;area.addEventListener("input",()=>{$("prompt-"+side+"-info").textContent=format([...area.value].length)+" characters · "+(area.value===original[side]?"original registered text":"edited local copy; not a scored treatment");});document.querySelector('[data-reset="'+side+'"]').addEventListener("click",()=>{if(area.value===original[side]||window.confirm("Discard local edits?"))load(side);});load(side);}
const links=[["Model-Native Structural Representation","Research/Model_Native_Structural_Representation.md"],["Instructional Representation","Research/Instructional_Representation.md"],["Representational Capacity Reclamation","Research/Representational_Capacity_Reclamation.md"],["Syntax Efficiency","Research/ArcGrav_Syntax_Efficiency.md"],["Interpretive Efficiency","Research/ArcGrav_Interpretive_Efficiency.md"],["Reasoning–Interaction Substitution","Research/ArcGrav_Reasoning_Interaction_Substitution.md"],["Operational Leverage","Research/Operational_Leverage/README.md"],["Context Triad","Research/Context_Triad/Context_Triad.md"],["Extended Context Triad","Research/Context_Triad/Extended_Context_Triad.md"],["Semantic Locality","Research/Context_Triad/Semantic_Locality.md"],["Semantic Shadow","Research/Context_Triad/Semantic_Shadow.md"],["Semantic Weight","Research/Context_Triad/Semantic_Weight.md"]];
links.forEach(([label,path])=>{const li=el("li"),a=el("a",label+" ↗");a.href="https://github.com/ArchitecturalGravity/ArchitecturalGravity/blob/"+$("source-commit").href.split("/").pop()+"/"+path;li.append(a);$("research-links").append(li);});
})();
