const SITE_CONFIG={GCloudApiKey:"AIzaSyDoEtuH5xxVXX1Cm-Ie1eSxRebUMWJEPp4",YoutubeChannelId:"UCApnT3KVVVX_-Qpr3pjblKg",CalendarId:"a9646f37e8a03ae521683112a762a1a231c271a70de754de1ece0b52b2457f76@group.calendar.google.com"},categoryNames={service:"Worship Service",study:"Bible Study",fellowship:"Fellowship",outreach:"Outreach",youth:"Youth",special:"Special Event",meeting:"Meeting"};function getQueryParam(t){return new URLSearchParams(window.location.search).get(t)}async function loadJsonFile(t){try{const e=await fetch(t);return e.ok?await e.json():(console.warn(`Failed to load ${t}: ${e.status}`),null)}catch(e){return console.error(`Error loading ${t}:`,e),null}}function formatEventDate(t){return formatDate(t,{year:"numeric",month:"long",day:"numeric"})}function getCategoryClass(t){return`category-${t}`}function getCategoryName(t){return categoryNames[t]||"Event"}function formatDateTime(t,e="America/New_York"){const n=new Intl.DateTimeFormat("en-CA",{timeZone:e,year:"numeric",month:"2-digit",day:"2-digit"}).format(t),o=new Intl.DateTimeFormat("en-US",{timeZone:e,hour:"numeric",minute:"2-digit",hour12:!0}).format(t);return{date:n,time:o}}function formatDate(t,e={weekday:"long",year:"numeric",month:"long",day:"numeric"}){const[n,o,a]=t.split("-").map(Number);return new Date(n,o-1,a,12,0,0).toLocaleDateString("en-US",e)}function formatDateRange(t,e){if(!e||t===e)return formatDate(t);const[n,o,a]=t.split("-").map(Number),[r,s,i]=e.split("-").map(Number),m=new Date(n,o-1,a,12,0,0),v=new Date(r,s-1,i,12,0,0),u=m.toLocaleDateString("en-US",{month:"long"}),g=v.toLocaleDateString("en-US",{month:"long"});return n===r&&o===s?`${u} ${a}-${i}, ${n}`:n===r?`${u} ${a} - ${g} ${i}, ${n}`:`${u} ${a}, ${n} - ${g} ${i}, ${r}`}function getMonthAbbreviation(t){const e=t.split("-").map(Number)[1];return["JAN","FEB","MAR","APR","MAY","JUN","JUL","AUG","SEP","OCT","NOV","DEC"][e-1]}function getDayOfMonth(t){return t.split("-").map(Number)[2]}function showLoading(t,e="Loading..."){const n=document.getElementById(t);n&&(n.innerHTML=`
            <div class="loading-container">
                <div class="loading-spinner"></div>
                <p>${e}</p>
            </div>
        `)}function showError(t,e,n=""){const o=document.getElementById(t);o&&(o.innerHTML=`
            <div class="error-container">
                <p class="error-message">${e}</p>
                ${n?`<p class="error-help">${n}</p>`:""}
            </div>
        `)}async function renderFooter(t="data/site-info.json"){try{const e=await loadJsonFile(t);if(!e){console.error("Failed to load site info");return}const n=document.querySelector(".footer-content");if(!n){console.warn("Footer content container not found!");return}let o="";e.serviceTimes&&e.serviceTimes.length>0&&(o=e.serviceTimes.map(r=>`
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
        `;const a=document.querySelector(".footer-bottom p");a&&e.copyright&&(a.textContent=`\xA9 ${e.copyright.year} ${e.copyright.text}`)}catch(e){console.error("Error rendering footer:",e)}}function parseFrontMatter(t){t=t.replace(/<br\s*\/?>/gi,`
`),t=t.replace(/<[^>]*>/gm,""),t=t.replace(/&nbsp;/gi," ").replace(/\u00a0/g," ").replace(/\r\n/g,`
`);const e=t.match(/^\s*---\s*([\s\S]*?)\s*---/);if(!e)return{};const n={};return e[1].split(`
`).forEach(o=>{const a=o.indexOf(":");if(a===-1)return;const r=o.substring(0,a).trim().toLowerCase(),s=o.substring(a+1).trim();r&&(s==="true"?n[r]=!0:s==="false"?n[r]=!1:s!==""&&!isNaN(Number(s))?n[r]=Number(s):n[r]=s.replace(/^['"]|['"]$/g,""))}),n}document.addEventListener("DOMContentLoaded",function(){const t=document.getElementById("hamburger"),e=document.getElementById("nav"),n=document.querySelectorAll(".nav-list a");t.addEventListener("click",function(){t.classList.toggle("active"),e.classList.toggle("active")}),n.forEach(c=>{c.addEventListener("click",function(){t.classList.remove("active"),e.classList.remove("active")})}),document.addEventListener("click",function(c){const l=e.contains(c.target),p=t.contains(c.target);!l&&!p&&e.classList.contains("active")&&(t.classList.remove("active"),e.classList.remove("active"))});const o=document.querySelectorAll(".carousel-item"),a=document.querySelectorAll(".indicator"),r=document.getElementById("prevBtn"),s=document.getElementById("nextBtn");let i=0,m;function v(c){o.forEach((l,p)=>{l.classList.remove("active"),a[p].classList.remove("active")}),c>=o.length?i=0:c<0?i=o.length-1:i=c,o[i].classList.add("active"),a[i].classList.add("active")}function u(){v(i+1)}function g(){v(i-1)}function f(){h(),m=setInterval(u,5e3)}function h(){m&&(clearInterval(m),m=null)}r&&r.addEventListener("click",function(){h(),g(),f()}),s&&s.addEventListener("click",function(){h(),u(),f()}),a.forEach((c,l)=>{c.addEventListener("click",function(){h(),v(l),f()})});const d=document.querySelector(".carousel");if(d){let p=function(){l<c-50&&u(),l>c+50&&g()};var $=p;d.addEventListener("mouseenter",h),d.addEventListener("mouseleave",f),d.addEventListener("touchstart",h),d.addEventListener("touchend",function(){setTimeout(f,3e3)}),f();let c=0,l=0;d.addEventListener("touchstart",function(y){c=y.changedTouches[0].screenX}),d.addEventListener("touchend",function(y){l=y.changedTouches[0].screenX,p()})}});
