/* phieu.js – nạp SAU patch.js. Phiếu gọn, đen trắng, 2 câu/hàng (Phần II, III). */
(function(){
const st=document.createElement('style');st.textContent=`
#sheet .pz{font-size:12px}
#sheet .pz h5{margin:12px 0 6px;font-size:12px;text-transform:uppercase}
#sheet .pz h5:first-child{margin-top:0}
#sheet .pzg{display:grid;grid-template-columns:1fr 1fr;gap:8px 12px}
#sheet .pz1{grid-auto-flow:column;grid-template-rows:repeat(var(--r),auto);gap:2px 12px}
#sheet .pzr{display:flex;align-items:center;gap:3px;height:22px}
#sheet .pzr>b{min-width:20px;font-size:11px;text-align:right;margin-right:2px}
#sheet .pzh{font-weight:600;font-size:11px;height:20px;display:flex;align-items:center;gap:6px}
#sheet .pzs{display:grid;grid-template-columns:12px repeat(4,19px);gap:2px 3px;align-items:center;justify-items:center}
#sheet .pzl{font-size:10px}
#sheet .pz .b{width:19px;height:19px;margin:0;font-size:10px;border:1.3px solid var(--ink);background:transparent;color:var(--ink);box-shadow:none;border-radius:50%}
#sheet .pz .b.sel{background:var(--ink);color:var(--card)}
#sheet .pz .b.ok{background:#1a9a5b;border-color:#1a9a5b;color:#fff}
#sheet .pz .b.bad{background:#d64550;border-color:#d64550;color:#fff}
#sheet .pz .b.key{background:transparent;color:var(--ink);border-width:3px}
#sheet .pz .no,#sheet .pz .w{color:#d64550}
`;document.head.append(st);

const ROWS=['-',',','0','1','2','3','4','5','6','7','8','9'];
/* Quy chế Phần III: tối đa 4 ô; "-" chỉ ở ô 1; "," chỉ ở ô 2 hoặc 3; chữ số ở mọi ô; mỗi ô 1 ký tự. */
const colsOf=(ex,id)=>ex.ans[id+'#']||['','','',''];
window.spick=(id,c,ch)=>{const ex=S.cur,a=[...colsOf(ex,id)];
 if(ch=='-'&&c!=0)return;if(ch==','&&c!=1&&c!=2)return;
 a[c]=a[c]===ch?'':ch;ex.ans[id+'#']=a;ex.ans[id]=a.join('');sheet(false)};
const bub=(c,at,t)=>`<span class="b ${c}" ${at}>${t}</span>`;

sheet=function(rv){const ex=S.cur,by=t=>ex.qs.filter(q=>q.type==t);let h='';
 const mc=by('mcq');
 if(mc.length)h+=`<h5>Phần I</h5><div class="pzg pz1" style="--r:${Math.ceil(mc.length/2)}">`+mc.map(q=>{const u=ex.ans[q.id];
  return`<div class="pzr"><b class="${rv&&!q.ok?'no':''}">${q.no}</b>`+[0,1,2,3].map(i=>bub(!rv?(u===i?'sel':''):u===i?(i==q.answer?'ok':'bad'):i==q.answer?'key':'',rv?'':`onclick="pick('${q.id}',${i})"`,'ABCD'[i])).join('')+'</div>'}).join('')+'</div>';
 const tf=by('tf');
 if(tf.length)h+='<h5>Phần II</h5><div class="pzg">'+tf.map(q=>{const u=ex.ans[q.id]||[];
  return`<div><div class="pzh ${rv&&!q.ok?'w':''}">Câu ${q.no}${rv?` <span>${q.n}/4</span>`:''}</div>`+q.statements.map((s,j)=>`<div class="pzr"><b>${'abcd'[j]})</b>`+[1,0].map(v=>{const val=!!v,sel=u[j]===val;
   return bub(!rv?(sel?'sel':''):sel?(val==s.a?'ok':'bad'):val==s.a?'key':'',rv?'':`onclick="tfp('${q.id}',${j},${val})"`,v?'Đ':'S')}).join('')+'</div>').join('')+'</div>'}).join('')+'</div>';
 const sa=by('short');
 if(sa.length)h+='<h5>Phần III</h5><div class="pzg">'+sa.map(q=>{const a=colsOf(ex,q.id);
  return`<div><div class="pzh ${rv&&!q.ok?'w':''}">Câu ${q.no}: <span>${esc(a.join(''))}</span>${rv&&!q.ok?`<span>→ ${esc(q.answer)}</span>`:''}</div><div class="pzs">`+ROWS.map(r=>`<span class="pzl">${r}</span>`+[0,1,2,3].map(c=>{
   if(r=='-'&&c!=0||r==','&&c!=1&&c!=2)return'<span></span>';const on=a[c]===r;
   return bub(on?(rv?(q.ok?'ok':'bad'):'sel'):'',rv?'':`onclick="spick('${q.id}',${c},'${r}')"`,'')}).join('')).join('')+'</div></div>'}).join('')+'</div>';
 $('#sheet').innerHTML=h?`<div class="pz">${h}</div>`:'<p class="muted">Đề này chỉ có tự luận.</p>'};

/* Đáp án trả lời ngắn phải là SỐ, tối đa 4 ký tự */
SPEC.short='câu trả lời ngắn: đáp án LÀ MỘT SỐ gồm tối đa 4 ký tự (chữ số 0-9; dấu - chỉ đứng đầu; dấu phẩy ngăn phần thập phân, ví dụ 12, 0,25, -1,5, 2025). KHÔNG dùng chữ, đơn vị, phân số, căn thức. Đề phải yêu cầu rõ cách làm tròn nếu cần. JSON: {"q":[{"text":"","answer":"","explanation":""}]}';
const okS=a=>{const s=String(a??'').trim().replace('.',',');if(!/^-?\d+(,\d+)?$/.test(s)||s.length>4)return false;const i=s.indexOf(',');return i<0||i==1||i==2};
const _g=genType;
genType=async function(type,n,ctx){const r=await _g(type,n,ctx);if(type!='short')return r;let v=r.filter(q=>okS(q.answer));
 for(let t=0;t<2&&v.length<n;t++){try{v=v.concat((await _g(type,n-v.length,ctx)).filter(q=>okS(q.answer)))}catch(e){break}}return v.slice(0,n)};
})();
