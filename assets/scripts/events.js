/**
 * @typedef {Object} Event
 * @property {string} id - Unique event identifier
 * @property {string} title - Event title
 * @property {string} date - Event start date in YYYY-MM-DD format
 * @property {string} [endDate] - Event end date in YYYY-MM-DD format (optional, for multi-day events)
 * @property {string} [time] - Event time (optional; omit for all-day events)
 * @property {string} description - Event description
 * @property {string} [location] - Event location (optional)
 * @property {string} [category] - Event category (service, study, fellowship, outreach, youth, special)
 * @property {string} [contactName] - Contact person name (optional)
 * @property {string} [contactEmail] - Contact email (optional)
 * @property {string} [contactPhone] - Contact phone (optional)
 * @property {Array<string>} [photos] - Event photos (optional)
 */

// State management
/** @type {Array<Event>} */
let currentPageEvents = [];
let currentPage = 1;
let showPastEvents = false;
let nextPageToken = null;

// Check if showing past events
function initializeViewMode() {
    const viewParam = getQueryParam('view');
    showPastEvents = viewParam === 'past';
    
    const pageParam = getQueryParam('page');
    currentPage = pageParam ? parseInt(pageParam, 10) : 1;
    if (currentPage < 1) currentPage = 1;
    
    updatePageTitle();
}

// Update page title based on view mode
function updatePageTitle() {
    const titleElement = document.querySelector('.events-hero .hero-title');
    const subtitleElement = document.querySelector('.events-hero .hero-subtitle');
    
    if (titleElement) {
        titleElement.textContent = showPastEvents ? 'Past Events' : 'Upcoming Events';
    }
    
    if (subtitleElement) {
        subtitleElement.textContent = showPastEvents 
            ? 'Look back at our previous events and activities'
            : 'Join us for upcoming services, studies, and fellowship';
    }
}

async function loadEventsFromGoogle() {
    const { events, next } = await fetchEvents(showPastEvents, nextPageToken);
    nextPageToken = next;

    return events.map((event) => {
        const summarySplit = event.summary.split(':')?.map(e => e.trim());
        const parsedCategory = summarySplit[0].toLowerCase();
        const eventCategory = Object.hasOwn(categoryNames, parsedCategory) ? parsedCategory : 'unspecified';
        const eventTitle = summarySplit[1] ?? event.summary;
        const startDateTime = getDateAndTime(event.start);
        const endDateTime = getDateAndTime(event.end);
        const eventFrontMatter = parseFrontMatter(event.description);

        const cleanDescription = event.description
            // Convert HTML line breaks to newlines
            .replace(/<br\s*\/?>/gi, '\n')
            // Remove remaining HTML tags
            .replace(/<[^>]*>/g, '')
            // Decode common HTML entities
            .replace(/&nbsp;/gi, ' ')
            .replace(/&amp;/gi, '&')
            // Remove front matter
            .replace(/^\s*---[\s\S]*?---\s*/, '')
            // Clean up whitespace
            .trim();

        const descriptionPreview = cleanDescription.length > 100
            ? cleanDescription.substring(0, 100).replace(/\s+\S*$/, '').trim() + '...'
            : cleanDescription;

        let timeString = null;

        if (startDateTime.time && endDateTime.time) {
            timeString = `${startDateTime.time} - ${endDateTime.time}`;
        } else {
            if (startDateTime.time) {
                timeString = startDateTime.time;
            }
        }

        return {
            id: event.id,
            title: eventTitle,
            description: descriptionPreview,
            location: event.location,
            category: eventCategory,
            date: startDateTime.date,
            ...(endDateTime.date !== startDateTime.date && {endDate: endDateTime.date}),
            ...(timeString && {time: timeString}),
            contactName: 'contact' in eventFrontMatter ? eventFrontMatter.contact : undefined,
            contactEmail: 'email' in eventFrontMatter ? eventFrontMatter.email : undefined,
            contactPhone: 'phone' in eventFrontMatter ? eventFrontMatter.phone : undefined,
        };
    });
}

/**
 * Create HTML for an event card
 * @param {Event} event - The event object to render
 * @returns {string} HTML string for the event card
 */
function createEventCard(event) {
    const categoryClass = getCategoryClass(event.category);
    const categoryName = getCategoryName(event.category);
    
    // Link all events to the generic event detail page
    const eventPageUrl = `event-details.html?id=${encodeURIComponent(event.id)}`;
    const titleHtml = `<a href="${eventPageUrl}" class="event-title-link"><h3 class="event-title">${event.title}</h3></a>`;
    
    return `
        <div class="event-card">
            <div class="event-date-badge">
                <div class="event-month">${getMonthAbbreviation(event.date)}</div>
                <div class="event-day">${getDayOfMonth(event.date)}</div>
            </div>
            <div class="event-content">
                <div class="event-header">
                    ${titleHtml}
                    ${event.category ? `<span class="event-category ${categoryClass}">${categoryName}</span>` : ''}
                </div>
                <div class="event-meta">
                    <div class="event-meta-item">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
                            <line x1="16" y1="2" x2="16" y2="6"></line>
                            <line x1="8" y1="2" x2="8" y2="6"></line>
                            <line x1="3" y1="10" x2="21" y2="10"></line>
                        </svg>
                        <span>${event.endDate ? formatDateRange(event.date, event.endDate) : formatDate(event.date)}</span>
                    </div>
                    ${event.time ? `
                    <div class="event-meta-item">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <circle cx="12" cy="12" r="10"></circle>
                            <polyline points="12 6 12 12 16 14"></polyline>
                        </svg>
                        <span>${event.time}</span>
                    </div>
                    ` : ''}
                    ${event.location ? `
                    <div class="event-meta-item">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                            <circle cx="12" cy="10" r="3"></circle>
                        </svg>
                        <a href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(event.location)}" target="_blank" class="event-location-link">${event.location}</a>
                    </div>
                    ` : ''}
                </div>
                <p class="event-description">${event.description}</p>
                ${event.contactName || event.contactEmail || event.contactPhone ? `
                <div class="event-contact">
                    <strong>Contact:</strong> 
                    ${event.contactName ? event.contactName : ''}
                    ${event.contactEmail ? `<a href="mailto:${event.contactEmail}">${event.contactEmail}</a>` : ''}
                    ${event.contactPhone ? `<a href="tel:${event.contactPhone.replace(/\D/g, '')}">${event.contactPhone}</a>` : ''}
                </div>
                ` : ''}
                <!-- TODO: Re-enable once fixed. -->
                <!--<div class="event-calendar-section">
                    <span class="calendar-label">Add to Calendar:</span>
                    <div class="calendar-icons">
                        ${generateCalendarIconsHtml(event)}
                    </div>
                </div>-->
            </div>
        </div>
    `;
}

// Render pagination controls
function renderPagination() {
    const paginationContainer = document.getElementById('pagination');
    
    if (!paginationContainer || !nextPageToken) {
        if (paginationContainer) paginationContainer.innerHTML = '';
        return;
    }
    
    let html = '<div class="pagination-controls">';
    html += `<button class="pagination-btn" id="loadMoreBtn">Load More</button>`;
    html += '</div>';
    
    paginationContainer.innerHTML = html;
    loadMoreBtnRegistration().then();
}

async function loadMoreBtnRegistration() {
    const loadMoreBtn = document.getElementById('loadMoreBtn');
    if (!loadMoreBtn) return false;

    loadMoreBtn.onclick = async (event) => {
        event.preventDefault();
        const events = await loadEventsFromGoogle();
        currentPageEvents = [...currentPageEvents, ...events];
        renderEvents();
    }
}


// Render events to the page
function renderEvents() {
    const grid = document.getElementById('eventsGrid');
    const viewToggle = document.getElementById('viewToggle');
    
    if (!grid) {
        console.error('Events grid element not found');
        return;
    }
    
    // Update view toggle
    if (viewToggle) {
        const linkText = showPastEvents ? 'View Upcoming Events' : 'View Past Events';
        const linkUrl = showPastEvents ? 'events.html' : 'events.html?view=past';
        viewToggle.innerHTML = `<a href="${linkUrl}" class="view-toggle-link">${linkText}</a>`;
    }
    
    if (currentPageEvents.length === 0) {
        grid.innerHTML = `
            <div class="no-events-container">
                <p>No ${showPastEvents ? 'past' : 'upcoming'} events at this time.</p>
                ${!showPastEvents ? '<p>Check back soon for new events!</p>' : ''}
            </div>
        `;
        renderPagination();
        return;
    }
    
    grid.innerHTML = currentPageEvents.map(event => createEventCard(event)).join('');
    renderPagination();
    
    // Attach calendar icon event listeners
    // TODO: Fix/Re-enable
    // attachCalendarListeners();
}

// Initialize the events page
async function initializeEventsPage() {
    const eventsGrid = document.getElementById('eventsGrid');
    if (!eventsGrid) {
        return;
    }
    
    initializeViewMode();
    showLoading('eventsGrid', 'Loading events...');
    
    try {
        currentPageEvents = await loadEventsFromGoogle();
        renderEvents();
    } catch (error) {
        console.error('Failed to initialize events page:', error);
        showError('eventsGrid', 'Unable to load events.', "Please try again later.");
    }
}

// Run when DOM is loaded
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initializeEventsPage);
} else {
    initializeEventsPage()
        .then(() => console.log('Event loading complete'));
}
