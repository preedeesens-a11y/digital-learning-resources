// Data Dashboard Starter - JavaScript ล้วน ไม่ใช้ไลบรารีภายนอก
const SAMPLE_DATA = [{"date":"2026-01-01","order_id":"ORD-2026-001","branch":"เมืองสระบุรี","product":"สมุดโน้ต","category":"เครื่องเขียน","quantity":1,"unit_price":35,"total":35},{"date":"2026-02-04","order_id":"ORD-2026-002","branch":"มวกเหล็ก","product":"สายชาร์จ USB-C","category":"อุปกรณ์ไอที","quantity":2,"unit_price":129,"total":258},{"date":"2026-03-07","order_id":"ORD-2026-003","branch":"แก่งคอย","product":"ปากกาลูกลื่น","category":"เครื่องเขียน","quantity":3,"unit_price":12,"total":36},{"date":"2026-04-10","order_id":"ORD-2026-004","branch":"เมืองสระบุรี","product":"กระเป๋าผ้า","category":"ของใช้ทั่วไป","quantity":4,"unit_price":99,"total":396},{"date":"2026-05-13","order_id":"ORD-2026-005","branch":"เมืองสระบุรี","product":"เมาส์ไร้สาย","category":"อุปกรณ์ไอที","quantity":1,"unit_price":259,"total":259},{"date":"2026-06-16","order_id":"ORD-2026-006","branch":"มวกเหล็ก","product":"แก้วเก็บความเย็น","category":"ของใช้ทั่วไป","quantity":2,"unit_price":189,"total":378},{"date":"2026-01-19","order_id":"ORD-2026-007","branch":"แก่งคอย","product":"สายชาร์จ USB-C","category":"อุปกรณ์ไอที","quantity":3,"unit_price":129,"total":387},{"date":"2026-02-22","order_id":"ORD-2026-008","branch":"เมืองสระบุรี","product":"ปากกาลูกลื่น","category":"เครื่องเขียน","quantity":4,"unit_price":12,"total":48},{"date":"2026-03-25","order_id":"ORD-2026-009","branch":"เมืองสระบุรี","product":"ขวดน้ำ","category":"ของใช้ทั่วไป","quantity":1,"unit_price":69,"total":69},{"date":"2026-04-02","order_id":"ORD-2026-010","branch":"มวกเหล็ก","product":"เมาส์ไร้สาย","category":"อุปกรณ์ไอที","quantity":2,"unit_price":259,"total":518},{"date":"2026-05-05","order_id":"ORD-2026-011","branch":"แก่งคอย","product":"แก้วเก็บความเย็น","category":"ของใช้ทั่วไป","quantity":3,"unit_price":189,"total":567},{"date":"2026-06-08","order_id":"ORD-2026-012","branch":"เมืองสระบุรี","product":"แฟลชไดรฟ์ 32GB","category":"อุปกรณ์ไอที","quantity":4,"unit_price":189,"total":756},{"date":"2026-01-11","order_id":"ORD-2026-013","branch":"เมืองสระบุรี","product":"ปากกาลูกลื่น","category":"เครื่องเขียน","quantity":1,"unit_price":12,"total":12},{"date":"2026-02-14","order_id":"ORD-2026-014","branch":"มวกเหล็ก","product":"ขวดน้ำ","category":"ของใช้ทั่วไป","quantity":2,"unit_price":69,"total":138},{"date":"2026-03-17","order_id":"ORD-2026-015","branch":"แก่งคอย","product":"แฟ้มเอกสาร","category":"เครื่องเขียน","quantity":3,"unit_price":28,"total":84},{"date":"2026-04-20","order_id":"ORD-2026-016","branch":"เมืองสระบุรี","product":"แก้วเก็บความเย็น","category":"ของใช้ทั่วไป","quantity":4,"unit_price":189,"total":756},{"date":"2026-05-23","order_id":"ORD-2026-017","branch":"เมืองสระบุรี","product":"แฟลชไดรฟ์ 32GB","category":"อุปกรณ์ไอที","quantity":1,"unit_price":189,"total":189},{"date":"2026-06-26","order_id":"ORD-2026-018","branch":"มวกเหล็ก","product":"สมุดโน้ต","category":"เครื่องเขียน","quantity":2,"unit_price":35,"total":70},{"date":"2026-01-03","order_id":"ORD-2026-019","branch":"แก่งคอย","product":"ขวดน้ำ","category":"ของใช้ทั่วไป","quantity":3,"unit_price":69,"total":207},{"date":"2026-02-06","order_id":"ORD-2026-020","branch":"เมืองสระบุรี","product":"แฟ้มเอกสาร","category":"เครื่องเขียน","quantity":4,"unit_price":28,"total":112},{"date":"2026-03-09","order_id":"ORD-2026-021","branch":"เมืองสระบุรี","product":"กระเป๋าผ้า","category":"ของใช้ทั่วไป","quantity":1,"unit_price":99,"total":99},{"date":"2026-04-12","order_id":"ORD-2026-022","branch":"มวกเหล็ก","product":"แฟลชไดรฟ์ 32GB","category":"อุปกรณ์ไอที","quantity":2,"unit_price":189,"total":378},{"date":"2026-05-15","order_id":"ORD-2026-023","branch":"แก่งคอย","product":"สมุดโน้ต","category":"เครื่องเขียน","quantity":3,"unit_price":35,"total":105},{"date":"2026-06-18","order_id":"ORD-2026-024","branch":"เมืองสระบุรี","product":"สายชาร์จ USB-C","category":"อุปกรณ์ไอที","quantity":4,"unit_price":129,"total":516},{"date":"2026-01-21","order_id":"ORD-2026-025","branch":"เมืองสระบุรี","product":"แฟ้มเอกสาร","category":"เครื่องเขียน","quantity":1,"unit_price":28,"total":28},{"date":"2026-02-24","order_id":"ORD-2026-026","branch":"มวกเหล็ก","product":"กระเป๋าผ้า","category":"ของใช้ทั่วไป","quantity":2,"unit_price":99,"total":198},{"date":"2026-03-01","order_id":"ORD-2026-027","branch":"แก่งคอย","product":"เมาส์ไร้สาย","category":"อุปกรณ์ไอที","quantity":3,"unit_price":259,"total":777},{"date":"2026-04-04","order_id":"ORD-2026-028","branch":"เมืองสระบุรี","product":"สมุดโน้ต","category":"เครื่องเขียน","quantity":4,"unit_price":35,"total":140},{"date":"2026-05-07","order_id":"ORD-2026-029","branch":"เมืองสระบุรี","product":"สายชาร์จ USB-C","category":"อุปกรณ์ไอที","quantity":1,"unit_price":129,"total":129},{"date":"2026-06-10","order_id":"ORD-2026-030","branch":"มวกเหล็ก","product":"ปากกาลูกลื่น","category":"เครื่องเขียน","quantity":2,"unit_price":12,"total":24},{"date":"2026-01-13","order_id":"ORD-2026-031","branch":"แก่งคอย","product":"กระเป๋าผ้า","category":"ของใช้ทั่วไป","quantity":3,"unit_price":99,"total":297},{"date":"2026-02-16","order_id":"ORD-2026-032","branch":"เมืองสระบุรี","product":"เมาส์ไร้สาย","category":"อุปกรณ์ไอที","quantity":4,"unit_price":259,"total":1036},{"date":"2026-03-19","order_id":"ORD-2026-033","branch":"เมืองสระบุรี","product":"แก้วเก็บความเย็น","category":"ของใช้ทั่วไป","quantity":1,"unit_price":189,"total":189},{"date":"2026-04-22","order_id":"ORD-2026-034","branch":"มวกเหล็ก","product":"สายชาร์จ USB-C","category":"อุปกรณ์ไอที","quantity":2,"unit_price":129,"total":258},{"date":"2026-05-25","order_id":"ORD-2026-035","branch":"แก่งคอย","product":"ปากกาลูกลื่น","category":"เครื่องเขียน","quantity":3,"unit_price":12,"total":36},{"date":"2026-06-02","order_id":"ORD-2026-036","branch":"เมืองสระบุรี","product":"ขวดน้ำ","category":"ของใช้ทั่วไป","quantity":4,"unit_price":69,"total":276}];
let allRecords = SAMPLE_DATA.map(r => ({...r}));
const $ = (id) => document.getElementById(id);
const money = value => new Intl.NumberFormat('th-TH',{style:'currency',currency:'THB',maximumFractionDigits:0}).format(value || 0);
const number = value => new Intl.NumberFormat('th-TH').format(value || 0);
const monthLabel = key => { const [y,m]=key.split('-'); return new Intl.DateTimeFormat('th-TH',{month:'short'}).format(new Date(Number(y),Number(m)-1,1)); };

function uniqueSorted(values){ return [...new Set(values)].sort((a,b)=>String(a).localeCompare(String(b),'th')); }
function populateSelect(selectId, values, defaultLabel){
  const select=$(selectId), previous=select.value;
  select.innerHTML='';
  const first=document.createElement('option'); first.value=''; first.textContent=defaultLabel; select.appendChild(first);
  uniqueSorted(values).forEach(value=>{const option=document.createElement('option');option.value=value;option.textContent=value;select.appendChild(option);});
  if([...select.options].some(o=>o.value===previous)) select.value=previous;
}
function refreshFilters(){
  populateSelect('monthFilter',allRecords.map(r=>r.date.slice(0,7)).filter(Boolean),'ทุกเดือน');
  populateSelect('branchFilter',allRecords.map(r=>r.branch),'ทุกสาขา');
  populateSelect('categoryFilter',allRecords.map(r=>r.category),'ทุกหมวดหมู่');
}
function getFiltered(){
  const month=$('monthFilter').value, branch=$('branchFilter').value, category=$('categoryFilter').value;
  return allRecords.filter(r=>(!month||r.date.startsWith(month))&&(!branch||r.branch===branch)&&(!category||r.category===category));
}
function render(){
  const data=getFiltered();
  const total=data.reduce((sum,r)=>sum+Number(r.total||0),0);
  const units=data.reduce((sum,r)=>sum+Number(r.quantity||0),0);
  $('totalSales').textContent=money(total); $('orderCount').textContent=number(data.length);
  $('averageOrder').textContent=money(data.length?total/data.length:0); $('unitsSold').textContent=number(units);
  $('dataMessage').textContent=`กำลังแสดง ${number(data.length)} จาก ${number(allRecords.length)} รายการ`;
  renderChart(data); renderTable(data); renderInsight(data);
}
function renderChart(data){
  const canvas=$('salesChart'), rect=canvas.getBoundingClientRect(), dpr=window.devicePixelRatio||1;
  const width=Math.max(320,rect.width), height=Math.max(220,rect.height);
  canvas.width=Math.round(width*dpr); canvas.height=Math.round(height*dpr);
  const ctx=canvas.getContext('2d'); ctx.scale(dpr,dpr); ctx.clearRect(0,0,width,height);
  const monthly={}; data.forEach(r=>{const key=r.date.slice(0,7); monthly[key]=(monthly[key]||0)+Number(r.total||0);});
  const keys=Object.keys(monthly).sort(); $('chartEmpty').hidden=keys.length>0;
  if(!keys.length){ctx.fillStyle='#8b9aa4';ctx.font='12px sans-serif';ctx.textAlign='center';ctx.fillText('ไม่มีข้อมูล',width/2,height/2);return;}
  const max=Math.max(...Object.values(monthly),1), left=52,right=15,top=18,bottom=37,plotW=width-left-right,plotH=height-top-bottom;
  ctx.strokeStyle='#e7eef2';ctx.lineWidth=1;ctx.font='10px sans-serif';ctx.fillStyle='#82939e';ctx.textAlign='right';
  for(let i=0;i<=4;i++){const y=top+plotH-(plotH*i/4);ctx.beginPath();ctx.moveTo(left,y);ctx.lineTo(width-right,y);ctx.stroke();ctx.fillText((max*i/4)>=1000?`${Math.round(max*i/4/1000)}k`:Math.round(max*i/4),left-8,y+3);}
  const slot=plotW/keys.length, barW=Math.min(44,slot*.58);
  keys.forEach((key,i)=>{const val=monthly[key],h=val/max*plotH,x=left+i*slot+(slot-barW)/2,y=top+plotH-h;
    const gradient=ctx.createLinearGradient(0,y,0,top+plotH);gradient.addColorStop(0,'#18a6a0');gradient.addColorStop(1,'#176a78');
    ctx.fillStyle=gradient;roundRect(ctx,x,y,barW,h,6);ctx.fill();ctx.fillStyle='#617985';ctx.textAlign='center';ctx.fillText(monthLabel(key),x+barW/2,height-13);
  });
}
function roundRect(ctx,x,y,w,h,r){const rr=Math.min(r,w/2,h/2);ctx.beginPath();ctx.moveTo(x+rr,y);ctx.arcTo(x+w,y,x+w,y+h,rr);ctx.arcTo(x+w,y+h,x,y+h,rr);ctx.arcTo(x,y+h,x,y,rr);ctx.arcTo(x,y,x+w,y,rr);ctx.closePath();}
function renderTable(data){
  const tbody=$('salesTable');tbody.innerHTML='';$('tableEmpty').hidden=data.length>0;
  data.slice(0,100).forEach(r=>{const tr=document.createElement('tr');
    [r.date,r.order_id,r.branch,r.product,r.category,number(r.quantity),money(r.unit_price),money(r.total)].forEach((value,i)=>{const td=document.createElement('td');td.textContent=value;if(i>=5)td.className='numeric';tr.appendChild(td);});tbody.appendChild(tr);
  });
}
function renderInsight(data){
  if(!data.length){$('insightText').textContent='ยังไม่มีข้อมูลให้วิเคราะห์ ลองเปลี่ยนตัวกรองหรือคืนค่าข้อมูลตัวอย่าง';return;}
  const byCategory={};data.forEach(r=>byCategory[r.category]=(byCategory[r.category]||0)+Number(r.total||0));
  const top=Object.entries(byCategory).sort((a,b)=>b[1]-a[1])[0];
  const total=data.reduce((s,r)=>s+Number(r.total||0),0);
  const byMonth={};data.forEach(r=>{const m=r.date.slice(0,7);byMonth[m]=(byMonth[m]||0)+Number(r.total||0);});
  const best=Object.entries(byMonth).sort((a,b)=>b[1]-a[1])[0];
  $('insightText').textContent=`จากข้อมูล ${number(data.length)} รายการ หมวดหมู่ที่มียอดขายรวมสูงสุดคือ “${top[0]}” (${money(top[1])}) ส่วนเดือนที่มียอดขายสูงสุดคือ ${monthLabel(best[0])} (${money(best[1])}) ยอดขายรวมทั้งหมด ${money(total)} ข้อมูลนี้เป็นข้อสังเกตเบื้องต้น ควรตรวจสอบปัจจัยอื่นก่อนตัดสินใจทางธุรกิจ`;
}
function parseCSV(text){
  const lines=text.replace(/^\uFEFF/,'').trim().split(/\r?\n/);if(lines.length<2)throw new Error('ไฟล์ CSV ต้องมีหัวตารางและข้อมูลอย่างน้อย 1 แถว');
  const parseLine=line=>{const out=[];let cur='',quoted=false;for(let i=0;i<line.length;i++){const c=line[i];if(c==='"'&&line[i+1]==='"'&&quoted){cur+='"';i++;}else if(c==='"'){quoted=!quoted;}else if(c===','&&!quoted){out.push(cur.trim());cur='';}else cur+=c;}out.push(cur.trim());return out;};
  const headers=parseLine(lines[0]).map(h=>h.toLowerCase());
  const required=['date','order_id','branch','product','category','quantity','unit_price','total'];
  const missing=required.filter(h=>!headers.includes(h));if(missing.length)throw new Error(`ไม่พบคอลัมน์: ${missing.join(', ')}`);
  return lines.slice(1).filter(line=>line.trim()).map(line=>{const cells=parseLine(line),o={};headers.forEach((h,i)=>o[h]=cells[i]??'');return {date:o.date,order_id:o.order_id,branch:o.branch,product:o.product,category:o.category,quantity:Number(o.quantity),unit_price:Number(o.unit_price),total:Number(o.total)};})
    .filter(r=>r.date&&r.order_id&&Number.isFinite(r.total)&&Number.isFinite(r.quantity));
}
function exportCSV(){
  const data=getFiltered(),headers=['date','order_id','branch','product','category','quantity','unit_price','total'];
  const csv=[headers.join(','),...data.map(r=>headers.map(h=>`"${String(r[h]??'').replace(/"/g,'""')}"`).join(','))].join('\r\n');
  const blob=new Blob(['\ufeff'+csv],{type:'text/csv;charset=utf-8;'}),url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download='sales_filtered.csv';a.click();URL.revokeObjectURL(url);
}
['monthFilter','branchFilter','categoryFilter'].forEach(id=>$(id).addEventListener('change',render));
$('clearFilters').addEventListener('click',()=>{['monthFilter','branchFilter','categoryFilter'].forEach(id=>$(id).value='');render();});
$('resetBtn').addEventListener('click',()=>{allRecords=SAMPLE_DATA.map(r=>({...r}));refreshFilters();render();$('csvFile').value='';});
$('exportBtn').addEventListener('click',exportCSV);
$('csvFile').addEventListener('change',async e=>{const file=e.target.files[0];if(!file)return;try{const text=await file.text(),parsed=parseCSV(text);if(!parsed.length)throw new Error('ไม่พบข้อมูลที่อ่านได้');allRecords=parsed;refreshFilters();render();$('dataMessage').textContent=`นำเข้า ${number(parsed.length)} รายการจากไฟล์ ${file.name} สำเร็จ`;}catch(err){alert(`นำเข้าไฟล์ไม่สำเร็จ: ${err.message}`);e.target.value='';}});
window.addEventListener('resize',()=>renderChart(getFiltered()));
refreshFilters();render();
