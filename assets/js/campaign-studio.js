import {config} from './config.js';
import {channels,iframeHTML,campaign,maxEmbedHeight} from './distribution.js';

export const audiences=Object.freeze({owner:'Business owners',broker:'Funding brokers',consultant:'Consultants & advisors',publisher:'Publishers & educators'});
export const formats=Object.freeze({master:'Landscape master WebP',og:'Open Graph PNG (1200 x 630)',square:'Square WebP (1080 x 1080)',portrait:'Portrait WebP (1080 x 1350)',thumb:'Thumbnail WebP (640 x 360)',social:'Landscape social PNG'});
const recommendations=Object.freeze({blog:'master',group:'square',newsletter:'social',linkedin:'og',youtube:'thumb',partner:'master',website:'thumb'});
export const recommendedFormat=channel=>recommendations[channel]||'master';
export const escapeHTML=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
export const validLabel=s=>/^[A-Za-z0-9][A-Za-z0-9_-]{0,59}$/.test(s);
// Existing Partner Command Center public ID convention; format check only, not identity validation.
export const validPartnerId=s=>/^MS-P-\d{8}-[A-Z0-9]{6,32}$/.test(s);
const validRoute=s=>typeof s==='string'&&/^\/(?:[a-z0-9-]+\/)*$/.test(s);
const validAsset=s=>typeof s==='string'&&/^\/assets\/promotional\/(?:derivatives\/)?[a-z0-9-]+\.(?:png|webp)$/.test(s);
const value=(obj,key,defaultValue)=>Object.hasOwn(obj,key)?obj[key]:defaultValue;
export function assetPath(t,format='master'){
  const path=format==='master'?t.master:t.derivatives?.[format];
  if(!validAsset(path))throw Error('Invalid asset path.');return path;
}
export function filterAssets(registry,query='',kind='all'){
  const q=String(query).trim().toLowerCase();return registry.filter(t=>(kind==='all'||(kind==='tools'&&t.embed)||(kind==='kits'&&!t.embed))&&`${t.title} ${t.slug} ${t.description}`.toLowerCase().includes(q));
}
export function optionsFor(raw={}){
  const channel=value(raw,'channel','blog'),audience=value(raw,'audience','owner'),label=String(value(raw,'campaign','funding-preparation')).trim(),partnerLabel=String(value(raw,'partnerLabel','')).trim(),partnerId=String(value(raw,'partnerId','')).trim().toUpperCase();
  if(!Object.hasOwn(channels,channel))throw Error('Select a supported channel.');
  if(!Object.hasOwn(audiences,audience))throw Error('Select a supported audience.');
  if(!validLabel(label))throw Error('Campaign label: use 1-60 letters, numbers, hyphens or underscores.');
  if(partnerLabel&&!validLabel(partnerLabel))throw Error('Partner label: use 1-60 letters, numbers, hyphens or underscores.');
  if(partnerId&&!validPartnerId(partnerId))throw Error('Use an existing PCC public ID in the MS-P-YYYYMMDD-XXXXXXXX format, or leave blank.');
  const format=value(raw,'format',recommendedFormat(channel));if(!Object.hasOwn(formats,format))throw Error('Select a supported graphic format.');
  const layout=value(raw,'layout','image');if(!['image','compact'].includes(layout))throw Error('Select a supported widget layout.');
  const requestedHeight=Number(value(raw,'height',650));if(!Number.isInteger(requestedHeight)||requestedHeight<400||requestedHeight>3000)throw Error('Widget height must be 400-3000 pixels.');const height=Math.min(requestedHeight,maxEmbedHeight(channel));
  const action=value(raw,'action','explore');if(!['explore','prepare','learn'].includes(action))throw Error('Select a supported CTA.');
  return {channel,audience,campaign:label,partnerLabel,partnerId,format,layout,height,action};
}
const actionText={explore:'Open free tool',prepare:'Start preparing',learn:'Explore the resource'};
export function trackedURL(t,raw={},resource=false){
  const o=optionsFor(raw);if(!validRoute(t.route)||typeof t.slug!=='string'||!/^[a-z0-9-]+$/.test(t.slug))throw Error('Invalid resource.');
  const url=new URL(resource&&t.embed?'/resources/'+t.slug+'/':t.route,config.origin);
  const [source,medium]=channels[o.channel];
  for(const [k,v] of Object.entries({utm_source:source,utm_medium:medium,utm_campaign:o.campaign,utm_content:t.slug,utm_term:o.partnerLabel,partner_id:o.partnerId}))if(v)url.searchParams.set(k,v);
  if(resource&&t.embed){url.searchParams.set('layout',o.layout);url.searchParams.set('action',o.action);}
  return url.href;
}
const leads={
  owner:'Make your next funding conversation more useful by preparing the numbers and questions first.',
  broker:'Give prospects a useful starting point before asking them for documents or an application.',
  consultant:'Help clients turn a financing question into a structured, practical next step.',
  publisher:'Give readers an interactive companion resource instead of another generic list of tips.'
};
const benefit={
  'cash-gap':'Test cash flow assumptions and see where a reserve shortfall could emerge.',
  'document-checklist':'Organize available and missing documents before a funding conversation.',
  'workflow-builder':'Build a repeatable workflow with practical AI prompts and verification steps.',
  'tool-roi':'Compare subscription cost with measured time savings using your own inputs.',
  'data-safety':'Review financial-data handling questions before sharing sensitive information.',
  'financing-explorer':'Explore financing structures and prepare better questions for a provider.'
};
export const placement={
  blog:'Embed on a relevant article using the existing permitted Wix iframe policy, or link a thumbnail near the relevant section.',
  group:'Post a tailored discussion caption with the existing thumbnail hyperlinked to the tool. Use a direct link if linked images are unavailable.',
  newsletter:'Use the subject and body copy in your existing newsletter. Link the graphic to the tracked resource; avoid iframe embeds in email.',
  linkedin:'Use the caption and selected image. Put the direct tracked URL in the post or first comment as appropriate; do not make unverified claims.',
  youtube:'Place the tracked resource URL in the video description. Use the graphic as a companion asset, not a substitute for video artwork.',
  partner:'Send the resource to relevant clients or include a linked card in an existing partner site. Use an existing PCC public ID only if assigned to you.',
  website:'Use linked-image HTML on external sites. Use iframe markup only on domains permitted by the existing frame-ancestors policy.'
};
export function campaignMaterial(t,raw={}){
  const o=optionsFor(raw),link=trackedURL(t,o),asset=assetPath(t,o.format),img=config.origin+asset;
  const title=t.title,why=benefit[t.slug]||t.description,lead=leads[o.audience],verb=t.embed?actionText[o.action]:'Explore the resource',foot='Free, no signup required. Educational resources only; no funding or return guarantees.';
  const subject=t.embed?`${title}: a practical preparation tool`:'Free tools for better funding preparation';
  const copies={
    blog:`${title} — interactive resource\n${why}\n${lead}\n${verb}: ${link}\n${foot}`,
    group:`What are you doing to prepare before a funding conversation?\n\n${lead} ${why}\n\nTry ${title}: ${link}\n\nWhich step tends to slow you down?\n${foot}`,
    newsletter:`Subject: ${subject}\n\n${lead}\n\nThis week: ${title}. ${why}\n\n${verb}: ${link}\n\n${foot}`,
    linkedin:`A better funding conversation starts before the application.\n\n${lead}\n\n${title}: ${why}\n\n${verb} → ${link}\n\n${foot}`,
    youtube:`Companion resource: ${title}\n${why}\n${verb}: ${link}\n${foot}`,
    partner:`Hi, here is a practical resource you can use before our next conversation.\n\n${title}: ${why}\n${lead}\n\n${verb}: ${link}\n\n${foot}`,
    website:`${title}\n${why}\n${verb}: ${link}\n${foot}`
  };
  const card=`<a href="${escapeHTML(link)}" target="_blank" rel="noopener"><img src="${escapeHTML(img)}" alt="${escapeHTML(title)} conceptual illustration" width="1200" style="max-width:100%;height:auto"></a>\n<p>${escapeHTML(why)} <a href="${escapeHTML(link)}">${escapeHTML(verb)}</a></p>\n<p>Conceptual artwork, not a product screenshot. ${escapeHTML(foot)}</p>`;
  const widget=t.embed?iframeHTML(trackedURL(t,o,true),title+' resource',o.height,o.channel)+`\n<a href="${escapeHTML(link)}">${escapeHTML(verb)}</a>`:card;
  return {link,copy:copies[o.channel],card,widget,subject,asset,placement:placement[o.channel],options:o};
}
export function carryCampaign(destination,params){const url=new URL(destination,config.origin);if(url.origin!==config.origin)throw Error('Only same-origin links may carry campaign parameters.');for(const [k,v] of campaign(params))if(!url.searchParams.has(k))url.searchParams.set(k,v);return url.href;}
