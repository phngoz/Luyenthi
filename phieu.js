/* phieu.js – nạp SAU patch.js. Phần III thành lưới số đúng quy chế phiếu thật */
(function(){
const ROWS=['-',',','0','1','2','3','4','5','6','7','8','9'];
/* Quy chế: tối đa 4 ô. Dấu "-" chỉ ở ô 1. Dấu "," chỉ ở ô 2 hoặc ô 3. Chữ số 0-9 ở mọi ô. Mỗi ô tô tối đa 1 ký tự. */
const colsOf=(ex,id)=>ex.ans[id+'#']||['','','',''];
window.spick=(id,c,ch)=>{const ex=S.cur,a=[...colsOf(ex,id)];
 if(ch=='-'&&c!=0)return;if(ch==','&&c!=1&&c!=2)return;
 a[c]=a[c]===ch?'':ch;ex.ans[id+'#']=a;ex.ans[id]=a.join('');sheet(false)};
const _sheet=sheet;
sheet=function(rv){_sheet(rv);const ex=S.cur,qs=ex.qs.filter(q=>q.type=='short');if(!qs.length)return;
 const h4=[...document.querySelectorAll('#sheet h4')].find(h=>/PHẦN III/.test(h.textContent));if(!h4)return;
 let n=h4.nextElementSibling;while(n){const nx=n.nextElementSibling;n.remove();n=nx}
 const w=document.createElement('div');
 w.innerHTML=qs.map(q=>{const a=colsOf(ex,q.id);
  return`<div class="sab${rv?(q.ok?' tok':' tno'):''}"><div class="sah">Câu ${q.no}${rv&&!q.ok?` <span class="ky">→ ${esc(q.answer)}</span>`:''}</div><div class="sag"><div class="sac"><div class="sav"></div>${ROWS.map(r=>`<span class="sal">${r}</span>`).join('')}</div>`+
  [0,1,2,3].map(c=>`<div class="sac"><div class="sav">${esc(a[c])}</div>`+ROWS.map(r=>{
   if(r=='-'&&c!=0||r==','&&c!=1&&c!=2)return'<span class="b off"></span>';
   const on=a[c]===r;return`<span class="b ${on?(rv?(q.ok?'ok':'bad'):'sel'):''}" ${rv?'':`onclick="spick('${q.id}',${c},'${r}')"`}></span>`}).join('')+'</div>').join('')+'</div></div>'}).join('');
 h4.after(w)};
/* Đáp án trả lời ngắn phải là SỐ, tối đa 4 ký tự */
SPEC.short='câu trả lời ngắn: đáp án LÀ MỘT SỐ gồm tối đa 4 ký tự (chữ số 0-9; dấu - chỉ đứng đầu; dấu phẩy ngăn phần thập phân, ví dụ 12, 0,25, -1,5, 2025). KHÔNG dùng chữ, đơn vị, phân số, căn thức. Đề phải yêu cầu rõ cách làm tròn nếu cần. JSON: {"q":[{"text":"","answer":"","explanation":""}]}';
const okS=a=>{const s=String(a??'').trim().replace('.',',');if(!/^-?\d+(,\d+)?$/.test(s)||s.length>4)return false;const i=s.indexOf(',');return i<0||i==1||i==2};
const _g=genType;
genType=async function(type,n,ctx){const r=await _g(type,n,ctx);if(type!='short')return r;let v=r.filter(q=>okS(q.answer));
 for(let t=0;t<2&&v.length<n;t++){try{v=v.concat((await _g(type,n-v.length,ctx)).filter(q=>okS(q.answer)))}catch(e){break}}return v.slice(0,n)};
})();
