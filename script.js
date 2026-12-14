
"use strict";
var $=function(id){return document.getElementById(id)};
var KEY="tousi142",rows=[],sortKey=null,sortAsc=true;
var SAMPLE=[
["Sunny 2-bed near High Park","Toronto, ON","$2,450/mo","2 bed"],
["Downtown condo, CN Tower view","Toronto, ON","$2,895/mo","1 bed"],
["Basement suite near UBC","Vancouver, BC","$1,750/mo","1 bed"],
["Mountain-view townhouse","Calgary, AB","$2,100/mo","3 bed"],
["Old Montreal loft","Montreal, QC","$1,980/mo","2 bed"],
["Family home near schools","Ottawa, ON","$2,650/mo","4 bed"],
["Student room near university","Waterloo, ON","$950/mo","1 bed"],
["Harbourfront apartment","Halifax, NS","$1,820/mo","2 bed"],
["Prairie bungalow with garage","Winnipeg, MB","$1,640/mo","3 bed"],
["Ski-town chalet rental","Whistler, BC","$3,900/mo","4 bed"]];
function sampleHtml(){return '<div class="results">\n'+SAMPLE.map(function(s){
 return '  <div class="listing">\n    <h3 class="title">'+s[0]+'</h3>\n    <span class="city">'+s[1]
 +'</span>\n    <span class="price">'+s[2]+'</span>\n    <span class="beds">'+s[3]+'</span>\n  </div>'}).join("\n")+"\n</div>"}
function esc(s){return String(s).replace(/[&<>"']/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]})}
function parsePrice(t){if(!t)return null;var m=String(t).replace(/,/g,"").match(/(\d+(?:\.\d+)?)/);
 return m?parseFloat(m[1]):null}
function fieldText(item,sel){if(!sel)return"";try{var el=item.querySelector(sel);
 return el?el.textContent.replace(/\s+/g," ").trim():""}catch(e){return""}}
function extract(html,sels){if(!html||!html.trim())return{error:"Paste some HTML first, or load the sample listings."};
 if(html.indexOf("<")<0)return{error:"That does not look like HTML (no tags found)."};
 var doc;try{doc=new DOMParser().parseFromString(html,"text/html")}catch(e){return{error:"Could not parse that HTML."}}
 var items;try{items=doc.querySelectorAll(sels.item)}catch(e){return{error:"Invalid item selector: "+sels.item}}
 if(!items||!items.length)return{error:"No elements match the item selector “"+sels.item+"”. Check the class name in your HTML."};
 var out=[];
 Array.prototype.forEach.call(items,function(it){
  var priceTxt=fieldText(it,sels.price);
  out.push({title:fieldText(it,sels.title)||"(no title)",city:fieldText(it,sels.city),
   priceText:priceTxt,price:parsePrice(priceTxt),beds:fieldText(it,sels.beds)})});
 return{rows:out}}
function toCsv(list){function q(v){v=v===null||v===undefined?"":String(v);
  return /[",\n]/.test(v)?'"'+v.replace(/"/g,'""')+'"':v}
 return "title,city,price_cad,price_text,beds\n"+list.map(function(r){
  return[q(r.title),q(r.city),q(r.price),q(r.priceText),q(r.beds)].join(",")}).join("\n")}
function stats(list){var prices=list.map(function(r){return r.price}).filter(function(p){return p!==null});
 var cities={};list.forEach(function(r){if(r.city)cities[r.city]=1});
 return{count:list.length,avg:prices.length?Math.round(prices.reduce(function(a,b){return a+b},0)/prices.length):null,
  min:prices.length?Math.min.apply(null,prices):null,cities:Object.keys(cities).length}}
function msg(t,cls){var m=$("msg");m.textContent=t;m.className="msg "+(cls||"")}
function visible(){var f=$("filterCity").value.trim().toLowerCase();
 var list=rows.filter(function(r){return!f||r.city.toLowerCase().indexOf(f)>=0});
 if(sortKey)list=list.slice().sort(function(a,b){var x=a[sortKey],y=b[sortKey];
  if(x===null)return 1;if(y===null)return-1;
  return (typeof x==="number"?x-y:String(x).localeCompare(String(y)))*(sortAsc?1:-1)});
 return list}
function money(n){return n===null?"—":"$"+n.toLocaleString("en-CA")}
function render(){var list=visible(),s=stats(list);
 $("stCount").textContent=s.count;$("stAvg").textContent=money(s.avg);
 $("stMin").textContent=money(s.min);$("stCities").textContent=s.cities;
 $("csvBtn").disabled=!list.length;$("jsonBtn").disabled=!list.length;
 if(!rows.length){$("tableWrap").innerHTML='<div class="empty">Nothing extracted yet.<br>Load the sample listings and press “Extract listings”.</div>';return}
 if(!list.length){$("tableWrap").innerHTML='<div class="empty">No listings match the city filter. Clear it to see all '+rows.length+'.</div>';return}
 $("tableWrap").innerHTML="<table><tr>"
 +[["title","Title"],["city","City"],["price","Price (CAD)"],["beds","Beds"]].map(function(c){
   return '<th data-sort="'+c[0]+'">'+c[1]+(sortKey===c[0]?(sortAsc?" <svg width='10' height='10' viewBox='0 0 24 24' fill='currentColor' aria-hidden='true' style='vertical-align:-1px'><path d='M12 5l9 14H3z'/></svg>":" <svg width='10' height='10' viewBox='0 0 24 24' fill='currentColor' aria-hidden='true' style='vertical-align:-1px'><path d='M12 19L3 5h18z'/></svg>"):"")+"</th>"}).join("")
 +"</tr>"+list.map(function(r){return"<tr><td>"+esc(r.title)+"</td><td>"+esc(r.city)+"</td><td>"
  +(r.price!==null?money(r.price):esc(r.priceText||"—"))+"</td><td>"+esc(r.beds)+"</td></tr>"}).join("")+"</table>"}
function download(name,content,type){var a=document.createElement("a");
 a.href=URL.createObjectURL(new Blob([content],{type:type}));a.download=name;a.click();
 setTimeout(function(){URL.revokeObjectURL(a.href)},600)}
$("sampleBtn").addEventListener("click",function(){$("htmlIn").value=sampleHtml();
 msg("Sample (fictional) Canada listings loaded. Now press Extract.","good")});
$("clearBtn").addEventListener("click",function(){$("htmlIn").value="";msg("","")});
$("scrapeBtn").addEventListener("click",function(){
 var res=extract($("htmlIn").value,{item:$("selItem").value.trim(),title:$("selTitle").value.trim(),
  city:$("selCity").value.trim(),price:$("selPrice").value.trim(),beds:$("selBeds").value.trim()});
 if(res.error){msg(res.error,"bad");return}
 rows=res.rows;sortKey=null;
 try{localStorage.setItem(KEY,JSON.stringify(rows))}catch(e){}
 render();msg("Extracted "+rows.length+" listing(s) locally from the pasted HTML. No website was fetched.","good")});
$("filterCity").addEventListener("input",render);
$("tableWrap").addEventListener("click",function(ev){var th=ev.target&&ev.target.closest?ev.target.closest("[data-sort]"):null;
 if(!th)return;var k=th.getAttribute("data-sort");
 if(sortKey===k)sortAsc=!sortAsc;else{sortKey=k;sortAsc=true}render()});
$("csvBtn").addEventListener("click",function(){download("canada-listings.csv",toCsv(visible()),"text/csv")});
$("jsonBtn").addEventListener("click",function(){download("canada-listings.json",JSON.stringify(visible(),null,2),"application/json")});
try{rows=JSON.parse(localStorage.getItem(KEY)||"[]")}catch(e){rows=[]}
if(!Array.isArray(rows))rows=[];render();
window.APP={extract:extract,parsePrice:parsePrice,toCsv:toCsv,stats:stats,sampleHtml:sampleHtml,
 getRows:function(){return rows}};
