import { StorageService } from "../storage/StorageService";
const kw=document.getElementById("keywords") as HTMLTextAreaElement;
const loc=document.getElementById("locations") as HTMLInputElement;
(async()=>{
 const s=await StorageService.getSettings();
 kw.value=s.keywords.join(", ");
 loc.value=s.locations.join(", ");
})();
document.getElementById("save")!.addEventListener("click",async()=>{
 await StorageService.saveSettings({
   keywords:kw.value.split(",").map(x=>x.trim()).filter(Boolean),
   locations:loc.value.split(",").map(x=>x.trim()).filter(Boolean)
 });
 alert("Settings saved");
});
