/* patch.js – nạp SAU script chính trong index.html. Không sửa code gốc của bạn. */
(function(){
const nw=s=>String(s||'').toLowerCase().replace(/[^\p{L}\p{N}\s]/gu,' ').split(/\s+/).filter(Boolean);
const subKey=s=>/toán/i.test(s)?'toan':/sinh/i.test(s)?'sinh':/sử/i.test(s)?'su':/địa/i.test(s)?'dia':/anh/i.test(s)?'anh':/công nghệ/i.test(s)?'cn':/kinh tế|pháp/i.test(s)?'ktpl':/văn/i.test(s)?'van':'';

/* 1. Đề mẫu chỉ để học cách ra đề, KHÔNG chép nội dung */
const REFRULE=`QUY ĐỊNH VỀ ĐỀ MẪU (bắt buộc): đề mẫu CHỈ để học bố cục, số lượng câu mỗi phần, dạng câu hỏi, cách đặt yêu cầu ("nêu", "giải thích", "so sánh"...), độ dài lời dẫn, mức độ khó và cách phân bố điểm. TUYỆT ĐỐI KHÔNG chép lại nội dung, ngữ liệu, số liệu, tên riêng, sự kiện, đáp án hay câu hỏi trong đề mẫu. Nội dung kiến thức của đề mới phải lấy từ MA TRẬN. Trước khi ra đề, hãy tự phân tích đề mẫu thuộc kiểu hỏi nào rồi ra câu MỚI cùng kiểu, khác nội dung.`;
const GEN=`QUY TẮC CHUNG: phần tự luận hạn chế tối đa dạng "chứng minh"; ưu tiên nêu, trình bày, giải thích, phân tích, so sánh, đánh giá, liên hệ, tính toán theo từng bước. Nội dung phải nằm trong phạm vi ma trận, đúng SGK mới.`;
const NOTE={toan:'Môn Toán: đúng/sai và trả lời ngắn nên đặt trong bối cảnh thực tế (mô hình hoá); tự luận là tính/tìm/giải theo bước.',anh:'Môn Tiếng Anh: toàn bộ đề viết bằng tiếng Anh, bám đúng dạng đề thi (ngữ âm, từ vựng, ngữ pháp, giao tiếp, điền từ, sắp xếp, đọc hiểu).',sinh:'Môn Sinh học: ưu tiên thí nghiệm, số liệu, tình huống; câu tính toán ra số rõ ràng.',su:'Môn Lịch sử: ưu tiên tư liệu ngắn có nguồn, niên biểu, nhận định cần đánh giá.',dia:'Môn Địa lí: dùng bảng số liệu mô tả bằng chữ/số (không cần hình), câu tính toán tỉ lệ, tốc độ tăng trưởng.',cn:'Môn Công nghệ nông nghiệp: ưu tiên tình huống sản xuất thực tế, quy trình kĩ thuật.',ktpl:'Môn Kinh tế và Pháp luật: ưu tiên tình huống pháp lí có nhân vật A, B, C và tình huống kinh tế.'};
const _gem=gem;
gem=function(p){const sub=(S.cfg&&S.cfg.sub)||'';
 if(/Mã ngẫu nhiên/.test(p)){p+='\n'+GEN+(NOTE[subKey(sub)]?'\n'+NOTE[subKey(sub)]:'');if(/ĐỀ MẪU/.test(p))p+='\n'+REFRULE}
 return _gem(p)};
SPEC.essay=SPEC.essay.replace('(nêu/trình bày/phân tích/chứng minh/liên hệ...)','(nêu/trình bày/giải thích/phân tích/so sánh/liên hệ..., hạn chế "chứng minh")');

/* 2. Mỗi môn một kiểu hỏi */
const ANGB={};['mcq','tf','short','essay'].forEach(t=>ANGB[t]=ANG[t].filter(x=>!/chứng minh/i.test(x)));
const A={
toan:{mcq:['đọc đồ thị/bảng biến thiên mô tả bằng chữ','đạo hàm – nguyên hàm – tích phân','phương trình/bất phương trình mũ, logarit','toạ độ vectơ, mặt phẳng, đường thẳng trong Oxyz','xác suất có điều kiện','số đặc trưng của mẫu số liệu ghép nhóm','thể tích, góc, khoảng cách'],tf:['mô hình hoá thực tế bằng hàm số','chuyển động: vận tốc – quãng đường','xác suất trong tình huống','hàm số có tham số','Oxyz trong tình huống thực tế'],short:['giá trị lớn nhất/nhỏ nhất trong thực tế','diện tích/thể tích bằng tích phân','đếm số cách, tính xác suất','tìm tham số m','khoảng cách/góc làm tròn'],essay:['giải bài toán thực tế theo các bước','tìm và tính theo từng bước','khảo sát rồi nhận xét']},
sinh:{mcq:['khái niệm/cơ chế di truyền','so sánh hai quá trình','tìm phát biểu sai','vai trò của một thành phần','ứng dụng công nghệ gen, sinh thái','quy luật di truyền trong tình huống'],tf:['thí nghiệm + 4 kết luận','bảng số liệu quần thể/di truyền','phả hệ mô tả bằng chữ','chuỗi thức ăn trong tình huống'],short:['tỉ lệ kiểu gen/kiểu hình','số nucleotide, số lượng','tần số alen','số loại giao tử/kiểu gen','hiệu suất sinh thái'],essay:['giải thích cơ chế','nêu vai trò/ý nghĩa','phân tích nguyên nhân – hậu quả','nêu biện pháp','so sánh hai đối tượng']},
su:{mcq:['sự kiện/mốc/nhân vật','nguyên nhân hoặc ý nghĩa sự kiện','so sánh hai giai đoạn','nhận định đúng/sai','tư liệu ngắn xác định sự kiện'],tf:['đoạn tư liệu + 4 nhận định','niên biểu sự kiện','nhận định của nhà sử học'],short:['khoảng cách năm','đếm số sự kiện/hiệp định','xác định năm','số liệu lịch sử'],essay:['nêu nguyên nhân – diễn biến – kết quả','nêu ý nghĩa, tác động','so sánh hai sự kiện/giai đoạn','đánh giá một nhận định','liên hệ bài học hôm nay']},
dia:{mcq:['bảng số liệu mô tả bằng chữ','đặc điểm tự nhiên','phân bố dân cư – kinh tế','nhận xét số liệu','giải thích hiện tượng'],tf:['bảng số liệu + 4 nhận xét','thông tin vùng kinh tế','số liệu biểu đồ mô tả bằng số'],short:['tính cơ cấu %','mật độ dân số','tốc độ tăng trưởng','cán cân xuất nhập khẩu','giá trị bình quân'],essay:['nhận xét bảng số liệu','giải thích nguyên nhân','phân tích thế mạnh – hạn chế vùng','đề xuất giải pháp','so sánh hai vùng']},
anh:{mcq:['ngữ âm/trọng âm','từ vựng, kết hợp từ','ngữ pháp','giao tiếp theo tình huống','tìm lỗi sai','điền từ vào đoạn văn','sắp xếp câu thành đoạn','đọc hiểu đoạn'],tf:['đoạn đọc + 4 nhận định True/False'],short:['điền một từ','chia dạng đúng của từ'],essay:['viết lại câu','viết đoạn văn ngắn','viết thư/email ngắn']},
cn:{mcq:['quy trình kĩ thuật trồng trọt','chăn nuôi, thức ăn','lâm nghiệp, thuỷ sản','tình huống sản xuất','vai trò công nghệ cao','bảo vệ môi trường nông nghiệp'],tf:['tình huống nông hộ + 4 nhận định','mô tả quy trình + 4 nhận định'],short:['lượng giống/phân bón','mật độ trồng','hiệu quả kinh tế','đếm số bước/biện pháp'],essay:['nêu quy trình, các bước','nêu vai trò, ưu điểm','đề xuất biện pháp cho tình huống','so sánh hai phương pháp']},
ktpl:{mcq:['khái niệm kinh tế/pháp luật','tình huống A-B-C xác định hành vi','quyền và nghĩa vụ','cung – cầu, lạm phát, thất nghiệp','hình thức thực hiện pháp luật'],tf:['tình huống pháp luật + 4 nhận định','tình huống kinh tế + 4 nhận định'],short:['lãi suất, thuế, lợi nhuận','tỉ lệ lạm phát/thất nghiệp','đếm số hành vi vi phạm'],essay:['đánh giá hành vi theo pháp luật','giải thích hiện tượng kinh tế','nêu quyền, nghĩa vụ trong tình huống','đề xuất cách ứng xử']}};
['mcq','tf','short','essay'].forEach(t=>Object.defineProperty(ANG,t,{configurable:true,get(){const k=subKey((S.cfg&&S.cfg.sub)||'');return(A[k]&&A[k][t])||ANGB[t]}}));

/* 3. Lọc câu chép đề mẫu + bù đủ số câu */
function copied(q,rf){const R=' '+nw(rf).join(' ')+' ',w=nw((q.text||'')+' '+(q.passage||''));for(let i=0;i+9<=w.length;i+=3)if(R.includes(' '+w.slice(i,i+9).join(' ')+' '))return true;return false}
const _gt=genType;
genType=async function(type,n,ctx){if(!n)return[];const keep=q=>!ctx.rf||!copied(q,ctx.rf);let r=(await _gt(type,n,ctx)).filter(keep);
 for(let t=0;t<2&&r.length<n;t++){try{r=r.concat((await _gt(type,n-r.length,ctx)).filter(keep))}catch(e){break}}return r.slice(0,n)};

/* 4. Giao diện: nhãn đề mẫu, chủ đề sáng/tối, thanh điều hướng */
let dark=LS('theme')==='dark';document.documentElement.dataset.theme=dark?'dark':'';
window.toggleTheme=()=>{dark=!dark;LS('theme',dark?'dark':'light');document.documentElement.dataset.theme=dark?'dark':'';nav()};
function streak(){const d=new Set(HIST().filter(x=>x.done).map(x=>new Date(x.id).toDateString()));let n=0,t=new Date();if(!d.has(t.toDateString()))t=new Date(Date.now()-864e5);while(d.has(t.toDateString())){n++;t=new Date(t-864e5)}return n}
nav=function(){const T=[['create','Tạo đề'],['hist','Lịch sử'],['notebook','Sổ lỗi sai'],['stats','Thống kê'],['set','Cài đặt']];
 $('#nav').innerHTML=T.map(([k,l])=>`<button class="${S.view==k?'on':''}" onclick="go('${k}')">${l}</button>`).join('')+(['exam','review'].includes(S.view)?'<button onclick="print()">In đề</button>':'')+`<button onclick="toggleTheme()">${dark?'Sáng':'Tối'}</button><span class="streak">Chuỗi ${streak()} ngày</span>`};
function decorate(){if(S.view!='create')return;const l=[...document.querySelectorAll('label')].find(x=>/Đề mẫu/.test(x.textContent));if(l&&!$('#rfn')){l.textContent='Đề mẫu / đề HSG thật (AI chỉ học cách ra đề, bố cục, dạng câu hỏi)';const n=document.createElement('div');n.id='rfn';n.className='note';n.innerHTML='Đề mẫu <b>không</b> được chép nội dung vào đề mới. Nội dung kiến thức lấy từ <b>ma trận</b>; đề mẫu chỉ quyết định bố cục, loại câu hỏi và cách đặt yêu cầu. Nếu AI lỡ chép nguyên văn, web tự loại câu đó và tạo câu khác.';l.after(n)}}
const _render=render;
render=function(){if(S.view=='notebook'||S.view=='stats'){nav();(S.view=='notebook'?vNotebook:vStats)();mj(document.body);return}_render();decorate()};

/* 5. Sổ lỗi sai + luyện lại câu sai */
function wrongList(){const o=[];HIST().filter(x=>x.done).forEach(x=>x.qs.forEach(q=>{if(q.type=='essay'){if(q.es&&(q.score||0)<(q.points||x.pts.essay)*.7)o.push({x,q})}else if(q.ok===false)o.push({x,q})}));return o}
let nbF='';
window.setNb=v=>{nbF=v;render()};
window.drill=()=>{const L=wrongList().filter(o=>(!nbF||o.x.sub==nbF)&&!(o.q.type=='essay'&&o.q.kind=='read'));if(!L.length)return alert('Chưa có câu sai để luyện lại.');
 const qs=L.slice(0,30).map((o,i)=>{const q=JSON.parse(JSON.stringify(o.q));['ok','n','score','an','es','sample','no'].forEach(k=>delete q[k]);q.id='q'+(i+1);return q});
 const b=L[0].x,ex={id:Date.now(),sub:nbF||'Tổng hợp',ty:b.ty,min:Math.max(10,Math.ceil(qs.length*1.5)),pts:{...b.pts},qs,ans:{},date:new Date().toLocaleString('vi-VN'),done:false};
 S.cur=ex;S.view='exam';startTimer(ex);render()};
function vNotebook(){const all=wrongList(),subs=[...new Set(all.map(o=>o.x.sub))],L=all.filter(o=>!nbF||o.x.sub==nbF);
 $('#app').innerHTML=`<div class="card row" style="justify-content:space-between"><div><h2>Sổ lỗi sai</h2><span class="muted">${L.length} câu cần ôn lại</span></div><div class="row"><select style="width:200px" onchange="setNb(this.value)"><option value="">Tất cả môn</option>${subs.map(s=>`<option ${s==nbF?'selected':''}>${esc(s)}</option>`).join('')}</select><button class="p" onclick="drill()">Luyện lại các câu sai</button></div></div>`+
 (L.length?L.map(({x,q})=>`<div class="card"><span class="tag" style="background:#e8ecff;color:#3b4bd6">${esc(x.sub)}</span> ${q.topic?`<span class="tag" style="background:#e8ecff;color:#3b4bd6">${esc(q.topic)}</span>`:''} <span class="muted">${esc(x.date)}</span><div style="margin-top:6px">${esc(q.text)}</div>${q.options?q.options.map((o,i)=>`<div class="opt"><b>${'ABCD'[i]}.</b> ${esc(o)}${i==q.answer?' <span class="tag ok">đáp án</span>':''}</div>`).join(''):''}${q.type=='short'?`<div class="exp"><b>Đáp án: ${esc(q.answer)}</b></div>`:''}${q.explanation?`<div class="exp">${pl(q.explanation)}</div>`:''}${q.an?anHtml(q.an):''}${q.type=='essay'?kq(q):''}</div>`).join(''):'<div class="card muted">Chưa có câu sai nào. Hãy làm và nộp một đề trước.</div>')};

/* 6. Thống kê */
function vStats(){const H=HIST().filter(x=>x.done&&x.R),pct=x=>{const t=Object.values(x.R).reduce((a,b)=>[a[0]+b[0],a[1]+b[1]],[0,0]);return t[1]?t[0]/t[1]*10:0};
 const last=H.slice(0,15).reverse(),W=560,Hh=170,P=26,pts=last.map((x,i)=>[P+(last.length>1?i/(last.length-1):.5)*(W-2*P),Hh-P-pct(x)/10*(Hh-2*P),pct(x)]);
 const svg=last.length?`<svg viewBox="0 0 ${W} ${Hh}" style="width:100%;max-width:640px"><polyline fill="none" stroke="var(--blue)" stroke-width="3" points="${pts.map(p=>p[0]+','+p[1]).join(' ')}"/>${pts.map(p=>`<circle cx="${p[0]}" cy="${p[1]}" r="4" fill="var(--blue)"/><text x="${p[0]}" y="${p[1]-9}" font-size="11" text-anchor="middle" fill="var(--mute)">${p[2].toFixed(1)}</text>`).join('')}</svg>`:'<p class="muted">Chưa có bài nào được nộp.</p>';
 const T={};H.forEach(x=>x.qs.forEach(q=>{if(q.type!='essay'&&q.topic){const k=x.sub+' · '+q.topic;(T[k]=T[k]||[0,0])[1]++;if(q.ok)T[k][0]++}}));
 const rows=Object.entries(T).map(([k,v])=>[k,v[0]/v[1],v[1]]).sort((a,b)=>a[1]-b[1]).slice(0,14);
 const S2={};H.forEach(x=>{(S2[x.sub]=S2[x.sub]||[]).push(pct(x))});
 $('#app').innerHTML=`<div class="card"><h2>Điểm các bài gần đây (thang 10)</h2>${svg}</div>
 <div class="card"><h2>Điểm trung bình theo môn</h2>${Object.entries(S2).map(([k,v])=>`<div class="bar"><span>${esc(k)}</span><div class="barx"><i style="width:${v.reduce((a,b)=>a+b,0)/v.length*10}%"></i></div><b>${(v.reduce((a,b)=>a+b,0)/v.length).toFixed(2)}</b></div>`).join('')||'<p class="muted">Chưa có dữ liệu.</p>'}</div>
 <div class="card"><h2>Chủ đề cần ôn nhất</h2><p class="muted">Tỉ lệ làm đúng theo chủ đề (từ các câu trắc nghiệm, đúng/sai, trả lời ngắn).</p>${rows.map(([k,r,n])=>`<div class="bar"><span>${esc(k)} <small class="muted">(${n} câu)</small></span><div class="barx"><i style="width:${r*100}%;background:${r<.5?'var(--bad)':r<.8?'var(--gold)':'var(--ok)'}"></i></div><b>${Math.round(r*100)}%</b></div>`).join('')||'<p class="muted">Chưa có dữ liệu.</p>'}</div>`}

/* 7. Tự lưu bài đang làm + cảnh báo thoát + Pomodoro */
setInterval(()=>{if(S.view=='exam'&&S.cur&&!S.cur.done&&S.cur.qs)try{saveEx()}catch(e){}},15000);
addEventListener('beforeunload',e=>{if(S.view=='exam'&&S.cur&&!S.cur.done){e.preventDefault();e.returnValue=''}});
const PM={m:'w',left:1500,run:0,t:null,n:LS('pomo')||0},pl2=()=>(PM.m=='w'?+$('#pw').value||25:+$('#pb').value||5)*60;
const box=document.createElement('div');box.id='pomo';box.innerHTML=`<button class="s" id="pmx">Pomodoro</button><div id="pbody" class="card" style="display:none"><div id="pm" class="muted"></div><div class="pt" id="pt">25:00</div><div class="row" style="justify-content:center"><button class="p" id="pp">Bắt đầu</button><button class="s" id="pr">Đặt lại</button></div><div class="row" style="margin-top:8px"><div style="flex:1"><label>Học (phút)</label><input id="pw" type="number" value="25" min="1"></div><div style="flex:1"><label>Nghỉ (phút)</label><input id="pb" type="number" value="5" min="1"></div></div></div>`;document.body.append(box);
const draw=()=>{const m=Math.floor(PM.left/60),s=PM.left%60;$('#pt').textContent=m+':'+String(s).padStart(2,'0');$('#pm').textContent=(PM.m=='w'?'Tập trung':'Nghỉ')+' · '+PM.n+' phiên';$('#pp').textContent=PM.run?'Tạm dừng':'Bắt đầu'};
$('#pmx').onclick=()=>{const b=$('#pbody');b.style.display=b.style.display=='none'?'block':'none'};
$('#pp').onclick=()=>{PM.run=!PM.run;clearInterval(PM.t);if(PM.run)PM.t=setInterval(()=>{if(--PM.left<=0){try{const c=new AudioContext(),o=c.createOscillator();o.connect(c.destination);o.start();setTimeout(()=>{o.stop();c.close()},400)}catch(e){}if(PM.m=='w'){PM.n++;LS('pomo',PM.n)}PM.m=PM.m=='w'?'b':'w';PM.left=pl2()}draw()},1000);draw()};
$('#pr').onclick=()=>{PM.run=0;clearInterval(PM.t);PM.m='w';PM.left=pl2();draw()};draw();
render();
})();
