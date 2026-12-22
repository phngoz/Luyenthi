/* phieu.js – nạp SAU patch.js. Phiếu trả lời gọn, 3 phần đúng quy chế */
(function(){
const ROWS=['-',',','0','1','2','3','4','5','6','7','8','9'];
/* Phần III: tối đa 4 ô; "-" chỉ ở ô 1; "," chỉ ở ô 2 hoặc 3; chữ số ở mọi ô; mỗi ô 1 ký tự */
const colsOf=(ex,id)=>ex.ans[id+'#']||['','','',''];
window.spick=(id,c,ch)=>{const ex=S.cur,a=[...colsOf(ex,id)];
 if(ch=='-'&&c!=0)return;if(ch==','&&c!=1&&c!=2)return;
 a[c]=a[c]===ch?'':ch;ex.ans[id+'#']=a;ex.ans[id]=a.join('');sheet(false)};
const st=document.createElement('style');st.textContent=`
.sheet{padding:10px}.sheet h3{margin-bottom:6px}
.sheet h4{margin:10px 0 6px}
.sheet .lg{font-size:11px;color:var(--mute);margin-bottom:4px}
.sheet .g2{display:grid;grid-template-columns:1fr 1fr;gap:8px 10px}.sheet .g1{display:grid;gap:8px}
.sheet .blk{border:1px solid var(--line);border-radius:6px;padding:4px 6px}
.sheet .blk.tok{border-color:var(--ok)}.sheet .blk.tno{border-color:var(--bad)}
.sheet .ch{font-size:12px;font-weight:600;margin-bottom:2px}
.sheet .hd,.sheet .rw{display:grid;gap:2px;align-items:center;justify-items:center;font-size:10px;color:var(--mute);margin:1px 0}
.sheet .m{grid-template-columns:18px repeat(4,20px)}
.sheet .t{grid-template-columns:34px repeat(4,20px)}
.sheet .s{grid-template-columns:12px repeat(12,20px)}
.sheet .rw b{font-size:11px;color:var(--ink)}
.sheet .b{width:18px;height:18px;border-width:1.5px}
.sheet .rl{justify-self:start}`;document.head.append(st);

sheet=function(rv){
 const ex=S.cur,by=t=>ex.qs.filter(q=>q.type==t);let h='';
 const cls=(on,key)=>!rv?(on?'sel':''):on?(key?'ok':'bad'):key?'key':'';
 if(rv)h+='<div class="lg">Xanh: chọn đúng · Đỏ: chọn sai · Vàng: đáp án đúng</div>';
 const mcq=by('mcq');
 if(mcq.length){h+='<h4>PHẦN I</h4><div class="g2">';
  for(let s=0;s<mcq.length;s+=10)h+='<div class="blk"><div class="hd m"><span></span>'+[...'ABCD'].map(l=>`<span>${l}</span>`).join('')+'</div>'+
   mcq.slice(s,s+10).map(q=>{const u=ex.ans[q.id];return`<div class="rw m"><b>${q.no}</b>`+[0,1,2,3].map(i=>`<span class="b ${cls(u===i,i==q.answer)}" ${rv?'':`onclick="pick('${q.id}',${i})"`}></span>`).join('')+'</div>'}).join('')+'</div>';
  h+='</div>'}
 const tf=by('tf');
 if(tf.length){h+='<h4>PHẦN II</h4><div class="g2">'+tf.map(q=>{const u=ex.ans[q.id]||[];
  const row=(val,lab)=>`<div class="rw t"><span class="rl">${lab}</span>`+[0,1,2,3].map(j=>`<span class="b ${cls(u[j]===val,val===q.statements[j].a)}" ${rv?'':`onclick="tfp('${q.id}',${j},${val})"`}></span>`).join('')+'</div>';
  return`<div class="blk${rv?(q.ok?' tok':' tno'):''}"><div class="ch">Câu ${q.no}${rv?` <small>${q.n}/4</small>`:''}</div><div class="hd t"><span></span>${[...'abcd'].map(l=>`<span>${l}</span>`).join('')}</div>${row(true,'Đúng')}${row(false,'Sai')}</div>`}).join('')+'</div>'}
 const sa=by('short');
 if(sa.length){h+='<h4>PHẦN III</h4><div class="g1">'+sa.map(q=>{const a=colsOf(ex,q.id);
  return`<div class="blk${rv?(q.ok?' tok':' tno'):''}"><div class="ch">Câu ${q.no}: <b>${esc(a.join(''))||'…'}</b>${rv&&!q.ok?` <span class="ky">→ ${esc(q.answer)}</span>`:''}</div><div class="hd s"><span></span>${ROWS.map(r=>`<span>${r}</span>`).join('')}</div>`+
   [0,1,2,3].map(c=>`<div class="rw s"><span>${c+1}</span>`+ROWS.map(r=>{
    if(r=='-'&&c!=0||r==','&&c!=1&&c!=2)return'<span></span>';
    return`<span class="b ${cls(a[c]===r,false).replace('key','')}" ${rv?'':`onclick="spick('${q.id}',${c},'${r}')"`}></span>`}).join('')+'</div>').join('')+'</div>'}).join('')+'</div>'}
 if(!h||h=='<div class="lg">Xanh: chọn đúng · Đỏ: chọn sai · Vàng: đáp án đúng</div>')h='<p class="muted">Đề này chỉ có tự luận.</p>';
 $('#sheet').innerHTML=h};

/* Đáp án trả lời ngắn phải là SỐ, tối đa 4 ký tự */
SPEC.short='câu trả lời ngắn: đáp án LÀ MỘT SỐ gồm tối đa 4 ký tự (chữ số 0-9; dấu - chỉ đứng đầu; dấu phẩy ngăn phần thập phân, ví dụ 12, 0,25, -1,5, 2025). KHÔNG dùng chữ, đơn vị, phân số, căn thức. Đề phải yêu cầu rõ cách làm tròn nếu cần. JSON: {"q":[{"text":"","answer":"","explanation":""}]}';
const okS=a=>{const s=String(a??'').trim().replace('.',',');if(!/^-?\d+(,\d+)?$/.test(s)||s.length>4)return false;const i=s.indexOf(',');return i<0||i==1||i==2};
const _g=genType;
genType=async function(type,n,ctx){const r=await _g(type,n,ctx);if(type!='short')return r;let v=r.filter(q=>okS(q.answer));
 for(let t=0;t<2&&v.length<n;t++){try{v=v.concat((await _g(type,n-v.length,ctx)).filter(q=>okS(q.answer)))}catch(e){break}}return v.slice(0,n)};
})();
