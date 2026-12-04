(function(){
 var file=location.pathname.split("/").pop()||"index.html";
 var tabs=[["itinerary.html","🗓️","Itinerary"],["flight.html","✈️","Flight"],["hotel.html","🏨","Hotel"],["hsr.html","🚄","Rail"],["trip-info.html","🇨🇳","Info"]];
 if(file==="index.html"||file===""){document.body.classList.add("home");return}
 if(!tabs.some(function(t){return t[0]===file}))return;
 var id=(new URLSearchParams(location.search).get("id")||localStorage.getItem("trip_member")||"septino").toLowerCase();
 var nav=document.createElement("nav");nav.className="tabbar";nav.setAttribute("aria-label","Travel menu");
 nav.innerHTML=tabs.map(function(t){return '<a href="'+t[0]+'?id='+encodeURIComponent(id)+'"'+(t[0]===file?' aria-current="page"':'')+'><span aria-hidden="true">'+t[1]+'</span>'+t[2]+'</a>'}).join("");
 document.body.appendChild(nav);
})();
