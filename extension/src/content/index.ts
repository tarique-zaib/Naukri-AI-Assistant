import {NaukriParser} from "../parsers/NaukriParser";
chrome.runtime.onMessage.addListener((m,_,send)=>{if(m.type!=="SCAN_JOBS")return;send({success:true,jobs:new NaukriParser().parse()});return true;});
