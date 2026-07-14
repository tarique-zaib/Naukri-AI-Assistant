export class CsvService{
 static export(rows:any[]){
   const header=["Title","Company","Location","Experience","URL"];
   const csv=[header.join(",")];
   rows.forEach(r=>csv.push([r.title,r.company,r.location,r.experience,r.url].map(v=>`"${String(v).replaceAll('"','""')}"`).join(",")));
   const blob=new Blob([csv.join("\n")],{type:"text/csv"});
   const a=document.createElement("a");
   a.href=URL.createObjectURL(blob);
   a.download="jobs.csv";
   a.click();
 }
}
