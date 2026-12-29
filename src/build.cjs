// run/index.html → 古いiPhoneでも読める形にして出力
const fs=require('fs'),babel=require('@babel/core');let h=fs.readFileSync('/home/claude/run/index.html','utf8');
const i=h.indexOf('<script>{'),j=h.lastIndexOf('}</script>');if(i<0||j<0)throw 1;const body=h.slice(i+9,j);
const out=babel.transformSync('(function(){'+body+'})();',{babelrc:false,configFile:false,compact:false,sourceType:'script',generatorOpts:{retainLines:false,compact:true,jsescOption:{minimal:true}},presets:[[require('@babel/preset-env'),{targets:{ios:'13'},modules:false,include:['transform-destructuring','transform-block-scoping','transform-parameters'],exclude:['transform-regenerator','transform-async-to-generator','transform-typeof-symbol']}]]}).code;
if(/<\/script|<!--/i.test(out))throw 'script';
const pre=`<script>
window.onerror=function(m,u,l,c){var b=document.getElementById('go'),v=/OS (\\d+[_\\d]*)/.exec(navigator.userAgent)||/Version\\/([\\d.]+)/.exec(navigator.userAgent);if(b&&b.disabled){b.style.fontSize='13px';b.style.lineHeight='1.4';b.style.maxWidth='300px';b.textContent='動きません（iOS '+(v?v[1].replace(/_/g,'.'):'?')+'） '+m+' '+l+':'+c}};
(function(){var q=window.CanvasRenderingContext2D&&CanvasRenderingContext2D.prototype;if(q&&!q.roundRect)q.roundRect=function(x,y,w,h,r){var a=typeof r==='number'?[r,r,r,r]:r&&r.length===1?[r[0],r[0],r[0],r[0]]:r&&r.length===2?[r[0],r[1],r[0],r[1]]:r||[0,0,0,0],m=Math.min(Math.abs(w),Math.abs(h))/2,s=w<0?-1:1,t=h<0?-1:1;a=a.map(function(k){return Math.min(k||0,m)});this.moveTo(x+s*a[0],y);this.lineTo(x+w-s*a[1],y);this.quadraticCurveTo(x+w,y,x+w,y+t*a[1]);this.lineTo(x+w,y+h-t*a[2]);this.quadraticCurveTo(x+w,y+h,x+w-s*a[2],y+h);this.lineTo(x+s*a[3],y+h);this.quadraticCurveTo(x,y+h,x,y+h-t*a[3]);this.lineTo(x,y+t*a[0]);this.quadraticCurveTo(x,y,x+s*a[0],y);this.closePath()}})();
</script>
`;
h=h.slice(0,i)+pre+'<script>'+out+'</script>'+h.slice(j+10);fs.writeFileSync('/home/claude/compat/index.html',h);console.log(h.length,/\?\?|\?\.[a-z(]/.test(out));
