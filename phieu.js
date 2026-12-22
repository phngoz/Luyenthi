/* phieu.js – thay bản cũ. Phiếu gọn, đen trắng, nhiều câu trên một hàng. Nạp SAU patch.js */
(function(){
const ROWS=['-',',','0','1','2','3','4','5','6','7','8','9'];
/* Quy chế Phần III: tối đa 4 ô; "-" chỉ ở ô 1; "," chỉ ở ô 2 hoặc 3; số 0-9 ở mọi ô; mỗi ô tô 1 ký tự */
const colsOf=(ex,id)=>ex.ans[id+'#']||['','','',''];
window.spick=(id,c,ch)=>{const ex=S.cur,a=[...colsOf(ex,id)];
 if(ch=='-'&&c!=0)return;if(ch==','&&c!=1&&c!=2)return;
 a[c]=a[c]===ch?'':ch;ex.ans[id+'#']=a;ex.ans[id]=a.join('');sheet(false)};
const st=document.createElement('style');st.textContent=`
.exam{grid-template-columns:1fr 360px!important}
@media(max-width:860px){.exam{grid-template-columns:1fr!important}}
.sheet{padding:8px 10px!important;border-width:1px!important;border-radius:4px!important}
.sheet h3{font-size:13px;margin:0 0 4px;padding-bottom:4px}
.pz .b{width:19px;height:19px;font-size:10px;margin:0;border:1.3px solid var(--ink);background:transparent;color:var(--ink);border-radius:50%;cursor:pointer}
.pz .b.sel{background:var(--ink);color:var(--card)}
.pz .b.key{border-width:3px}
.pz .b.off{visibility:hidden;cursor:default}
.pzh{font-weight:700;font-size:12px;margin:8px 0 4px;border-bottom:1px solid var(--ink)}
.pz1,.pz2{display:grid;grid-template-columns:1fr 1fr;gap:3px 10px}.pz2{gap:8px 10px}
.pzr{display:flex;align-items:center;gap:3px}
.pzn{width:22px;font-size:11px;font-weight:600;text-align:right;margin-right:2px}
.pz2 .pzr{gap:4px}.pz2 .pzn{width:16px;text-align:left;margin:0}
.pzt{font-size:11px;font-weight:700;margin-bottom:2px;white-space:nowrap}
.pz3{display:flex;gap:6px;margin-bottom:8px}.pzq{flex:1;min-width:0}
.pzg{display:flex;gap:2px;justify-content:center}
.pzc{display:flex;flex-direction:column;align-items:center;gap:2px}
.pzv{width:19px;height:19px;border:1.3px solid var(--ink);text-align:center;font-size:11px;font-weight:700;line-height:17px}
.pzlab{width:14px;height:19px;font-size:10px;font-weight:600;display:flex;align-items:center;justify-content:center}
`;document.head.append(st);
const bub=(cls,t,click)=>`<span class="b ${cls}"${click?` onclick="${click}"`:''}>${t}</span>`;
const stt=(rv,sel,key)=>(sel?'sel ':'')+(rv&&key?'key':'');
sheet=function(rv){const ex=S.cur,by=t=>ex.qs.filter(q=>q.type==t);let h='<div class="pz">';
 const P1=by('mcq'),P2=by('tf'),P3=by('short');
 if(P1.length)h+='<div class="pzh">PHẦN I</div><div class="pz1">'+P1.map(q=>{const u=ex.ans[q.id];return`<div class="pzr"><span class="pzn">${q.no}</span>`+[0,1,2,3].map(i=>bub(stt(rv,u===i,q.answer===i),'ABCD'[i],rv?'':`pick('${q.id}',${i})`)).join('')+'</div>'}).join('')+'</div>';
 if(P2.length)h+='<div class="pzh">PHẦN II (Đ / S)</div><div class="pz2">'+P2.map(q=>{const u=ex.ans[q.id]||[];return`<div><div class="pzt">Câu ${q.no}${rv?` (${q.n}/4)`:''}</div>`+q.statements.map((s,j)=>`<div class="pzr"><span class="pzn">${'abcd'[j]})</span>`+[true,false].map(v=>bub(stt(rv,u[j]===v,s.a===v),v?'Đ':'S',rv?'':`tfp('${q.id}',${j},${v})`)).join('')+'</div>').join('')+'</div>'}).join('')+'</div>';
 if(P3.length){h+='<div class="pzh">PHẦN III (ghi đáp số)</div>';
  const one=q=>{const a=colsOf(ex,q.id);return`<div class="pzq"><div class="pzt">Câu ${q.no}${rv&&!q.ok?` → ${esc(q.answer)}`:''}</div><div class="pzg">`+[0,1,2,3].map(c=>`<div class="pzc"><div class="pzv">${esc(a[c])}</div>`+ROWS.map(r=>(r=='-'&&c!=0)||(r==','&&c!=1&&c!=2)?'<span class="b off"></span>':bub(stt(rv,a[c]===r,false),r,rv?'':`spick('${q.id}',${c},'${r}')`)).join('')+'</div>').join('')+'</div></div>'};
  for(let i=0;i<P3.length;i+=3)h+='<div class="pz3"><div class="pzc"><div class="pzt">&nbsp;</div><div class="pzv" style="border:0"></div>'+ROWS.map(r=>`<span class="pzlab">${r}</span>`).join('')+'</div>'+P3.slice(i,i+3).map(one).join('')+'</div>'}
 h+='</div>';if(!P1.length&&!P2.length&&!P3.length)h='<p class="muted">Đề này chỉ có tự luận.</p>';
 $('#sheet').innerHTML=h};
/* Đáp án trả lời ngắn phải là SỐ, tối đa 4 ký tự */
SPEC.short='câu trả lời ngắn: đáp án LÀ MỘT SỐ gồm tối đa 4 ký tự (chữ số 0-9; dấu - chỉ đứng đầu; dấu phẩy ngăn phần thập phân, ví dụ 12, 0,25, -1,5, 2025). KHÔNG dùng chữ, đơn vị, phân số, căn thức. Đề phải yêu cầu rõ cách làm tròn nếu cần. JSON: {"q":[{"text":"","answer":"","explanation":""}]}';
const okS=a=>{const s=String(a??'').trim().replace('.',',');if(!/^-?\d+(,\d+)?$/.test(s)||s.length>4)return false;const i=s.indexOf(',');return i<0||i==1||i==2};
const _g=genType;
genType=async function(type,n,ctx){const r=await _g(type,n,ctx);if(type!='short')return r;let v=r.filter(q=>okS(q.answer));
 for(let t=0;t<2&&v.length<n;t++){try{v=v.concat((await _g(type,n-v.length,ctx)).filter(q=>okS(q.answer)))}catch(e){break}}return v.slice(0,n)};
})();
