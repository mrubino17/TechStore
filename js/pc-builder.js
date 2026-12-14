(() => {
  const products = window.TECHSTORE_PRODUCTS || [];
  const byId = id => products.find(product => product.id === id);
  const money = new Intl.NumberFormat("es-AR",{style:"currency",currency:"ARS",maximumFractionDigits:0});
  const { escapeHtml: esc } = window.TechStoreSafe;

  // Builder-only sample metadata. These values are illustrative, not manufacturer specifications.
  const slots = [
    {key:"cpu",label:"Procesador",hint:"El punto de partida de tu plataforma",options:[2,5],watts:{2:120,5:90}},
    {key:"motherboard",label:"Motherboard",hint:"Socket, memoria y formato deben coincidir",options:[
      {id:"b650",name:"MSI B650 Gaming Plus WiFi",spec:"AM5 · DDR5 · ATX",socket:"AM5",memory:"DDR5",formFactor:"ATX",price:249999},
      {id:"a620",name:"Gigabyte A620M S2H",spec:"AM5 · DDR5 · Micro-ATX",socket:"AM5",memory:"DDR5",formFactor:"mATX",price:159999}
    ]},
    {key:"ram",label:"Memoria RAM",hint:"Elegí el tipo admitido por tu placa",options:[3,7]},
    {key:"gpu",label:"Placa de video",hint:"Revisá largo, consumo y conectores",options:[1,4],watts:{1:250,4:115},length:{1:300,4:250},connectors:{1:2,4:1}},
    {key:"storage",label:"Almacenamiento",hint:"Unidad SSD para sistema y juegos",options:[
      {id:"nvme1",name:"SSD NVMe 1 TB",spec:"M.2 · PCIe 4.0",price:99999},
      {id:"nvme2",name:"SSD NVMe 2 TB",spec:"M.2 · PCIe 4.0",price:169999}
    ]},
    {key:"psu",label:"Fuente",hint:"Potencia y conectores disponibles",options:[
      {id:"psu650",name:"Fuente 650 W 80+ Bronze",spec:"650 W · 2 conectores PCIe",watts:650,connectors:2,price:119999},
      {id:"psu750",name:"Fuente 750 W 80+ Gold",spec:"750 W · 3 conectores PCIe",watts:750,connectors:3,price:179999},
      {id:"psu850",name:"Fuente 850 W 80+ Gold",spec:"850 W · 4 conectores PCIe",watts:850,connectors:4,price:229999}
    ]},
    {key:"case",label:"Gabinete",hint:"Formato de motherboard y espacio para GPU",options:[
      {id:"caseair",name:"Mid Tower Airflow",spec:"ATX / mATX · GPU hasta 360 mm",maxGpuLength:360,formFactors:["ATX","mATX"],price:129999},
      {id:"casemini",name:"Compact Tower",spec:"mATX · GPU hasta 280 mm",maxGpuLength:280,formFactors:["mATX"],price:89999}
    ]}
  ];

  const state = {};
  const fields = document.querySelector("#builder-fields");
  const getItem = (slot,value) => slot.options.map(option => typeof option === "number" ? byId(option) : option).find(item => item && String(item.id) === String(value));
  const priceOf = item => Number(item?.price || 0);

  function renderFields() {
    fields.innerHTML = slots.map(slot => {
      const options = slot.options.map(option => typeof option === "number" ? byId(option) : option).filter(Boolean);
      return `<label class="builder-field"><span class="builder-field-top"><strong>${esc(slot.label)}</strong><small>${esc(slot.hint)}</small></span><select data-slot="${esc(slot.key)}"><option value="">Seleccionar ${esc(slot.label.toLowerCase())}</option>${options.map(item=>`<option value="${esc(item.id)}" ${String(state[slot.key]||"")===String(item.id)?"selected":""}>${esc(item.name)} — ${money.format(priceOf(item))}</option>`).join("")}</select><span class="builder-field-spec">${state[slot.key] ? esc(getItem(slot,state[slot.key])?.spec || getItem(slot,state[slot.key])?.socket || "") : "Sin componente seleccionado"}</span></label>`;
    }).join("");
    fields.querySelectorAll("select").forEach(select=>select.addEventListener("change",()=>{state[select.dataset.slot]=select.value;renderFields();renderSummary();}));
  }

  function compatibility() {
    const issues=[];
    const cpu=getItem(slots[0],state.cpu),board=getItem(slots[1],state.motherboard),ram=getItem(slots[2],state.ram);
    const gpu=getItem(slots[3],state.gpu),psu=getItem(slots[5],state.psu),pcCase=getItem(slots[6],state.case);
    if(cpu&&board&&cpu.socket!==board.socket)issues.push("El socket del procesador no coincide con la motherboard.");
    if(ram&&board&&ram.socket!==board.memory)issues.push("El tipo de memoria RAM no coincide con la motherboard.");
    if(board&&pcCase&&!pcCase.formFactors.includes(board.formFactor))issues.push("El gabinete no declara soporte para el formato de esta motherboard.");
    if(gpu&&pcCase&&slots[3].length[state.gpu]>pcCase.maxGpuLength)issues.push(`La GPU seleccionada mide ${slots[3].length[state.gpu]} mm y supera el espacio orientativo del gabinete (${pcCase.maxGpuLength} mm).`);
    if(gpu&&psu&&psu.connectors<slots[3].connectors[state.gpu])issues.push("La cantidad orientativa de conectores PCIe de la fuente es insuficiente para esta GPU.");
    const estimated=100+(slots[0].watts[state.cpu]||0)+(slots[3].watts[state.gpu]||0);
    if(psu&&psu.watts<estimated*1.25)issues.push(`La fuente podría quedar justa: consumo estimado ${estimated} W, antes del margen recomendado.`);
    return {issues,estimated};
  }

  function renderSummary() {
    const selected=slots.map(slot=>({slot,item:getItem(slot,state[slot.key])})).filter(entry=>entry.item);
    const total=selected.reduce((sum,entry)=>sum+priceOf(entry.item),0);
    const pct=Math.round(selected.length/slots.length*100);
    document.querySelector("#selected-count").textContent=`${selected.length} / ${slots.length} componentes`;
    document.querySelector("#progress-value").textContent=pct+"%";
    document.querySelector("#progress-bar").style.width=pct+"%";
    document.querySelector("#build-total").textContent=money.format(total);
    document.querySelector("#build-list").innerHTML=selected.length?selected.map(({slot,item})=>`<div class="build-list-row"><span>${esc(slot.label)}<strong>${esc(item.name)}</strong></span><b>${money.format(priceOf(item))}</b></div>`).join(""):'<p class="build-empty">Todavía no seleccionaste componentes.</p>';
    const result=compatibility(),status=document.querySelector("#compatibility-status");
    status.className="compatibility-status "+(result.issues.length?"has-issues":selected.length===slots.length?"is-ready":"is-neutral");
    status.innerHTML=result.issues.length?`<span class="status-dot"></span><div><strong>${esc(result.issues.length)} observación(es)</strong><ul>${result.issues.map(issue=>`<li>${esc(issue)}</li>`).join("")}</ul></div>`:selected.length===slots.length?`<span class="status-dot"></span><span>Sin conflictos detectados en las comprobaciones básicas.</span>`:`<span class="status-dot"></span><span>Consumo estimado del sistema: ${esc(result.estimated)} W. Completá la selección para revisar.</span>`;
  }

  function reset(){Object.keys(state).forEach(key=>delete state[key]);renderFields();renderSummary();}
  document.querySelector("#reset-build").addEventListener("click",reset);
  document.querySelector("#reset-build-bottom").addEventListener("click",reset);
  const menuButton=document.querySelector(".menu-toggle"),nav=document.querySelector(".main-nav");
  menuButton.addEventListener("click",()=>{const open=nav.classList.toggle("open");menuButton.setAttribute("aria-expanded",String(open));});
  renderFields();
  renderSummary();
})();