async function fetchEvents(showPastEvents = false) {
    const now = new Date();
    const minDate = new Date(now);
    const maxDate = new Date(now);

    if (showPastEvents) {
        // Start two months ago
        minDate.setMonth(minDate.getMonth() - 2);

        // End at midnight today (exclusive)
        maxDate.setHours(0, 0, 0, 0);
    } else {
        // Start at the current time
        maxDate.setMonth(maxDate.getMonth() + 2);
    }

    const url =
        `https://www.googleapis.com/calendar/v3/calendars/${encodeURIComponent(SITE_CONFIG.CalendarId)}/events?` +
        `key=${encodeURIComponent(SITE_CONFIG.GCloudApiKey)}` +
        `&timeMin=${encodeURIComponent(minDate.toISOString())}` +
        `&timeMax=${encodeURIComponent(maxDate.toISOString())}` +
        `&singleEvents=true` +
        `&orderBy=startTime`;

    const response = await fetch(url);

    if (response.ok) {
        const data = await response.json();
        return data.items ?? [];
    }

    return [];
}

async function fetchEventById(eventId) {
    const url =
        `https://www.googleapis.com/calendar/v3/calendars/${encodeURIComponent(SITE_CONFIG.CalendarId)}/events/` +
        `${encodeURIComponent(eventId)}` +
        `?key=${encodeURIComponent(SITE_CONFIG.GCloudApiKey)}`;

    return await fetch(url);
}