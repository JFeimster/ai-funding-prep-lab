import { cashGap, calculate, demoPackage, reportText, type CashInput, type CashOutput } from '../../assets/js/developer-sdk.js';
const input: CashInput = { opening: 30000, reserve: 20000, months: [{inflow:65000,outflow:80000}], receipts:-10, costs:5 };
const output: CashOutput = cashGap(input);
console.log(output.baseline.gap);
console.log(calculate('workflow-builder',{workflow:'forecast',mode:'existing'}).prompt);
console.log(reportText(demoPackage(),true));
