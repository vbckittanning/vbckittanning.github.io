var O=Object.defineProperty,R=Object.defineProperties;var k=Object.getOwnPropertyDescriptors;var y=Object.getOwnPropertySymbols;var b=Object.prototype.hasOwnProperty,L=Object.prototype.propertyIsEnumerable;var w=(t,e,n)=>e in t?O(t,e,{enumerable:!0,configurable:!0,writable:!0,value:n}):t[e]=n,$=(t,e)=>{for(var n in e||(e={}))b.call(e,n)&&w(t,n,e[n]);if(y)for(var n of y(e))L.call(e,n)&&w(t,n,e[n]);return t},S=(t,e)=>R(t,k(e));var v=(t,e,n)=>new Promise((a,o)=>{var s=r=>{try{i(n.next(r))}catch(c){o(c)}},m=r=>{try{i(n.throw(r))}catch(c){o(c)}},i=r=>r.done?a(r.value):Promise.resolve(r.value).then(s,m);i((n=n.apply(t,e)).next())});const pad=t=>String(t).padStart(2,"0");function parseEventDateTime(t,e,n,a){const[o,s,m]=t.split("-").map(Number),i=`${o}-${pad(s)}-${pad(m)}`,r=n||t,[c,d,f]=r.split("-").map(Number),u=`${c}-${pad(d)}-${pad(f)}`;if(!e){const T=new Date(`${i}T00:00:00`),h=new Date(`${u}T00:00:00`);return h.setDate(h.getDate()+1),{start:T,end:h,allDay:!0}}const g=T=>{const h=T.match(/(\d{1,2}):(\d{2})\s*(AM|PM)/i);if(!h)return null;let D=parseInt(h[1]);const N=parseInt(h[2]),E=h[3].toUpperCase();return E==="PM"&&D!==12&&(D+=12),E==="AM"&&D===12&&(D=0),{hours:D,minutes:N}};let l,p;a?(l=g(e),p=g(a)):(l=g(e),l&&(p={hours:l.hours+1,minutes:l.minutes})),l||(l={hours:12,minutes:0},p={hours:13,minutes:0}),p||(p={hours:l.hours+1,minutes:l.minutes});const M=`${pad(l.hours)}:${pad(l.minutes)}:00`,C=`${pad(p.hours)}:${pad(p.minutes)}:00`,A=new Date(`${i}T${M}`),I=new Date(`${u}T${C}`);return{start:A,end:I,allDay:!1}}function formatICSDate(t){return`${t.getFullYear()}${pad(t.getMonth()+1)}${pad(t.getDate())}T${pad(t.getHours())}${pad(t.getMinutes())}${pad(t.getSeconds())}`}function formatICSDateOnly(t){return`${t.getFullYear()}${pad(t.getMonth()+1)}${pad(t.getDate())}`}function generateGoogleCalendarUrl(t){const{start:e,end:n,allDay:a}=parseEventDateTime(t.date.date,t.date.time,t.endDate.date,t.endDate.time),o=new URLSearchParams({action:"TEMPLATE",text:t.title,dates:a?`${formatICSDateOnly(e)}/${formatICSDateOnly(n)}`:`${formatICSDate(e)}/${formatICSDate(n)}`,details:t.description||"",location:t.location||""});return a||o.set("ctz","America/New_York"),`https://calendar.google.com/calendar/render?${o.toString()}`}function generateOutlookCalendarUrl(t){const{start:e,end:n,allDay:a}=parseEventDateTime(t.date.date,t.date.time,t.endDate.date,t.endDate.time),o=i=>{const r=i.getFullYear(),c=String(i.getMonth()+1).padStart(2,"0"),d=String(i.getDate()).padStart(2,"0"),f=String(i.getHours()).padStart(2,"0"),u=String(i.getMinutes()).padStart(2,"0"),g=String(i.getSeconds()).padStart(2,"0");return`${r}-${c}-${d}T${f}:${u}:${g}`},s=i=>{const r=i.getFullYear(),c=String(i.getMonth()+1).padStart(2,"0"),d=String(i.getDate()).padStart(2,"0");return`${r}-${c}-${d}`};return`https://outlook.live.com/calendar/0/deeplink/compose?${new URLSearchParams({path:"/calendar/action/compose",rru:"addevent",subject:t.title,startdt:a?s(e):o(e),enddt:a?s(n):o(n),body:t.description||"",location:t.location||"",allday:a?"true":"false"}).toString()}`}function generateICSFile(t){const{start:e,end:n,allDay:a}=parseEventDateTime(t.date.date,t.date.time,t.endDate.date,t.endDate.time),o=m=>m?m.replace(/\\/g,"\\\\").replace(/;/g,"\\;").replace(/,/g,"\\,").replace(/\n/g,"\\n"):"",s=["BEGIN:VCALENDAR","VERSION:2.0","PRODID:-//Victory Baptist Church//Events//EN"];return a||s.push("BEGIN:VTIMEZONE","TZID:America/New_York","BEGIN:DAYLIGHT","TZOFFSETFROM:-0500","TZOFFSETTO:-0400","TZNAME:EDT","DTSTART:19700308T020000","RRULE:FREQ=YEARLY;BYMONTH=3;BYDAY=2SU","END:DAYLIGHT","BEGIN:STANDARD","TZOFFSETFROM:-0400","TZOFFSETTO:-0500","TZNAME:EST","DTSTART:19701101T020000","RRULE:FREQ=YEARLY;BYMONTH=11;BYDAY=1SU","END:STANDARD","END:VTIMEZONE"),s.push("BEGIN:VEVENT",`UID:${t.id||Date.now()}@victorybaptistchurch.com`,`DTSTAMP:${formatICSDate(new Date)}`),a?s.push(`DTSTART;VALUE=DATE:${formatICSDateOnly(e)}`,`DTEND;VALUE=DATE:${formatICSDateOnly(n)}`):s.push(`DTSTART;TZID=America/New_York:${formatICSDate(e)}`,`DTEND;TZID=America/New_York:${formatICSDate(n)}`),s.push(`SUMMARY:${o(t.title)}`,`DESCRIPTION:${o(t.description||"")}`),t.location&&s.push(`LOCATION:${o(t.location)}`),s.push("STATUS:CONFIRMED","END:VEVENT","END:VCALENDAR"),s.join(`\r
`)}function downloadICSFile(t){const e=generateICSFile(t),n=new Blob([e],{type:"text/calendar;charset=utf-8"}),a=URL.createObjectURL(n),o=document.createElement("a");o.href=a,o.download=`${t.title.replace(/[^a-z0-9]/gi,"_")}.ics`,document.body.appendChild(o),o.click(),document.body.removeChild(o),URL.revokeObjectURL(a)}function generateCalendarIconsHtml(t){const e=JSON.stringify(t).replace(/'/g,"&#39;");return`
        <a href="#" data-event='${e}' class="calendar-icon google-calendar" title="Add to Google Calendar">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                <path d="M19 4h-1V2h-2v2H8V2H6v2H5C3.89 4 3.01 4.9 3.01 6L3 20c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 16H5V10h14v10zM5 8V6h14v2H5zm7 6H7v-2h5v2zm4 0h-2v-2h2v2zm0 4h-2v-2h2v2zm-4 0H7v-2h5v2z" fill="#4285F4"/>
                <path d="M12 14H7v-2h5v2z" fill="#EA4335"/>
                <path d="M16 14h-2v-2h2v2z" fill="#FBBC04"/>
                <path d="M16 18h-2v-2h2v2z" fill="#34A853"/>
                <path d="M12 18H7v-2h5v2z" fill="#4285F4"/>
            </svg>
        </a>
        <a href="#" data-event='${e}' class="calendar-icon outlook-calendar" title="Add to Outlook">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                <path d="M24 12.5v7.1c0 .8-.7 1.4-1.5 1.4H13v-9h11v.5z" fill="#0078D4"/>
                <path d="M13 3v9H2V4.5C2 3.7 2.7 3 3.5 3H13z" fill="#0078D4"/>
                <path d="M13 12H2v7.5c0 .8.7 1.5 1.5 1.5H13v-9z" fill="#0364B8"/>
                <path d="M24 4.5V12H13V3h9.5c.8 0 1.5.7 1.5 1.5z" fill="#28A8EA"/>
                <path d="M9.5 7C7.6 7 6 8.6 6 10.5S7.6 14 9.5 14s3.5-1.6 3.5-3.5S11.4 7 9.5 7zm0 5.5c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2z" fill="white"/>
            </svg>
        </a>
        <a href="#" data-event='${e}' class="calendar-icon apple-calendar" title="Add to Apple Calendar">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                <path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.54 4.09l.01-.01zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z"/>
            </svg>
        </a>
    `}function attachCalendarListeners(){document.querySelectorAll(".google-calendar").forEach(t=>{t.addEventListener("click",e=>{e.preventDefault();const n=JSON.parse(t.getAttribute("data-event")),a=generateGoogleCalendarUrl(n);window.open(a,"_blank")})}),document.querySelectorAll(".outlook-calendar").forEach(t=>{t.addEventListener("click",e=>{e.preventDefault();const n=JSON.parse(t.getAttribute("data-event")),a=generateOutlookCalendarUrl(n);window.open(a,"_blank")})}),document.querySelectorAll(".apple-calendar").forEach(t=>{t.addEventListener("click",e=>{e.preventDefault();const n=JSON.parse(t.getAttribute("data-event"));downloadICSFile(n)})})}function getDateAndTime(t){let e,n,a;return"dateTime"in t?(e=new Date(t.dateTime),a=formatDateTime(e,t.timeZone)):(e=new Date(t.date),n=e.toISOString().split("T")[0]),{date:a?a.date:n,time:a?a.time:null}}let currentPageEvents=[],currentPage=1,showPastEvents=!1,nextPageToken=null;function initializeViewMode(){showPastEvents=getQueryParam("view")==="past";const e=getQueryParam("page");currentPage=e?parseInt(e,10):1,currentPage<1&&(currentPage=1),updatePageTitle()}function updatePageTitle(){const t=document.querySelector(".events-hero .hero-title"),e=document.querySelector(".events-hero .hero-subtitle");t&&(t.textContent=showPastEvents?"Past Events":"Upcoming Events"),e&&(e.textContent=showPastEvents?"Look back at our previous events and activities":"Join us for upcoming services, studies, and fellowship")}function loadEventsFromGoogle(){return v(this,null,function*(){const{events:t,next:e}=yield fetchEvents(showPastEvents,nextPageToken);return nextPageToken=e,t.map(n=>{var g,l;const a=(g=n.summary.split(":"))==null?void 0:g.map(p=>p.trim()),o=a[0].toLowerCase(),s=Object.hasOwn(categoryNames,o)?o:"unspecified",m=(l=a[1])!=null?l:n.summary,i=getDateAndTime(n.start),r=getDateAndTime(n.end),c=parseFrontMatter(n.description),d=n.description.replace(/<br\s*\/?>/gi,`
`).replace(/<[^>]*>/g,"").replace(/&nbsp;/gi," ").replace(/&amp;/gi,"&").replace(/^\s*---[\s\S]*?---\s*/,"").trim(),f=d.length>100?d.substring(0,100).replace(/\s+\S*$/,"").trim()+"...":d;let u=null;return i.time&&r.time?u=`${i.time} - ${r.time}`:i.time&&(u=i.time),S($($({id:n.id,title:m,description:f,location:n.location,category:s,date:i.date},r.date!==i.date&&{endDate:r.date}),u&&{time:u}),{contactName:"contact"in c?c.contact:void 0,contactEmail:"email"in c?c.email:void 0,contactPhone:"phone"in c?c.phone:void 0})})})}function createEventCard(t){const e=getCategoryClass(t.category),n=getCategoryName(t.category),o=`<a href="${`event-details.html?id=${encodeURIComponent(t.id)}`}" class="event-title-link"><h3 class="event-title">${t.title}</h3></a>`;return`
        <div class="event-card">
            <div class="event-date-badge">
                <div class="event-month">${getMonthAbbreviation(t.date)}</div>
                <div class="event-day">${getDayOfMonth(t.date)}</div>
            </div>
            <div class="event-content">
                <div class="event-header">
                    ${o}
                    ${t.category?`<span class="event-category ${e}">${n}</span>`:""}
                </div>
                <div class="event-meta">
                    <div class="event-meta-item">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
                            <line x1="16" y1="2" x2="16" y2="6"></line>
                            <line x1="8" y1="2" x2="8" y2="6"></line>
                            <line x1="3" y1="10" x2="21" y2="10"></line>
                        </svg>
                        <span>${t.endDate?formatDateRange(t.date,t.endDate):formatDate(t.date)}</span>
                    </div>
                    ${t.time?`
                    <div class="event-meta-item">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <circle cx="12" cy="12" r="10"></circle>
                            <polyline points="12 6 12 12 16 14"></polyline>
                        </svg>
                        <span>${t.time}</span>
                    </div>
                    `:""}
                    ${t.location?`
                    <div class="event-meta-item">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                            <circle cx="12" cy="10" r="3"></circle>
                        </svg>
                        <a href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(t.location)}" target="_blank" class="event-location-link">${t.location}</a>
                    </div>
                    `:""}
                </div>
                <p class="event-description">${t.description}</p>
                ${t.contactName||t.contactEmail||t.contactPhone?`
                <div class="event-contact">
                    <strong>Contact:</strong> 
                    ${t.contactName?t.contactName:""}
                    ${t.contactEmail?`<a href="mailto:${t.contactEmail}">${t.contactEmail}</a>`:""}
                    ${t.contactPhone?`<a href="tel:${t.contactPhone.replace(/\D/g,"")}">${t.contactPhone}</a>`:""}
                </div>
                `:""}
                <!-- TODO: Re-enable once fixed. -->
                <!--<div class="event-calendar-section">
                    <span class="calendar-label">Add to Calendar:</span>
                    <div class="calendar-icons">
                        ${generateCalendarIconsHtml(t)}
                    </div>
                </div>-->
            </div>
        </div>
    `}function renderPagination(){const t=document.getElementById("pagination");if(!t||!nextPageToken){t&&(t.innerHTML="");return}let e='<div class="pagination-controls">';e+='<button class="pagination-btn" id="loadMoreBtn">Load More</button>',e+="</div>",t.innerHTML=e,loadMoreBtnRegistration().then()}function loadMoreBtnRegistration(){return v(this,null,function*(){const t=document.getElementById("loadMoreBtn");if(!t)return!1;t.onclick=e=>v(null,null,function*(){e.preventDefault();const n=yield loadEventsFromGoogle();currentPageEvents=[...currentPageEvents,...n],renderEvents()})})}function renderEvents(){const t=document.getElementById("eventsGrid"),e=document.getElementById("viewToggle");if(!t){console.error("Events grid element not found");return}if(e){const n=showPastEvents?"View Upcoming Events":"View Past Events",a=showPastEvents?"events.html":"events.html?view=past";e.innerHTML=`<a href="${a}" class="view-toggle-link">${n}</a>`}if(currentPageEvents.length===0){t.innerHTML=`
            <div class="no-events-container">
                <p>No ${showPastEvents?"past":"upcoming"} events at this time.</p>
                ${showPastEvents?"":"<p>Check back soon for new events!</p>"}
            </div>
        `,renderPagination();return}t.innerHTML=currentPageEvents.map(n=>createEventCard(n)).join(""),renderPagination()}function initializeEventsPage(){return v(this,null,function*(){if(document.getElementById("eventsGrid")){initializeViewMode(),showLoading("eventsGrid","Loading events...");try{currentPageEvents=yield loadEventsFromGoogle(),renderEvents()}catch(e){console.error("Failed to initialize events page:",e),showError("eventsGrid","Unable to load events.","Please try again later.")}}})}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",initializeEventsPage):initializeEventsPage().then(()=>console.log("Event loading complete"));function fetchEvents(t=!1,e=null){return v(this,null,function*(){var c,d;const n=new Date,a=new Date(n),o=new Date(n);t?(a.setMonth(a.getMonth()-2),o.setHours(0,0,0,0)):o.setMonth(o.getMonth()+2);const s=new URLSearchParams({key:SITE_CONFIG.GCloudApiKey,timeMin:a.toISOString(),timeMax:o.toISOString(),singleEvents:"true",orderBy:"startTime",maxResults:"5"});e&&s.set("pageToken",e);const m=`https://www.googleapis.com/calendar/v3/calendars/${encodeURIComponent(SITE_CONFIG.CalendarId)}/events?${s}`,i=yield fetch(m);if(!i.ok)throw new Error(`Google Calendar API error: ${i.status}`);const r=yield i.json();return{events:(c=r.items)!=null?c:[],next:(d=r.nextPageToken)!=null?d:null}})}function fetchEventById(t){return v(this,null,function*(){const e=`https://www.googleapis.com/calendar/v3/calendars/${encodeURIComponent(SITE_CONFIG.CalendarId)}/events/${encodeURIComponent(t)}?key=${encodeURIComponent(SITE_CONFIG.GCloudApiKey)}`;return yield fetch(e)})}
