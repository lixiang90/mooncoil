// No bundler or install needed. Inline the existing scripts in their
// declared order and embed only the audio used during gameplay.
import {readFileSync,writeFileSync,copyFileSync,mkdirSync} from 'node:fs';
import {fileURLToPath} from 'node:url';
const read=(name,enc='utf8')=>{
  const data=readFileSync(new URL(name,import.meta.url),enc);
  return enc==='utf8'?data.replace(/\r\n/g,'\n'):data;
};
const web=process.argv.includes('--web');
const songs={};
if(web)mkdirSync(new URL('web/audio/',import.meta.url),{recursive:true});
for(const id of ['still','eclipse','voyage','dawn']){
  const path='audio/'+id+'.mp3';
  if(web)copyFileSync(new URL(path,import.meta.url),new URL('web/'+path,import.meta.url));
  else songs[id]='data:audio/mpeg;base64,'+read(path,'base64');
}
const markup=read('index.html')
 .replace('<link rel="stylesheet" href="style.css">',()=>'<style>\n'+read('style.css')+'\n</style>')
 .replace(/<script src="(src\/[a-z]+\.js)"><\/script>/g,(_,src)=>{
   let code=read(src);
   if(!web&&src==='src/sound.js'){
     const fragment="new Audio('audio/'+name+'.mp3')";
     if(!code.includes(fragment)) throw Error('Update audio reference in build.mjs');
     code='const embeddedScore='+JSON.stringify(songs)+';\n'+code.replace(fragment,'new Audio(embeddedScore[name])')
   }
   if(code.includes('</script>')) throw Error('Unsafe inline text in '+src);
   return '<script>\n'+code+'\n</script>'
 });
if(/<script src=|<link rel="stylesheet"/.test(markup))throw Error('Unresolved assets');
const out=new URL(web?'web/index.html':'Mooncoil.html',import.meta.url);
writeFileSync(out,markup);
console.log(fileURLToPath(out)+' · '+Buffer.byteLength(markup)+' bytes');
