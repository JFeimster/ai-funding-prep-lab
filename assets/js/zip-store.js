// ZIP32 stored-entry archive, adapted from the existing StackLab / Funding Prep Lab pattern.
const table=Uint32Array.from({length:256},(_,i)=>{let n=i;for(let j=0;j<8;j++)n=(n>>>1)^((n&1)?0xedb88320:0);return n>>>0;});
export function crc32(bytes){let n=0xffffffff;for(const b of bytes)n=(n>>>8)^table[(n^b)&255];return (n^0xffffffff)>>>0;}
export function zipFiles(files){
  const entries=Object.entries(files);if(entries.length>65535)throw Error('Too many entries.');
  const enc=new TextEncoder(),chunks=[],dir=[];let offset=0,dirSize=0;
  for(const [path,content] of entries){
    if(!/^(?:[A-Za-z0-9_.-]+\/)*[A-Za-z0-9_.-]+$/.test(path)||path.split('/').some(x=>x==='.'||x==='..'))throw Error('Unsafe archive path.');
    const name=enc.encode(path),data=typeof content==='string'?enc.encode(content):content;
    if(!(data instanceof Uint8Array)||name.length>65535||data.length>0xffffffff||offset+30+name.length+data.length>0xffffffff)throw Error('Archive exceeds ZIP32 limits.');
    const l=new Uint8Array(30),c=new Uint8Array(46),lv=new DataView(l.buffer),cv=new DataView(c.buffer),sum=crc32(data);
    lv.setUint32(0,0x04034b50,true);lv.setUint16(4,20,true);lv.setUint16(12,33,true);lv.setUint32(14,sum,true);lv.setUint32(18,data.length,true);lv.setUint32(22,data.length,true);lv.setUint16(26,name.length,true);
    cv.setUint32(0,0x02014b50,true);cv.setUint16(4,20,true);cv.setUint16(6,20,true);cv.setUint16(14,33,true);cv.setUint32(16,sum,true);cv.setUint32(20,data.length,true);cv.setUint32(24,data.length,true);cv.setUint16(28,name.length,true);cv.setUint32(42,offset,true);
    chunks.push(l,name,data);dir.push(c,name);offset+=l.length+name.length+data.length;dirSize+=c.length+name.length;
  }
  if(offset+dirSize+22>0xffffffff)throw Error('Archive exceeds ZIP32 limits.');
  const end=new Uint8Array(22),ev=new DataView(end.buffer);ev.setUint32(0,0x06054b50,true);ev.setUint16(8,entries.length,true);ev.setUint16(10,entries.length,true);ev.setUint32(12,dirSize,true);ev.setUint32(16,offset,true);
  return new Blob([...chunks,...dir,end],{type:'application/zip'});
}
export function inspectZip(bytes){
  const b=bytes instanceof Uint8Array?bytes:new Uint8Array(bytes),v=new DataView(b.buffer,b.byteOffset,b.byteLength),u16=i=>v.getUint16(i,true),u32=i=>v.getUint32(i,true),dec=new TextDecoder();
  if(b.length<22)throw Error('Truncated archive');const end=b.length-22;
  if(u32(end)!==0x06054b50||u16(end+20)!==0||u16(end+4)||u16(end+6)||u16(end+8)!==u16(end+10))throw Error('Invalid ZIP end record');
  const count=u16(end+10),start=u32(end+16);if(start+u32(end+12)!==end)throw Error('Invalid ZIP directory');
  let p=start,localEnd=0;const names=new Set();
  for(let i=0;i<count;i++){
    if(p+46>end||u32(p)!==0x02014b50||u16(p+8)||u16(p+10))throw Error('Invalid central entry');
    const crc=u32(p+16),size=u32(p+24),nl=u16(p+28),ex=u16(p+30),co=u16(p+32),lo=u32(p+42);
    if(p+46+nl+ex+co>end||lo+30>start||u32(p+20)!==size||lo!==localEnd||u32(lo)!==0x04034b50||u16(lo+6)||u16(lo+8)||u32(lo+14)!==crc||u32(lo+18)!==size||u32(lo+22)!==size)throw Error('Invalid local entry');
    const ln=u16(lo+26),le=u16(lo+28),ds=lo+30+ln+le,de=ds+size,name=dec.decode(b.subarray(p+46,p+46+nl));
    if(de>start||names.has(name)||!name||name!==dec.decode(b.subarray(lo+30,lo+30+ln))||crc32(b.subarray(ds,de))!==crc)throw Error('ZIP name or CRC mismatch');
    names.add(name);localEnd=de;p+=46+nl+ex+co;
  }
  if(p!==end||localEnd!==start)throw Error('Unexpected ZIP structure');return [...names];
}
