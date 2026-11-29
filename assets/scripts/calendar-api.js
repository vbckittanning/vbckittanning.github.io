async function fetchCurrentEvents() {
    const now = new Date();
    const maxDate = new Date();
    let events = [];
    maxDate.setMonth(maxDate.getMonth() + 2); // Add 2 months

    const url =
        `https://www.googleapis.com/calendar/v3/calendars/${encodeURIComponent(SITE_CONFIG.CalendarId)}/events?` +
        `key=${encodeURIComponent(SITE_CONFIG.GCloudApiKey)}` +
        `&timeMin=${encodeURIComponent(now.toISOString())}` +
        `&timeMax=${encodeURIComponent(maxDate.toISOString())}` +
        `&singleEvents=true` +
        `&orderBy=startTime`;

    const response = await fetch(url);

    if(response.ok) {
        events = await response.json();
    }

    return events.items;
}

async function fetchEventById(eventId) {
    const url =
        `https://www.googleapis.com/calendar/v3/calendars/${encodeURIComponent(SITE_CONFIG.CalendarId)}/events/` +
        `${encodeURIComponent(eventId)}` +
        `?key=${encodeURIComponent(SITE_CONFIG.GCloudApiKey)}`;

    return await fetch(url);
}