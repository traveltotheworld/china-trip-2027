
const $=s=>document.querySelector(s);
async function getJSON(path){
 const online=window.ChinaTripDB ? await window.ChinaTripDB.readPath(path) : null;
 if(online!==null)return online;
 const r=await fetch(path,{cache:"no-store"});
 if(!r.ok)throw new Error(path);
 return r.json();
}
function getMemberId(){const raw=(new URLSearchParams(location.search).get("id")||localStorage.getItem("trip_member")||"septino").toLowerCase();return raw==="rico"?"rikko":raw}
function keepId(link){const id=getMemberId();if(link.includes("?"))return link+"&id="+id;return link+"?id="+id}
function wireMenuBack(){
 document.querySelectorAll(".back").forEach(a=>{
  if(location.pathname.endsWith("/index.html")||location.pathname==="/"||a.dataset.keepHistoryBack) return;
  a.href=keepId("index.html?menu=open");
  a.removeAttribute("data-keep-history");
 });
}
wireMenuBack();
async function initHome(){
 const [members,trip]=await Promise.all([getJSON("data/members.json"),getJSON("data/trip.json")]);
 const id=getMemberId();const m=members.find(x=>x.id===id)||members[0];localStorage.setItem("trip_member",m.id);
 $("#travelerName").textContent=m.name;$("#travelerInitial").textContent=m.name[0].toUpperCase();
 $("#travelerEmail").textContent=m.email||"Email not set";
 const tripDate=m.flightGroup==="group-a"?"03–14 MARCH 2027":"06–14 MARCH 2027";
 const heroTripDate=$("#heroTripDate");
 if(heroTripDate) heroTripDate.textContent=tripDate;
 const memberNumber=$("#memberNumber");
 if(memberNumber) memberNumber.textContent=String(m.member).padStart(2,"0")+" / "+String(members.length).padStart(2,"0");
 if($("#personalName")) $("#personalName").textContent=m.name||"Not set";
 const wa=String(m.whatsapp||"").replace(/\D/g,"");
 const waText=m.whatsapp||"Not set";
 if($("#personalWhatsapp")) $("#personalWhatsapp").textContent=waText;
 if($("#personalWhatsapp")){if(wa){$("#personalWhatsapp").href="https://wa.me/"+wa}else{$("#personalWhatsapp").removeAttribute("href")}}
 if($("#personalEmail")) $("#personalEmail").textContent=m.email||"Not set";
 if($("#personalEmail")){if(m.email){$("#personalEmail").href="mailto:"+m.email}else{$("#personalEmail").removeAttribute("href")}}
 document.title=m.name+" — "+trip.title;
 document.querySelectorAll("[data-page]").forEach(a=>a.href=keepId(a.getAttribute("data-page")));

 const menuButton=$("#travelMenuButton");
 const travelMenu=$("#travelMenuSection");
 if(menuButton&&travelMenu){
  menuButton.onclick=()=>{
   const willOpen=travelMenu.hidden;
   travelMenu.hidden=!willOpen;
   menuButton.setAttribute("aria-expanded",String(willOpen));
   menuButton.classList.toggle("is-open",willOpen);
   if(willOpen){
    requestAnimationFrame(()=>travelMenu.scrollIntoView({behavior:"smooth",block:"start"}));
   }
  };
  const menuOpen=new URLSearchParams(location.search).get("menu")==="open";
  if(menuOpen){
   travelMenu.hidden=false;
   menuButton.setAttribute("aria-expanded","true");
   menuButton.classList.add("is-open");
  }
 }

}

const ITINERARY_LOCATION_RULES=[
 ["Shanghai Pudong Airport","上海浦东国际机场"],
 ["Shanghai Hongqiao Railway Station","上海虹桥站"],
 ["Wuxi Railway Station","无锡站"],
 ["Wuxi Yishang","无锡怡尚酒店（三阳广场火车站店）"],
 ["Huishan Ancient Town","无锡惠山古镇"],
 ["Nanchan Temple","无锡南禅寺"],
 ["Nanchang Street","无锡南长街"],
 ["Qingming Bridge","无锡清名桥"],
 ["Yuan Tou Zhu","无锡鼋头渚"],
 ["Tai Hu","无锡太湖"],
 ["Ling Shan Grand Buddha","无锡灵山大佛"],
 ["Nian Hua Bay","无锡拈花湾"],
 ["Three Kingdom","无锡三国城"],
 ["Haiyue Mingting Hotel","海玥名庭酒店（上海南站锦江乐园地铁站店）"],
 ["Yilong Anyue Hotel","艺龙安悦酒店（上海顾唐路地铁站店）"],
 ["Shanghai Wild Animal Park","上海野生动物园"],
 ["Yuyuan Garden","上海豫园"],
 ["Chenghuangmiao","上海城隍庙"],
 ["Shanghai Romance Park","上海千古情景区"],
 ["Nanjing Road Pedestrian Street","上海南京路步行街"],
 ["Jing'an Temple","上海静安寺"],
 ["Wukang Road","上海武康路"],
 ["Xintiandi","上海新天地"],
 ["Tianzifang","上海田子坊"],
 ["East Fuxing Road Pier","上海复兴东路轮渡站"],
 ["Dongchang Road Pier","上海东昌路轮渡站"],
 ["Shanghai Disneyland","上海迪士尼度假区"],
 ["Suzhou Station","苏州站"],
 ["Hanshan Temple","苏州寒山寺"],
 ["Qilishantang Street","苏州七里山塘街"],
 ["Tiger Hill Pagoda","苏州虎丘风景区"],
 ["Lion Grove Garden","苏州狮子林"],
 ["Humble Administrator Garden","苏州拙政园"],
 ["Pingjiang Road","苏州平江路"],
 ["Hangzhou West Railway Station","杭州西站"],
 ["Hangzhou Yi Apartment","杭州仟茉公寓（浙大紫金港店）"],
 ["Song Dynasty Town","杭州宋城景区"],
 ["Lingyin Temple","杭州灵隐寺"],
 ["Feilai Feng","杭州飞来峰"],
 ["West Lake","杭州西湖风景名胜区"],
 ["Wulin Road Night Market","杭州武林夜市"],
 ["Batam Centre","Batam Centre Ferry Terminal"],
 ["Tanah Merah","Tanah Merah Ferry Terminal Singapore"],
 ["HarbourFront","HarbourFront Centre Singapore"],
 ["Changi Airport Terminal 3","Singapore Changi Airport Terminal 3"],
 ["Changi Airport","Singapore Changi Airport"],
 ["Shanghai Pudong Airport","Shanghai Pudong International Airport"],
 ["Shanghai Hongqiao Railway Station","Shanghai Hongqiao Railway Station"],
 ["Hongqiao Railway Station","Shanghai Hongqiao Railway Station"],
 ["Shangrao Railway Station","Shangrao Railway Station"],
 ["Wangxiangu Zhonglou Homestay","Wangxiangu Zhonglou Homestay"],
 ["Wangxian Valley","Wangxian Valley Scenic Area"],
 ["Sijing Night Market","Sijing Night Market Shanghai"],
 ["Jinshan North Station","Jinshan North Railway Station"],
 ["LEGOLAND Shanghai","LEGOLAND Shanghai Resort"],
 ["Shanghai Wild Animal Park","上海野生动物园"],
 ["Haiyue Mingting Hotel","海玥名庭酒店（上海南站锦江乐园地铁站店）"],
 ["Yilong Anyue Hotel","艺龙安悦酒店（上海顾唐路地铁站店）"],
 ["Wuxi Yishang","无锡怡尚酒店（三阳广场火车站店）"],
 ["Jian Home Apartment","Jian Home Serviced Apartment Shanghai"],
 ["Jing'an Temple","Jing'an Temple Shanghai"],
 ["Wukang Road","Wukang Road Shanghai"],
 ["Xintiandi","Xintiandi Shanghai"],
 ["Tianzifang","Tianzifang Shanghai"],
 ["The Bund","The Bund Shanghai"],
 ["Lujiazui","Lujiazui Shanghai"],
 ["Oriental Pearl Tower","Oriental Pearl Tower Shanghai"],
 ["Yuyuan Garden","Yuyuan Garden Shanghai"],
 ["Chenghuangmiao No.1 Shopping Center","Chenghuangmiao No.1 Shopping Center Shanghai"],
 ["Chenghuangmiao","Shanghai City God Temple"],
 ["Nanjing Road Pedestrian Street","Nanjing Road Pedestrian Street Shanghai"],
 ["Nanjing Road","Nanjing Road Pedestrian Street Shanghai"],
 ["Shanghai Romance Park","Shanghai Romance Park"],
 ["Zhujiajiao Ancient Town","Zhujiajiao Ancient Town Shanghai"],
 ["Zhujiajiao","Zhujiajiao Ancient Town Shanghai"],
 ["Suzhou South Railway Station","Suzhou South Railway Station"],
 ["Suzhou Railway Station","Suzhou Railway Station"],
 ["Suzhou Station","Suzhou Railway Station"],
 ["Madison Hotel Suzhou Railway Station","Madison Hotel Suzhou Railway Station"],
 ["Tiger Hill Pagoda","Tiger Hill Suzhou"],
 ["Tiger Hill","Tiger Hill Suzhou"],
 ["Lion Grove Garden","Lion Grove Garden Suzhou"],
 ["Pingjiang Road","Pingjiang Road Suzhou"],
 ["Humble Administrator's Garden","Humble Administrator's Garden Suzhou"],
 ["Hanshan Temple","Hanshan Temple Suzhou"],
 ["Qili Shantang Street","Shantang Street Suzhou"],
 ["Shantang Street","Shantang Street Suzhou"],
 ["Hangzhou West Railway Station","Hangzhou West Railway Station"],
 ["Lingyin Temple","Lingyin Temple Hangzhou"],
 ["Feilai Feng","Feilai Peak Hangzhou"],
 ["West Lake","West Lake Hangzhou"],
 ["Qinghefang","Qinghefang Ancient Street Hangzhou"],
 ["Hefang Street","Hefang Street Hangzhou"],
 ["Wulin Road Night Market","Wulin Road Night Market Hangzhou"],
 ["Xixi Wetland","Xixi National Wetland Park Hangzhou"],
 ["Song Dynasty Town","Songcheng Hangzhou"],
 ["Hangzhou Xiaoshan International Airport","Hangzhou Xiaoshan International Airport"],
 ["Hotel Hangzhou","Hangzhou"]
];

function itineraryMapQuery(activity){
 if(!activity)return null;
 const text=String(activity);
 const parts=text.split(/\\s*(?:→| - )\\s*/).filter(Boolean);
 const destination=parts.length>1 ? parts[parts.length-1].trim() : text;
 const candidates=[destination,text];
 for(const candidate of candidates){
  const lower=candidate.toLowerCase();
  for(const [keyword,query] of ITINERARY_LOCATION_RULES){
   if(lower.includes(keyword.toLowerCase())) return query;
  }
 }
 return null;
}

function itineraryLocation(activity){
 if(!activity)return null;
 const lower=activity.toLowerCase();

 // Map links are not shown for flights
 const isFlight=
   lower.includes("singapore airlines") ||
   lower.includes("pesawat") ||
   (lower.includes("airport") && lower.includes(" → ") &&
    (lower.includes("singapore → shanghai") ||
     lower.includes("hangzhou xiaoshan international airport → singapore")));

 if(isFlight)return null;

 // Ambil lokasi tujuan pada rute, atau lokasi yang disebut dalam activities
 const destination=activity.includes("→")
   ? activity.split("→").pop().trim()
   : activity;

 for(const [keyword,query] of ITINERARY_LOCATION_RULES){
   if(destination.toLowerCase().includes(keyword.toLowerCase()) ||
      activity.toLowerCase().includes(keyword.toLowerCase())){
     return query;
   }
 }
 return null;
}

function itineraryCacheKey(id){return "china_trip_itinerary_offline:"+String(id||"").toLowerCase()}
function saveOfflineItinerary(id,payload){try{localStorage.setItem(itineraryCacheKey(id),JSON.stringify({savedAt:new Date().toISOString(),payload}))}catch(e){console.warn("Offline itinerary cache failed",e)}}
function readOfflineItinerary(id){try{const x=JSON.parse(localStorage.getItem(itineraryCacheKey(id))||"null");return x?.payload||null}catch(e){return null}}
async function loadItineraryForMember(me){
 const isSeptinoGroup=me?.itineraryGroup==="septino-lina-raelyn";
 const earlyFile=isSeptinoGroup
   ? "data/itinerary-septino-lina-raelyn.json"
   : "data/itinerary-group-b-early.json";
 const loadFresh=async(path)=>{
  const response=await fetch(`${path}?v=93`,{cache:"reload"});
  if(!response.ok)throw new Error(`Unable to load ${path}`);
  return response.json();
 };
 try{
  // Always load the deployed JSON files directly. Do not use the connected database
  // path cache here, because it may still contain the previous Group B itinerary.
  const earlyData=await loadFresh(earlyFile);
  const commonData=isSeptinoGroup ? {days:[]} : await loadFresh("data/itinerary-common.json");
  let commonDays=[...(commonData.days||[])];
  const memberId=String(me?.id||"").toLowerCase();
  if(!isSeptinoGroup && ["devia","rikko","riko"].includes(memberId)){
   const special=await loadFresh("data/itinerary-devia-rikko-mar09.json");
   const specialDay=(special.days||[]).find(day=>day.date==="2027-03-09");
   if(specialDay){
    commonDays=commonDays.map(day=>day.date==="2027-03-09" ? specialDay : day);
   }
  }
  const days=[...(earlyData.days||[]),...commonDays]
   .sort((a,b)=>(a.date||"").localeCompare(b.date||""));
  const payload={groupId:me?.itineraryGroup||me?.id,days};
  saveOfflineItinerary(me?.id,payload);
  return {days,offline:false};
 }catch(err){
  const cached=readOfflineItinerary(me?.id);
  if(cached?.days?.length)return {days:cached.days,offline:true};
  throw err;
 }
}

function englishDayLabel(day, index){
 const raw=String(day.label||day.date||"");
 const map={Senin:"Monday",Selasa:"Tuesday",Rabu:"Wednesday",Kamis:"Thursday",Jumat:"Friday",Sabtu:"Saturday",Minggu:"Sunday"};
 let out=raw;
 Object.entries(map).forEach(([id,en])=>{out=out.replace(new RegExp("^"+id+"\\b", "i"),en);});
 return out || `Day ${index+1}`;
}
async function renderItinerary(){
 const members=await getJSON("data/members.json");
 const me=members.find(x=>x.id===getMemberId())||members[0];
 const loaded=await loadItineraryForMember(me);
 const days=loaded.days;

 $("#content").innerHTML=`
   ${loaded.offline ? '<div class="offline-notice">📴 Offline mode — showing the latest itinerary saved on this device.</div>' : ''}
   <div class="itinerary-toolbar">
     <button class="itinerary-toggle-all" type="button" data-itinerary-action="expand-all">Expand all days</button>
     <button class="itinerary-toggle-all secondary" type="button" data-itinerary-action="collapse-all">Collapse all days</button>
   </div>
   <div class="itinerary-table-list">
     ${days.map((day,dayIndex)=>`
       <section class="itinerary-table-card ${dayIndex===0 ? "is-open" : "is-collapsed"}" data-day-card>
         <button class="itinerary-day-header" type="button" data-day-toggle aria-expanded="${dayIndex===0 ? "true" : "false"}">
           <span class="itinerary-day-title">
             <span class="eyebrow">Day ${dayIndex+1}</span>
             <span class="itinerary-day-name">${englishDayLabel(day,dayIndex)}</span>
           </span>
           <span class="itinerary-day-meta">
             <span class="activity-count">${(day.items||[]).length} activities</span>
             <span class="itinerary-chevron" aria-hidden="true">⌄</span>
           </span>
         </button>

         <div class="itinerary-day-body" data-day-body>
           <div class="itinerary-table-wrap">
             <table class="itinerary-table">
               <thead>
                 <tr>
                   <th>Time</th>
                   <th>Activity</th>
                   <th>Action</th>
                 </tr>
               </thead>
               <tbody>
                 ${(day.items||[]).map(item=>`
                   <tr>
                     <td data-label="Time">
                       <span class="time-pill">${item.from}</span>
                       <span class="time-arrow">→</span>
                       <span class="time-pill">${item.to}</span>
                     </td>
                     <td data-label="Activity">
                       <div class="activity-text">${item.activity}</div>
                     </td>
                     <td data-label="Action">
                       ${item.baiduMap===true
                         ? `<a class="map-btn navigate-btn compact-map-btn"
                                href="${item.route ? baiduDirectionLink(item.route) : baiduLink(item.baiduQueryZh||item.activity,item.baiduQueryRegionZh||"中国")}"
                                data-baidu-query="${item.baiduQueryZh||item.activity}"
                                data-baidu-origin="${item.route?.originZh||''}"
                                data-baidu-destination="${item.route?.destinationZh||''}"
                                data-baidu-origin-coord="${item.route?.originCoord ? `${item.route.originCoord.lat},${item.route.originCoord.lng}` : ''}"
                                data-baidu-destination-coord="${item.route?.destinationCoord ? `${item.route.destinationCoord.lat},${item.route.destinationCoord.lng}` : ''}"
                                data-baidu-origin-region="${item.route?.originRegionZh||''}"
                                data-baidu-destination-region="${item.route?.destinationRegionZh||''}"
                                data-baidu-region="${item.route?.regionZh||item.baiduQueryRegionZh||'中国'}"
                                data-baidu-mode="${item.route?.mode||'transit'}"
                                target="_blank"
                                rel="noopener"
                                aria-label="Open this itinerary location in Baidu Maps">🧭 Baidu Maps</a>`
                         : `<span class="no-action">—</span>`}
                     </td>
                   </tr>
                 `).join("")}
               </tbody>
             </table>
           </div>
         </div>
       </section>
     `).join("")}
   </div>`;

 document.removeEventListener("click",openBaiduMapApp);
 document.addEventListener("click",openBaiduMapApp);

 document.querySelectorAll("[data-day-toggle]").forEach(btn=>{
   btn.addEventListener("click",()=>{
     const card=btn.closest("[data-day-card]");
     const open=card.classList.toggle("is-open");
     card.classList.toggle("is-collapsed",!open);
     btn.setAttribute("aria-expanded",String(open));
   });
 });

 document.querySelector('[data-itinerary-action="expand-all"]')?.addEventListener("click",()=>{
   document.querySelectorAll("[data-day-card]").forEach(card=>{
     card.classList.add("is-open");
     card.classList.remove("is-collapsed");
     card.querySelector("[data-day-toggle]")?.setAttribute("aria-expanded","true");
   });
 });

 document.querySelector('[data-itinerary-action="collapse-all"]')?.addEventListener("click",()=>{
   document.querySelectorAll("[data-day-card]").forEach(card=>{
     card.classList.remove("is-open");
     card.classList.add("is-collapsed");
     card.querySelector("[data-day-toggle]")?.setAttribute("aria-expanded","false");
   });
 });
}
async function renderFlights(){
 const [members,data,bookingRefs]=await Promise.all([
  getJSON("data/members.json"),
  getJSON("data/flights.json"),
  fetch("data/booking-references.json",{cache:"no-store"}).then(r=>r.ok?r.json():{}).catch(()=>({}))
 ]);
 members.forEach(x=>{if(x.id==="rico")x.id="rikko"});
 const me=members.find(x=>x.id===getMemberId())||members[0];
 const refOverride=bookingRefs?.[me.id]||bookingRefs?.rico||{};
 const grp=data.groups.find(g=>g.id===me.flightGroup);

 if(!grp){
  $("#content").innerHTML="<div class='card'>No flight data available.</div>";
  return;
 }

 function flightCard(flight){
  const seat=flight.seats?.[me.id]||"Not set";
  const baggage=flight.baggage||{};
  return `
  <section class="boarding-pass flight-card ${flight.airline==="Xiamen Airlines" ? "boarding-pass-xiamen" : (flight.airline==="Singapore Airlines" ? "boarding-pass-singapore" : "boarding-pass-spring")}">
   <div class="bp-top">
    <div class="airline-mark">
     <div class="airline-logo">✦</div>
     <div>
      <span class="eyebrow light">${flight.type||"Flight"}</span>
      <h2>${flight.airline} · ${flight.flight}</h2>
     </div>
    </div>
    <div class="aircraft-tag">${flight.aircraft||"Aircraft not set"}</div>
   </div>

   <div class="bp-route">
    <div class="airport-block">
     <strong>${flight.departure.code}</strong>
     <span>${flight.departure.time}</span>
     <small>${flight.departure.airport}</small>
     <em>${flight.departure.terminal||""}</em>
    </div>
    <div class="flight-line"><span></span><b>✈</b><span></span></div>
    <div class="airport-block right">
     <strong>${flight.arrival.code}</strong>
     <span>${flight.arrival.time}</span>
     <small>${flight.arrival.airport}</small>
     <em>${flight.arrival.terminal||""}</em>
    </div>
   </div>

   <div class="bp-date">${flight.date||""}</div>

   <div class="bp-grid">
    <div class="bp-info"><small>Passenger</small><strong>${me.name}</strong></div>
    <div class="bp-info"><small>Seat</small><strong>${seat}</strong></div>
    <div class="bp-info"><small>${flight.airline} Booking Reference</small><strong>${flight.airline==="Xiamen Airlines"?(me.xiamenBookingReference||refOverride.xiamen||flight.referenceCode||"Not set"):(me.bookingReference||refOverride.spring||flight.referenceCode||"Not set")}</strong></div>
    <div class="bp-info"><small>Flight</small><strong>${flight.flight}</strong></div>
   </div>

   <div class="bp-divider"><span></span><b>••••••••••••••••••••••</b><span></span></div>

   <div class="bp-bottom">
    <div class="passenger-avatar">${me.name.slice(0,2).toUpperCase()}</div>
    <div class="baggage-list">
     <div><span>Personal Item</span><strong>${baggage.personalItem||"Not set"}</strong></div>
     <div><span>Cabin Baggage</span><strong>${baggage.cabin||"Not set"}</strong></div>
     <div><span>Checked Baggage</span><strong>${baggage.checked||"Not set"}</strong></div>
    </div>
   </div>
  </section>`;
 }

 $("#content").innerHTML=`
  <div class="flight-list">
   ${flightCard(grp.outbound)}
   ${flightCard(grp.return)}
  </div>
  <section class="section-note">
   <span class="eyebrow">Travel note</span>
   <p class="lead">This is a trip summary and not an official airline boarding pass.</p>
  </section>`;
}
async function renderHotel(){
 const [hotels,roomData,members]=await Promise.all([
  fetch("data/hotels.json?v=91",{cache:"no-store"}).then(response=>{
   if(!response.ok) throw new Error("Unable to load the updated hotel list");
   return response.json();
  }),
  getJSON("data/room-groups.json"),
  getJSON("data/members.json")
 ]);

 const allRooms=(roomData.regions&&roomData.regions[0]&&roomData.regions[0].rooms)||[];
 const ownRooms=[{room:"Room 1",members:["Septino","Lina","Raelyn Xenaria Jayanthi"]}];
 const currentMember=members.find(member=>member.id===getMemberId())||members[0];
 const isSeptinoGroup=currentMember?.itineraryGroup==="septino-lina-raelyn";
 const visibleHotels=hotels.filter(hotel=>isSeptinoGroup || hotel.city!=="Wuxi");

 $("#content").innerHTML=visibleHotels.map(hotel=>{
  const rooms=hotel.city==="Wuxi" ? ownRooms : allRooms;
  const displayDates=(!isSeptinoGroup && hotel.city==="Shanghai") ? "07–10 Mar 2027" : hotel.dates;
  return `
  <section class="hotel-city-card">
   <div class="hotel-city-head">
    <div class="hotel-city-copy">
     <span class="eyebrow">${hotel.city} • ${displayDates||""}</span>
     <h2>${hotel.name}</h2>
     <div class="hotel-address">${hotel.address||""}</div>
    </div>
    <a class="btn hotel-map-btn"
       href="${baiduLink(hotel.mapsQuery||hotel.name,hotel.mapsRegion||hotel.city)}"
       target="_blank"
       rel="noopener">
     Open Baidu Maps
    </a>
   </div>

   <details class="hotel-room-dropdown">
    <summary>
     <span class="hotel-room-summary-title"><span aria-hidden="true">🛏️</span> Room Assignments</span>
     <span class="hotel-room-summary-meta">${rooms.length} rooms</span>
    </summary>
    <div class="hotel-room-dropdown-content">
     <div class="hotel-room-grid">
      ${rooms.map(room=>`
       <article class="hotel-room-card">
        <strong>${room.room}</strong>
        <span class="room-count">${room.members.length} members</span>
        <ul>${room.members.map(name=>`<li>${name}</li>`).join("")}</ul>
       </article>
      `).join("")}
     </div>
    </div>
   </details>
  </section>`;
 }).join("");
}
async function renderHSR(){
 const [members,data]=await Promise.all([
  getJSON("data/members.json"),
  getJSON("data/hsr.json")
 ]);
 const me=members.find(x=>x.id===getMemberId())||members[0];
 const group=me.flightGroup||"group-b";

 const filtered=data.filter(item=>{
  if(item.group){
   if(Array.isArray(item.group))return item.group.includes(group);
   return item.group===group||item.group==="all";
  }
  const dateText=String(item.date||"").toLowerCase();
  const routeText=String(item.route||"").toLowerCase();
  const earlyTrip=/03\s*mar|04\s*mar/.test(dateText)||routeText.includes("shangrao");
  return group==="group-a" ? true : !earlyTrip;
 });

 if(!filtered.length){
  $("#content").innerHTML="<div class='card'>No HSR schedule is available for this traveller yet.</div>";
  return;
 }

 $("#content").innerHTML=`<div class="travel-timeline hsr-timeline">${filtered.map(x=>`
  <article class="travel-timeline-item">
   <div class="travel-timeline-marker">🚄</div>
   <div class="travel-timeline-card">
    <div class="timeline-card-top">
     <div><span class="eyebrow">${x.date||""}</span><h2>${x.route||""}</h2></div>
     <span class="timeline-date">${x.train||"Not set"}</span>
    </div>
    <div class="hsr-time-row">
     <strong>${x.time||"Time not set"}</strong>
     <span>${x.station||"Station not set"}</span>
    </div>
   </div>
  </article>`).join("")}</div>`;
}
async function renderMembers(){
 const roomData=await getJSON("data/room-groups.json");

 $("#content").innerHTML=roomData.regions.map(region=>`
   <section class="simple-room-region">
     <div class="simple-region-title">
       <span class="eyebrow">Room Assignments</span>
       <h2>${region.name}</h2>
     </div>

     <div class="simple-room-list">
       ${region.rooms.map(room=>`
         <article class="simple-room-card">
           <strong>${room.room}</strong>
           <span>${room.members.join(" - ")}</span>
         </article>
       `).join("")}
     </div>
   </section>
 `).join("");
}
if("serviceWorker" in navigator){
 window.addEventListener("load",async()=>{
   try{
     const reg=await navigator.serviceWorker.register("/sw.js?v=41",{updateViaCache:"none"});
     await reg.update();
   }catch(e){console.warn("Service worker update failed",e);}
 });
}

async function renderTripInfo(){
 const d=await getJSON("data/trip-info.json");
 $("#content").innerHTML=d.map(x=>`<article class="card"><span class="eyebrow">${x.icon} Trip Info</span><h4>${x.title}</h4><ul class="list">${x.items.map(i=>`<li>${i}</li>`).join("")}</ul></article>`).join("");
}


function baiduCoordinateEndpoint(coord,name){
 if(!coord || !Number.isFinite(Number(coord.lat)) || !Number.isFinite(Number(coord.lng))) return name;
 return `name:${name}|latlng:${Number(coord.lat)},${Number(coord.lng)}`;
}

function baiduDirectionLink(route){
 const origin=baiduCoordinateEndpoint(route.originCoord,route.originZh);
 const destination=baiduCoordinateEndpoint(route.destinationCoord,route.destinationZh);
 const params=new URLSearchParams({
  origin,
  destination,
  mode:route.mode||"transit",
  output:"html",
  src:"webapp.chinatrip2027"
 });
 if(route.originCoord || route.destinationCoord) params.set("coord_type","bd09ll");
 if(route.originRegionZh && route.destinationRegionZh && route.originRegionZh!==route.destinationRegionZh){
  params.set("origin_region",route.originRegionZh);
  params.set("destination_region",route.destinationRegionZh);
 } else {
  params.set("region",route.regionZh||route.originRegionZh||"中国");
 }
 return `https://api.map.baidu.com/direction?${params.toString()}`;
}

function baiduLink(query,region){
 const text=String(query||"").trim();
 const params=new URLSearchParams({wd:text,querytype:"s",region:region||"中国"});
 return `https://map.baidu.com/search/${encodeURIComponent(text)}/?${params.toString()}`;
}

function splitBaiduRoute(activity){
 const text=String(activity||"").trim();
 // Only treat an explicitly written A - B activity as a route.
 const match=text.match(/^(.+?)\s+-\s+(.+)$/);
 if(!match) return null;
 return {origin:match[1].trim(),destination:match[2].trim()};
}

function baiduAppLink(activity,originZh,destinationZh,originRegion,destinationRegion,queryRegion,routeMode,originCoordText,destinationCoordText){
 const ua=navigator.userAgent||"";
 const android=/Android/i.test(ua);
 const scheme=android?"bdapp":"baidumap";
 const src=android?"andr.chinatrip2027.webapp":"ios.chinatrip2027.webapp";
 if(originZh && destinationZh){
  const endpoint=(coord,name)=>{
   if(!coord) return name;
   const parts=coord.split(",").map(Number);
   if(parts.length!==2 || !parts.every(Number.isFinite)) return name;
   return `name:${name}|latlng:${parts[0]},${parts[1]}`;
  };
  const params=new URLSearchParams({
   origin:endpoint(originCoordText,originZh),
   destination:endpoint(destinationCoordText,destinationZh),
   mode:routeMode||"transit",
   src
  });
  if(originCoordText || destinationCoordText) params.set("coord_type","bd09ll");
  if(originRegion && destinationRegion && originRegion!==destinationRegion){
   params.set("origin_region",originRegion);
   params.set("destination_region",destinationRegion);
  } else {
   params.set("region",originRegion||destinationRegion||"中国");
  }
  return `${scheme}://map/direction?${params.toString()}`;
 }
 const params=new URLSearchParams({query:String(activity||""),region:queryRegion||"中国",src});
 return `${scheme}://map/place/search?${params.toString()}`;
}

function openBaiduMapApp(event){
 const link=event.target.closest("a[data-baidu-query]");
 if(!link) return;
 const ua=navigator.userAgent||"";
 if(!/Android|iPhone|iPad|iPod/i.test(ua)) return;
 event.preventDefault();
 const activity=link.dataset.baiduQuery||"";
 const fallback=link.href;
 let appOpened=false;
 const onVisibility=()=>{if(document.hidden) appOpened=true;};
 document.addEventListener("visibilitychange",onVisibility);
 // Use Baidu's documented direction URI and pass BOTH explicit endpoints.
 window.location.href=baiduAppLink(activity,link.dataset.baiduOrigin,link.dataset.baiduDestination,
  link.dataset.baiduOriginRegion,link.dataset.baiduDestinationRegion,link.dataset.baiduRegion,link.dataset.baiduMode,
  link.dataset.baiduOriginCoord,link.dataset.baiduDestinationCoord);
 window.setTimeout(()=>{
  document.removeEventListener("visibilitychange",onVisibility);
  if(!appOpened) window.open(fallback,"_blank","noopener");
 },1800);
}
