const pad=e=>String(e).padStart(2,"0");function parseEventDateTime(e,t,n,a){const[o,i,c]=e.split("-").map(Number),r=`${o}-${pad(i)}-${pad(c)}`,s=n||e,[d,g,f]=s.split("-").map(Number),v=`${d}-${pad(g)}-${pad(f)}`;if(!t){const D=new Date(`${r}T00:00:00`),m=new Date(`${v}T00:00:00`);return m.setDate(m.getDate()+1),{start:D,end:m,allDay:!0}}const p=D=>{const m=D.match(/(\d{1,2}):(\d{2})\s*(AM|PM)/i);if(!m)return null;let h=parseInt(m[1]);const S=parseInt(m[2]),$=m[3].toUpperCase();return $==="PM"&&h!==12&&(h+=12),$==="AM"&&h===12&&(h=0),{hours:h,minutes:S}};let l,u;a?(l=p(t),u=p(a)):(l=p(t),l&&(u={hours:l.hours+1,minutes:l.minutes})),l||(l={hours:12,minutes:0},u={hours:13,minutes:0}),u||(u={hours:l.hours+1,minutes:l.minutes});const E=`${pad(l.hours)}:${pad(l.minutes)}:00`,T=`${pad(u.hours)}:${pad(u.minutes)}:00`,w=new Date(`${r}T${E}`),y=new Date(`${v}T${T}`);return{start:w,end:y,allDay:!1}}function formatICSDate(e){return`${e.getFullYear()}${pad(e.getMonth()+1)}${pad(e.getDate())}T${pad(e.getHours())}${pad(e.getMinutes())}${pad(e.getSeconds())}`}function formatICSDateOnly(e){return`${e.getFullYear()}${pad(e.getMonth()+1)}${pad(e.getDate())}`}function generateGoogleCalendarUrl(e){const{start:t,end:n,allDay:a}=parseEventDateTime(e.date.date,e.date.time,e.endDate.date,e.endDate.time),o=new URLSearchParams({action:"TEMPLATE",text:e.title,dates:a?`${formatICSDateOnly(t)}/${formatICSDateOnly(n)}`:`${formatICSDate(t)}/${formatICSDate(n)}`,details:e.description||"",location:e.location||""});return a||o.set("ctz","America/New_York"),`https://calendar.google.com/calendar/render?${o.toString()}`}function generateOutlookCalendarUrl(e){const{start:t,end:n,allDay:a}=parseEventDateTime(e.date.date,e.date.time,e.endDate.date,e.endDate.time),o=r=>{const s=r.getFullYear(),d=String(r.getMonth()+1).padStart(2,"0"),g=String(r.getDate()).padStart(2,"0"),f=String(r.getHours()).padStart(2,"0"),v=String(r.getMinutes()).padStart(2,"0"),p=String(r.getSeconds()).padStart(2,"0");return`${s}-${d}-${g}T${f}:${v}:${p}`},i=r=>{const s=r.getFullYear(),d=String(r.getMonth()+1).padStart(2,"0"),g=String(r.getDate()).padStart(2,"0");return`${s}-${d}-${g}`};return`https://outlook.live.com/calendar/0/deeplink/compose?${new URLSearchParams({path:"/calendar/action/compose",rru:"addevent",subject:e.title,startdt:a?i(t):o(t),enddt:a?i(n):o(n),body:e.description||"",location:e.location||"",allday:a?"true":"false"}).toString()}`}function generateICSFile(e){const{start:t,end:n,allDay:a}=parseEventDateTime(e.date.date,e.date.time,e.endDate.date,e.endDate.time),o=c=>c?c.replace(/\\/g,"\\\\").replace(/;/g,"\\;").replace(/,/g,"\\,").replace(/\n/g,"\\n"):"",i=["BEGIN:VCALENDAR","VERSION:2.0","PRODID:-//Victory Baptist Church//Events//EN"];return a||i.push("BEGIN:VTIMEZONE","TZID:America/New_York","BEGIN:DAYLIGHT","TZOFFSETFROM:-0500","TZOFFSETTO:-0400","TZNAME:EDT","DTSTART:19700308T020000","RRULE:FREQ=YEARLY;BYMONTH=3;BYDAY=2SU","END:DAYLIGHT","BEGIN:STANDARD","TZOFFSETFROM:-0400","TZOFFSETTO:-0500","TZNAME:EST","DTSTART:19701101T020000","RRULE:FREQ=YEARLY;BYMONTH=11;BYDAY=1SU","END:STANDARD","END:VTIMEZONE"),i.push("BEGIN:VEVENT",`UID:${e.id||Date.now()}@victorybaptistchurch.com`,`DTSTAMP:${formatICSDate(new Date)}`),a?i.push(`DTSTART;VALUE=DATE:${formatICSDateOnly(t)}`,`DTEND;VALUE=DATE:${formatICSDateOnly(n)}`):i.push(`DTSTART;TZID=America/New_York:${formatICSDate(t)}`,`DTEND;TZID=America/New_York:${formatICSDate(n)}`),i.push(`SUMMARY:${o(e.title)}`,`DESCRIPTION:${o(e.description||"")}`),e.location&&i.push(`LOCATION:${o(e.location)}`),i.push("STATUS:CONFIRMED","END:VEVENT","END:VCALENDAR"),i.join(`\r
`)}function downloadICSFile(e){const t=generateICSFile(e),n=new Blob([t],{type:"text/calendar;charset=utf-8"}),a=URL.createObjectURL(n),o=document.createElement("a");o.href=a,o.download=`${e.title.replace(/[^a-z0-9]/gi,"_")}.ics`,document.body.appendChild(o),o.click(),document.body.removeChild(o),URL.revokeObjectURL(a)}function generateCalendarIconsHtml(e){const t=JSON.stringify(e).replace(/'/g,"&#39;");return`
        <a href="#" data-event='${t}' class="calendar-icon google-calendar" title="Add to Google Calendar">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                <path d="M19 4h-1V2h-2v2H8V2H6v2H5C3.89 4 3.01 4.9 3.01 6L3 20c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 16H5V10h14v10zM5 8V6h14v2H5zm7 6H7v-2h5v2zm4 0h-2v-2h2v2zm0 4h-2v-2h2v2zm-4 0H7v-2h5v2z" fill="#4285F4"/>
                <path d="M12 14H7v-2h5v2z" fill="#EA4335"/>
                <path d="M16 14h-2v-2h2v2z" fill="#FBBC04"/>
                <path d="M16 18h-2v-2h2v2z" fill="#34A853"/>
                <path d="M12 18H7v-2h5v2z" fill="#4285F4"/>
            </svg>
        </a>
        <a href="#" data-event='${t}' class="calendar-icon outlook-calendar" title="Add to Outlook">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                <path d="M24 12.5v7.1c0 .8-.7 1.4-1.5 1.4H13v-9h11v.5z" fill="#0078D4"/>
                <path d="M13 3v9H2V4.5C2 3.7 2.7 3 3.5 3H13z" fill="#0078D4"/>
                <path d="M13 12H2v7.5c0 .8.7 1.5 1.5 1.5H13v-9z" fill="#0364B8"/>
                <path d="M24 4.5V12H13V3h9.5c.8 0 1.5.7 1.5 1.5z" fill="#28A8EA"/>
                <path d="M9.5 7C7.6 7 6 8.6 6 10.5S7.6 14 9.5 14s3.5-1.6 3.5-3.5S11.4 7 9.5 7zm0 5.5c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2z" fill="white"/>
            </svg>
        </a>
        <a href="#" data-event='${t}' class="calendar-icon apple-calendar" title="Add to Apple Calendar">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                <path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.54 4.09l.01-.01zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z"/>
            </svg>
        </a>
    `}function attachCalendarListeners(){document.querySelectorAll(".google-calendar").forEach(e=>{e.addEventListener("click",t=>{t.preventDefault();const n=JSON.parse(e.getAttribute("data-event")),a=generateGoogleCalendarUrl(n);window.open(a,"_blank")})}),document.querySelectorAll(".outlook-calendar").forEach(e=>{e.addEventListener("click",t=>{t.preventDefault();const n=JSON.parse(e.getAttribute("data-event")),a=generateOutlookCalendarUrl(n);window.open(a,"_blank")})}),document.querySelectorAll(".apple-calendar").forEach(e=>{e.addEventListener("click",t=>{t.preventDefault();const n=JSON.parse(e.getAttribute("data-event"));downloadICSFile(n)})})}function getDateAndTime(e){let t,n,a;return"dateTime"in e?(t=new Date(e.dateTime),a=formatDateTime(t,e.timeZone)):(t=new Date(e.date),n=t.toISOString().split("T")[0]),{date:a?a.date:n,time:a?a.time:null}}let currentPageEvents=[],currentPage=1,showPastEvents=!1,nextPageToken=null;function initializeViewMode(){showPastEvents=getQueryParam("view")==="past";const t=getQueryParam("page");currentPage=t?parseInt(t,10):1,currentPage<1&&(currentPage=1),updatePageTitle()}function updatePageTitle(){const e=document.querySelector(".events-hero .hero-title"),t=document.querySelector(".events-hero .hero-subtitle");e&&(e.textContent=showPastEvents?"Past Events":"Upcoming Events"),t&&(t.textContent=showPastEvents?"Look back at our previous events and activities":"Join us for upcoming services, studies, and fellowship")}async function loadEventsFromGoogle(){const{events:e,next:t}=await fetchEvents(showPastEvents,nextPageToken);return nextPageToken=t,e.map(n=>{const a=getDateAndTime(n.start),o=getDateAndTime(n.end),i=parseFrontMatter(n.description),c=n.description.replace(/<br\s*\/?>/gi,`
`).replace(/<[^>]*>/g,"").replace(/&nbsp;/gi," ").replace(/&amp;/gi,"&").replace(/^\s*---[\s\S]*?---\s*/,"").trim(),r=c.length>100?c.substring(0,100).replace(/\s+\S*$/,"").trim()+"...":c;let s=null;return a.time&&o.time?s=`${a.time} - ${o.time}`:a.time&&(s=a.time),{id:n.id,title:n.summary,description:c,descriptionPreview:r,location:n.location,category:"category"in i?i.category:"unspecified",date:a,endDate:o,...s&&{time:s},contactName:"contact"in i?i.contact:void 0,contactEmail:"email"in i?i.email:void 0,contactPhone:"phone"in i?i.phone:void 0}})}function createEventCard(e){const t=getCategoryClass(e.category),n=getCategoryName(e.category),o=`<a href="${`event-details.html?id=${encodeURIComponent(e.id)}`}" class="event-title-link"><h3 class="event-title">${e.title}</h3></a>`;return`
        <div class="event-card">
            <div class="event-date-badge">
                <div class="event-month">${getMonthAbbreviation(e.date.date)}</div>
                <div class="event-day">${getDayOfMonth(e.date.date)}</div>
            </div>
            <div class="event-content">
                <div class="event-header">
                    ${o}
                    ${e.category?`<span class="event-category ${t}">${n}</span>`:""}
                </div>
                <div class="event-meta">
                    <div class="event-meta-item">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
                            <line x1="16" y1="2" x2="16" y2="6"></line>
                            <line x1="8" y1="2" x2="8" y2="6"></line>
                            <line x1="3" y1="10" x2="21" y2="10"></line>
                        </svg>
                        <span>${e.endDate?formatDateRange(e.date.date,e.endDate.date):formatDate(e.date.date)}</span>
                    </div>
                    ${e.time?`
                    <div class="event-meta-item">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <circle cx="12" cy="12" r="10"></circle>
                            <polyline points="12 6 12 12 16 14"></polyline>
                        </svg>
                        <span>${e.time}</span>
                    </div>
                    `:""}
                    ${e.location?`
                    <div class="event-meta-item">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                            <circle cx="12" cy="10" r="3"></circle>
                        </svg>
                        <a href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(e.location)}" target="_blank" class="event-location-link">${e.location}</a>
                    </div>
                    `:""}
                </div>
                <p class="event-description">${e.descriptionPreview}</p>
                ${e.contactName||e.contactEmail||e.contactPhone?`
                <div class="event-contact">
                    <strong>Contact:</strong> 
                    ${e.contactName?e.contactName:""}
                    ${e.contactEmail?`<a href="mailto:${e.contactEmail}">${e.contactEmail}</a>`:""}
                    ${e.contactPhone?`<a href="tel:${e.contactPhone.replace(/\D/g,"")}">${e.contactPhone}</a>`:""}
                </div>
                `:""}
                <div class="event-calendar-section">
                    <span class="calendar-label">Add to Calendar:</span>
                    <div class="calendar-icons">
                        ${generateCalendarIconsHtml(e)}
                    </div>
                </div>
            </div>
        </div>
    `}function renderPagination(){const e=document.getElementById("pagination");if(!e||!nextPageToken){e&&(e.innerHTML="");return}let t='<div class="pagination-controls">';t+='<button class="pagination-btn" id="loadMoreBtn">Load More</button>',t+="</div>",e.innerHTML=t,loadMoreBtnRegistration().then()}async function loadMoreBtnRegistration(){const e=document.getElementById("loadMoreBtn");if(!e)return!1;e.onclick=async t=>{t.preventDefault();const n=await loadEventsFromGoogle();currentPageEvents=[...currentPageEvents,...n],renderEvents()}}function renderEvents(){const e=document.getElementById("eventsGrid"),t=document.getElementById("viewToggle");if(!e){console.error("Events grid element not found");return}if(t){const n=showPastEvents?"View Upcoming Events":"View Past Events",a=showPastEvents?"events.html":"events.html?view=past";t.innerHTML=`<a href="${a}" class="view-toggle-link">${n}</a>`}if(currentPageEvents.length===0){e.innerHTML=`
            <div class="no-events-container">
                <p>No ${showPastEvents?"past":"upcoming"} events at this time.</p>
                ${showPastEvents?"":"<p>Check back soon for new events!</p>"}
            </div>
        `,renderPagination();return}e.innerHTML=currentPageEvents.map(n=>createEventCard(n)).join(""),renderPagination(),attachCalendarListeners()}async function initializeEventsPage(){if(document.getElementById("eventsGrid")){initializeViewMode(),showLoading("eventsGrid","Loading events...");try{currentPageEvents=await loadEventsFromGoogle(),renderEvents()}catch(t){console.error("Failed to initialize events page:",t),showError("eventsGrid","Unable to load events.","Please try again later.")}}}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",initializeEventsPage):initializeEventsPage().then(()=>console.log("Event loading complete"));async function fetchEvents(e=!1,t=null){const n=new Date,a=new Date(n);a.setHours(0,0,0,0);const o=new Date(a),i=new Date(a);e?o.setMonth(o.getMonth()-2):i.setMonth(i.getMonth()+2);const c=new URLSearchParams({key:SITE_CONFIG.GCloudApiKey,timeMin:o.toISOString(),timeMax:i.toISOString(),singleEvents:"true",orderBy:"startTime",maxResults:"5"});t&&c.set("pageToken",t);const r=`https://www.googleapis.com/calendar/v3/calendars/${encodeURIComponent(SITE_CONFIG.CalendarId)}/events?${c}`,s=await fetch(r);if(!s.ok)throw new Error(`Google Calendar API error: ${s.status}`);const d=await s.json();return e&&(d.items=d.items.reverse()),{events:d.items??[],next:d.nextPageToken??null}}async function fetchEventById(e){const t=`https://www.googleapis.com/calendar/v3/calendars/${encodeURIComponent(SITE_CONFIG.CalendarId)}/events/${encodeURIComponent(e)}?key=${encodeURIComponent(SITE_CONFIG.GCloudApiKey)}`;return await fetch(t)}
