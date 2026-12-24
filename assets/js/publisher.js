import {campaignMaterial} from './campaign-studio.js';
// Retain the v1.2 public helper contract used by build-time kits and tests.
export function material(t,c){return campaignMaterial(t,{channel:c,format:'master'});}
