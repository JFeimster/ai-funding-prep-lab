import {config} from './config.js';
import {fundingURL,campaign} from './distribution.js';
const next={
  'cash-gap':{title:'Understand the gap before seeking capital',detail:'Reconcile the forecast and compare the downside scenario. A modeled shortfall is not a borrowing recommendation.',cta:'Discuss working capital options',related:'financing-explorer',relatedLabel:'Explore financing structures',article:config.stressTest},
  'document-checklist':{title:'Turn the checklist into a preparation plan',detail:'Collect missing items and confirm requirements with the actual provider before applying.',cta:'Discuss your funding preparation',related:'data-safety',relatedLabel:'Review financial-data handling',article:config.dataRoom},
  'workflow-builder':{title:'Put the workflow into practice',detail:'Test the prompt on non-sensitive sample inputs, verify the results and compare existing tools before buying more.',cta:'Discuss a funding need',related:'tool-roi',relatedLabel:'Evaluate software costs',article:config.prompts,extra:['https://stacklab-beta.vercel.app/','Explore StackLab resources']},
  'tool-roi':{title:'Validate the assumptions before spending',detail:'Use measured time savings and actual subscription costs. Modeled benefits are not guaranteed returns.',cta:'Discuss a capital need',related:'workflow-builder',relatedLabel:'Build a repeatable workflow',article:config.financeApps},
  'data-safety':{title:'Resolve open questions before sharing records',detail:'Review privacy and retention settings and obtain authorization. This checklist is not a compliance certification.',cta:'Discuss funding preparation',related:'document-checklist',relatedLabel:'Prepare your document checklist',article:config.dataRoom},
  'financing-explorer':{title:'Prepare better questions for a provider',detail:'Compare purpose, timing, repayment structures and actual terms. This is not an offer or eligibility decision.',cta:'Discuss possible financing structures',related:'cash-gap',relatedLabel:'Model your cash flow',article:config.article}
};
export function conversionActions(tool,params=new URLSearchParams()){
  const n=next[tool];if(!n)return null;const url=new URL('/'+n.related+'/',config.origin);for(const [k,v] of campaign(params))url.searchParams.set(k,v);
  return {...n,funding:fundingURL(params,tool),relatedURL:url.href};
}
function link(label,url,cls){const a=document.createElement('a');a.textContent=label;a.href=url;if(cls)a.className=cls;return a;}
export function mountConversion(tool,params,result){
  if(!result)return;const n=conversionActions(tool,params);if(!n)return;
  const panel=document.createElement('section');panel.className='panel conversion-panel';panel.id='contextual-next';panel.hidden=true;const title=document.createElement('h3');title.textContent=n.title;const text=document.createElement('p');text.textContent=n.detail;const actions=document.createElement('div');actions.className='conversion-actions';const related=new URL(n.relatedURL);actions.append(link(n.cta,n.funding,'button'),link(n.relatedLabel,related.pathname+related.search),link('Read the related guide',n.article));if(n.extra)actions.append(link(n.extra[1],n.extra[0]));panel.append(title,text,actions);result.after(panel);
  function sync(){panel.hidden=!result.hasAttribute('data-valid-result');}new MutationObserver(sync).observe(result,{attributes:true,attributeFilter:['data-valid-result']});sync();
}
