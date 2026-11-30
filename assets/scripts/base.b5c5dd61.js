var $=(t,e,n)=>new Promise((o,a)=>{var r=i=>{try{c(n.next(i))}catch(u){a(u)}},s=i=>{try{c(n.throw(i))}catch(u){a(u)}},c=i=>i.done?o(i.value):Promise.resolve(i.value).then(r,s);c((n=n.apply(t,e)).next())});const SITE_CONFIG={GCloudApiKey:"AIzaSyDoEtuH5xxVXX1Cm-Ie1eSxRebUMWJEPp4",YoutubeChannelId:"UCApnT3KVVVX_-Qpr3pjblKg",CalendarId:"a9646f37e8a03ae521683112a762a1a231c271a70de754de1ece0b52b2457f76@group.calendar.google.com"},categoryNames={service:"Worship Service",study:"Bible Study",fellowship:"Fellowship",outreach:"Outreach",youth:"Youth",special:"Special Event",meeting:"Meeting"};function getQueryParam(t){return new URLSearchParams(window.location.search).get(t)}function loadJsonFile(t){return $(this,null,function*(){try{const e=yield fetch(t);return e.ok?yield e.json():(console.warn(`Failed to load ${t}: ${e.status}`),null)}catch(e){return console.error(`Error loading ${t}:`,e),null}})}function formatEventDate(t){return formatDate(t,{year:"numeric",month:"long",day:"numeric"})}function getCategoryClass(t){return`category-${t}`}function getCategoryName(t){return categoryNames[t]||"Event"}function formatDateTime(t,e="America/New_York"){const n=new Intl.DateTimeFormat("en-CA",{timeZone:e,year:"numeric",month:"2-digit",day:"2-digit"}).format(t),o=new Intl.DateTimeFormat("en-US",{timeZone:e,hour:"numeric",minute:"2-digit",hour12:!0}).format(t);return{date:n,time:o}}function formatDate(t,e={weekday:"long",year:"numeric",month:"long",day:"numeric"}){const[n,o,a]=t.split("-").map(Number);return new Date(n,o-1,a,12,0,0).toLocaleDateString("en-US",e)}function formatDateRange(t,e){if(!e||t===e)return formatDate(t);const[n,o,a]=t.split("-").map(Number),[r,s,c]=e.split("-").map(Number),i=new Date(n,o-1,a,12,0,0),u=new Date(r,s-1,c,12,0,0),m=i.toLocaleDateString("en-US",{month:"long"}),g=u.toLocaleDateString("en-US",{month:"long"});return n===r&&o===s?`${m} ${a}-${c}, ${n}`:n===r?`${m} ${a} - ${g} ${c}, ${n}`:`${m} ${a}, ${n} - ${g} ${c}, ${r}`}function getMonthAbbreviation(t){const e=t.split("-").map(Number)[1];return["JAN","FEB","MAR","APR","MAY","JUN","JUL","AUG","SEP","OCT","NOV","DEC"][e-1]}function getDayOfMonth(t){return t.split("-").map(Number)[2]}function showLoading(t,e="Loading..."){const n=document.getElementById(t);n&&(n.innerHTML=`
            <div class="loading-container">
                <div class="loading-spinner"></div>
                <p>${e}</p>
            </div>
        `)}function showError(t,e,n=""){const o=document.getElementById(t);o&&(o.innerHTML=`
            <div class="error-container">
                <p class="error-message">${e}</p>
                ${n?`<p class="error-help">${n}</p>`:""}
            </div>
        `)}function renderFooter(t="data/site-info.json"){return $(this,null,function*(){try{const e=yield loadJsonFile(t);if(!e){console.error("Failed to load site info");return}const n=document.querySelector(".footer-content");if(!n){console.warn("Footer content container not found!");return}let o="";e.serviceTimes&&e.serviceTimes.length>0&&(o=e.serviceTimes.map(r=>`
                <div class="service-time">
                    <span class="day">${r.day}${r.day?":":""}</span>
                    <span class="time">${r.time}</span>
                    <span class="description">${r.description}</span>
                </div>
            `).join("")),n.innerHTML=`
            <div class="footer-section">
                <h3>${e.church.name}</h3>
                <a href="${e.address.mapsUrl}" target="_blank" rel="noopener noreferrer">
                    <p>${e.address.street}</p>
                    <p>${e.address.city}, ${e.address.state} ${e.address.zip}</p>                
                </a>
            </div>
            <div class="footer-section">
                <h3>Service Times</h3>
                <div class="service-times">
                    ${o}
                </div>
            </div>
            <div class="footer-section">
                <h3>Contact</h3>
                <p>Email: <a href="mailto:${e.contact.email}">${e.contact.email}</a></p>
                <p>Phone: <a href="tel:${e.contact.phoneRaw}">${e.contact.phone}</a></p>
            </div>
        `;const a=document.querySelector(".footer-bottom p");a&&e.copyright&&(a.textContent=`\xA9 ${e.copyright.year} ${e.copyright.text}`)}catch(e){console.error("Error rendering footer:",e)}})}function parseFrontMatter(t){t=t.replace(/<br\s*\/?>/gi,`
`),t=t.replace(/<[^>]*>/gm,""),t=t.replace(/&nbsp;/gi," ").replace(/\u00a0/g," ").replace(/\r\n/g,`
`);const e=t.match(/^\s*---\s*([\s\S]*?)\s*---/);if(!e)return{};const n={};return e[1].split(`
`).forEach(o=>{const a=o.indexOf(":");if(a===-1)return;const r=o.substring(0,a).trim().toLowerCase(),s=o.substring(a+1).trim();r&&(s==="true"?n[r]=!0:s==="false"?n[r]=!1:s!==""&&!isNaN(Number(s))?n[r]=Number(s):n[r]=s.replace(/^['"]|['"]$/g,""))}),n}document.addEventListener("DOMContentLoaded",function(){const t=document.getElementById("hamburger"),e=document.getElementById("nav"),n=document.querySelectorAll(".nav-list a");t.addEventListener("click",function(){t.classList.toggle("active"),e.classList.toggle("active")}),n.forEach(l=>{l.addEventListener("click",function(){t.classList.remove("active"),e.classList.remove("active")})}),document.addEventListener("click",function(l){const d=e.contains(l.target),v=t.contains(l.target);!d&&!v&&e.classList.contains("active")&&(t.classList.remove("active"),e.classList.remove("active"))});const o=document.querySelectorAll(".carousel-item"),a=document.querySelectorAll(".indicator"),r=document.getElementById("prevBtn"),s=document.getElementById("nextBtn");let c=0,i;function u(l){o.forEach((d,v)=>{d.classList.remove("active"),a[v].classList.remove("active")}),l>=o.length?c=0:l<0?c=o.length-1:c=l,o[c].classList.add("active"),a[c].classList.add("active")}function m(){u(c+1)}function g(){u(c-1)}function h(){p(),i=setInterval(m,5e3)}function p(){i&&(clearInterval(i),i=null)}r&&r.addEventListener("click",function(){p(),g(),h()}),s&&s.addEventListener("click",function(){p(),m(),h()}),a.forEach((l,d)=>{l.addEventListener("click",function(){p(),u(d),h()})});const f=document.querySelector(".carousel");if(f){let v=function(){d<l-50&&m(),d>l+50&&g()};var E=v;f.addEventListener("mouseenter",p),f.addEventListener("mouseleave",h),f.addEventListener("touchstart",p),f.addEventListener("touchend",function(){setTimeout(h,3e3)}),h();let l=0,d=0;f.addEventListener("touchstart",function(y){l=y.changedTouches[0].screenX}),f.addEventListener("touchend",function(y){d=y.changedTouches[0].screenX,v()})}});
