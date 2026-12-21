const $=id=>document.getElementById(id);
const choices={pintu:[["Swing","swing"],["Kupu-kupu","kupu"],["Kamar mandi","km"],["Sliding","sliding"],["Lipat","lipat"]],jendela:[["Swing","jswing"],["Jungkit","jungkit"],["Sliding","jsliding"]],partisi:[["Partisi kaca mati","mati"]]};
const n=id=>Number($(id).value), f=x=>Number(x.toFixed(2)).toString();
const kd=k=>k===4?9:7.6, pw=k=>k===4?4.5:3.8, ld=p=>p===6?12:16.4;
function refresh(){let c=$("category").value,m=$("model");m.innerHTML="";choices[c].forEach(([t,v])=>{let o=document.createElement("option");o.textContent=t;o.value=v;m.append(o)});fields()}
function fields(){let m=$("model").value,part=m==="mati",sl=["sliding","jsliding"].includes(m),win=["jswing","jungkit","jsliding"].includes(m);$("profileField").classList.toggle("hidden",part||win);$("fillField").classList.toggle("hidden",part||win);$("countField").classList.toggle("hidden",sl);$("frame").disabled=m==="lipat"}
function line(a,s,l,q){a.push(`${s}: ${f(l)} cm × ${q} pcs`)}
function calc(){
 let m=$("model").value,w=n("width"),h=n("height"),k=n("frame"),p=n("profile"),d=n("count"),fill=$("fill").value;
 if(!(w>0&&h>0)){$("result").textContent="Lebar dan tinggi harus lebih dari 0.";return}
 let a=["AZ ALUMINIUM CALCULATOR — ALFAREZI.ID",`Model: ${$("model").selectedOptions[0].text}`,`Opening: ${f(w)} × ${f(h)} cm`,`Kusen: ${k} inch`,""],ded=kd(k),post=pw(k);
 if(["swing","kupu","km"].includes(m)){
  let two=d===2,head=two?((w-ded-1.5)/2)-ld(p):w-ded-1-ld(p),stile=h-post-1;
  line(a,"Ambang kusen",w-ded,1);line(a,"Tiang kusen",h,2);line(a,"Ambang daun",head,two?4:2);line(a,"Tiang daun",stile,two?4:2);
  a.push("",`Isian: ${fill}`);
  if(fill==="Kaca")a.push(`Ukuran kaca per daun: ${f(head+2)} × ${f(stile-2*p+2)} cm`);
  if(fill==="ACP")a.push(`Potong ACP per daun mengikuti ukuran kaca: ${f(head+2)} × ${f(stile-2*p+2)} cm; lembar ACP 122 × 244 cm.`);
  if(fill==="Spandrel")a.push("Spandrel lebar 7,8 cm, panjang batang 600 cm. Jumlah batang perlu validasi tinggi bidang isian aktual.");
  if(![1,2].includes(d))a.push("PERHATIAN: rumus pintu swing baru disiapkan untuk 1 atau 2 daun.");
 }else if(m==="sliding"){
  let head=(w+ded)/2-ld(p);line(a,"Ambang kusen",w-ded,1);line(a,"Tiang kusen",h,2);line(a,"Ambang daun",head,4);line(a,"Tiang daun sliding",h-1.8,4);a.push("Catatan: ukuran kaca sliding perlu validasi detail profil.");
 }else if(m==="lipat"){
  if(k!==4)a.push("Pintu lipat wajib menggunakan kusen 4 inch.");
  else if(d<2||d>5)a.push("Jumlah daun lipat harus 2 sampai 5.");
  else{let fh=w-9,total=fh-1,base=total/d,extra=6/d,small=base-6+extra,large=base+extra,stile=h-4.5-1.5;
   line(a,"Ambang kusen",fh,1);line(a,"Tiang kusen",h,2);line(a,"Ambang daun besar",large-ld(p),(d-1)*2);line(a,"Ambang daun kecil",small-ld(p),2);line(a,"Tiang daun",stile,d*2);line(a,"Profil tiang stoper",stile,d);
   a.push("",`Lebar daun besar sebelum pengurangan profil: ${f(large)} cm`,`Lebar daun kecil sebelum pengurangan profil: ${f(small)} cm`,"Cocokkan pola besar/kecil dengan susunan lipatan lapangan.");
  }
 }else if(["jswing","jungkit"].includes(m)){
  let head=w-ded-1.2,stile=h-ded-1.2;line(a,"Ambang kusen",w-ded,1);line(a,"Tiang kusen",h,2);line(a,"Ambang daun",head,2);line(a,"Tiang daun",stile,2);
  a.push("Profil Casement + Stoper; kaca Riben/Bening.","Aksesori manual: rabuncis, engsel casement, baut, rivet, silent, karet.","Jika jumlah unit lebih dari satu, tambahkan Tutup Rata sesuai kebutuhan.");
 }else if(m==="jsliding"){
  let rail=w-ded-1.2,stop=h-ded,head=rail-2.3,stile=stop-2.5;
  line(a,"Ambang kusen",w-ded,1);line(a,"Tiang kusen",h,2);line(a,"Rel atas",rail,1);line(a,"Rel bawah",rail,1);line(a,"Pentokan",stop,1);line(a,"Ambang atas daun",head,2);line(a,"Ambang bawah daun",head,2);line(a,"Tiang kait",stile,2);line(a,"Tiang polos",stile,2);
  a.push("Kaca Riben/Bening. Aksesori manual: roda, hendel, baut, rivet, silent, karet.");
 }else if(m==="mati"){
  let panels=d,posts=panels+1,each=(w-posts*post)/panels;line(a,"Tiang kusen",h,posts);line(a,"Ambang panel / Profil M",each,panels*2);
  a.push("",`Lebar bidang kaca tiap panel: ${f(each)} cm`,`Tinggi bidang kaca: ${f(h)} cm`,"Tutup M: sisi vertikal mengikuti susunan panel dan arah dinding.","Toleransi kaca: tidak dikurangi.","Susunan Profil M/Tutup M perlu dicocokkan dengan sketsa pemasangan.");
 }
 a.push("","Aksesori belum dihitung otomatis — input manual sesuai kebutuhan.","PENTING: verifikasi hasil dengan contoh yang sudah disetujui sebelum produksi.");
 $("result").textContent=a.join("\n");
}
$("category").addEventListener("change",refresh);$("model").addEventListener("change",fields);$("calculate").addEventListener("click",calc);$("print").addEventListener("click",()=>window.print());
$("reset").addEventListener("click",()=>{$("width").value=90;$("height").value=200;$("frame").value=4;$("profile").value=6;$("count").value=2;$("fill").value="Kaca";$("result").textContent="Hasil akan muncul di sini."});
$("copy").addEventListener("click",async()=>{try{await navigator.clipboard.writeText($("result").textContent);$("copy").textContent="Tersalin";setTimeout(()=>$("copy").textContent="Salin hasil",1200)}catch{$("copy").textContent="Gagal menyalin"}});
refresh();
