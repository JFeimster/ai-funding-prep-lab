import {campaign} from './distribution.js';
const params=campaign(new URLSearchParams(location.search));
for(const a of document.querySelectorAll('a[href]')){const u=new URL(a.href,location.href);if(u.origin===location.origin&&!a.hasAttribute('download')&&!u.pathname.startsWith('/developer-kit/')&&!u.pathname.startsWith('/downloads/')){for(const [k,v] of params)if(!u.searchParams.has(k))u.searchParams.set(k,v);a.href=u.href;}}
