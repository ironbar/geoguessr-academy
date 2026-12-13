// Original schematic artwork. Shapes and colors are deliberately simplified.
function illustration(kind,k){
 const rect=(x,y,w,h,c,r=0)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+c+'"/>'
 const line=(d,c,w=4,dash='')=>'<path d="'+d+'" fill="none" stroke="'+c+'" stroke-width="'+w+'" stroke-dasharray="'+(dash||'none')+'"/>'
 const txt=(x,y,v,z,c='#182e2a')=>'<text x="'+x+'" y="'+y+'" font-weight="bold" text-anchor="middle" font-size="'+z+'" fill="'+c+'">'+v+'</text>'
 const red='#cb3728',blue='#2056a7',dark='#20302f',yellow='#ffc93f',white='#fffef6'
 let a='<svg viewBox="0 0 540 258" role="img" aria-label="'+kind+' illustration">'+rect(0,0,540,258,'#bde3e6')+'<circle cx="435" cy="53" r="29" fill="#fff4bf"/><path d="M0 145Q110 76 295 133T540 100V258H0Z" fill="#80ab83"/><path d="M0 182Q290 107 540 180V258H0Z" fill="#477963"/>'
 if(kind==='Plate'){
  a+=rect(0,0,540,258,'#32534f')
  const plate=(y,bg,letters,w=360,h=78)=>{
   const x=270-w/2
   return rect(x-5,y-5,w+10,h+10,dark,10)+rect(x,y,w,h,bg,6)+txt(270,y+h*.69,letters,42,k==='kei'?'#23573c':dark)
  }
  if(k==='two')a+=txt(65,70,'Front',17,white)+plate(26,white,'AB12 CDE',300)+txt(65,196,'Rear',17,white)+plate(148,yellow,'AB12 CDE',300)
  else if(k==='compact')a+=plate(65,yellow,'ABC 123',270,129)
  else if(k==='kei')a+=plate(56,yellow,'12-34',250,143)+txt(270,97,'品川 580',23)
  else{
   a+=plate(90,k==='yellowEU'?yellow:white,k==='seals'?'B     AB 123':k==='bands'?'AB-123-CD':'AB-12-CD')+rect(90,90,29,78,blue,3)
   if(k==='bands')a+=rect(421,90,29,78,blue,3)
   if(k==='seals')a+='<circle cx="196" cy="113" r="10" fill="#ea8"/><circle cx="196" cy="143" r="10" fill="#999"/>'
  }
 }else if(kind==='Bollard'){
  a+='<path d="M0 258L130 139H205L215 258Z" fill="#68716e"/>'+line('M175 143L144 258',white,4)
  a+=rect(270,34,56,208,white,k==='cap'?25:4)+rect(270,90,56,152,white)
  if(k==='black')a+='<path d="M270 54L326 38V106L270 122Z" fill="#202822"/>'+rect(291,59,14,43,white)
  if(k==='patch')a+=rect(287,53,22,39,red,5)
  if(k==='ukpost')a+=rect(270,34,56,78,dark)+rect(281,50,34,44,red)
  if(k==='cap')a+=rect(270,68,56,30,'#a4aba9')
  if(k==='wrap'||k==='numbers')a+=rect(270,58,56,37,red)+rect(311,58,15,37,'#992519')
  if(k==='numbers')a+=txt(297,143,'34',23)+txt(297,190,'6',26)
 }else if(kind==='Markings'){
  a+='<path d="M0 258L238 99H302L540 258Z" fill="#515e63"/>'
  for(const side of [-1,1]){
   const p=(x,y)=>[270+side*x,y].join(' ')
   a+=line('M'+p(217,258)+'L'+p(26,100),['outer','dashed'].includes(k)?yellow:white,5,({dashed:'30 12',short:'10 19',nord:'23 12'})[k])
   if(k==='double')a+=line('M'+p(7,258)+'L'+p(1,100),yellow,4)
   if(k==='zig')a+=line('M'+p(152,258)+'L'+p(92,225)+'L'+p(110,215)+'L'+p(57,189)+'L'+p(75,181)+'L'+p(31,159),white)
  }
  if(k==='zig')for(let i=-3;i<=3;i++)a+=line('M'+(270+19*i)+' 133L'+(270+24*i)+' 152',white,13)
  else if(k!=='double')a+=line('M270 258V100',k==='nord'?yellow:white,5,'28 17')
 }else if(kind==='Traffic sign'){
  a+=rect(264,153,12,105,'#788282')
  const jp=k==='止まれ'
  a+='<path d="'+(jp?'M155 35H385L270 224Z':'M226 19H314L369 74V156L314 211H226L171 156V74Z')+'" stroke="#fff" stroke-width="6" fill="'+red+'"/>'+txt(270,jp?103:130,k,jp?34:43,white)
 }else{
  a+=line('M0 14Q105 45 194 44Q330 68 540 22M0 52Q120 81 346 44Q415 58 540 55',dark,2)
  a+=rect(255,10,30,248,k==='tag'?'#926440':'#a29e91')+rect(265,10,20,248,k==='tag'?'#724732':'#85837d')
  a+=line('M181 44H359',dark,8)
  if(k==='vertical'){a+=rect(249,128,42,92,dark);for(let x=253;x<290;x+=13)a+=rect(x,128,6,92,yellow)}
  if(k==='stobie'){a+='<path d="M257 12H283L294 260H246Z" fill="#c6bca9"/>'+line('M257 10L246 260M283 10L294 260',dark,7);for(let y=27;y<258;y+=35)a+='<circle cx="270" cy="'+y+'" r="4" fill="#52585a"/>'}
  if(k==='holes')for(let y=51;y<249;y+=29)a+=rect(262,y,15,23,y<120?'#bde3e6':y<150?'#80ab83':'#477963',2)
  if(k==='tag')a+=rect(257,154,25,38,blue)+txt(270,177,'36',11,white)
  if(k==='brace')a+=line('M190 44L270 98 350 44',dark,6)+rect(261,109,18,148,'#686864')
  if(k==='stripes'){
   a+=rect(251,139,38,119,dark)
   for(let i=0;i<5;i++)a+=line('M253 '+(157+i*23)+'l34 -14',yellow,9)
  }
 }
 return a+'</svg>'
}
