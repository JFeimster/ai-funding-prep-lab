import {toolIds,demoPackage,calculate,packageJSON,parsePackage,reportText,embedSnippet} from '../../assets/js/developer-sdk.js';
const pkg=demoPackage();
for(const tool of toolIds)console.log(tool,JSON.stringify(calculate(tool,pkg.steps[tool]),null,2));
console.log(reportText(parsePackage(packageJSON(pkg)),true));
console.log(embedSnippet('cash-gap','blog',1400).html);
