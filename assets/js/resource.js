import {campaign} from './distribution.js';
const params=new URLSearchParams(location.search),a=document.getElementById('resource-link'),u=new URL(a.href);
for(const [k,v] of campaign(params))u.searchParams.set(k,v);a.href=u.href;
if(params.get('layout')==='compact')document.body.classList.add('resource-compact');
const labels={explore:'Open free tool',prepare:'Start preparing',learn:'Explore the resource'};const action=params.get('action');if(Object.hasOwn(labels,action))a.textContent=labels[action];
