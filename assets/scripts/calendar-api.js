
async function fetchEvents(showPastEvents = false, pageToken = null) {
    const now = new Date();

    // Midnight at the beginning of today (local time)
    const today = new Date(now);
    today.setHours(0, 0, 0, 0);

    const minDate = new Date(today);
    const maxDate = new Date(today);

    if (showPastEvents) {
        minDate.setMonth(minDate.getMonth() - 2);

        // Exclusive upper boundary: midnight today
        // This excludes all events occurring today
    } else {
        // Include all events today, regardless of start time
        maxDate.setMonth(maxDate.getMonth() + 2);
    }

    const params = new URLSearchParams({
        key: SITE_CONFIG.GCloudApiKey,
        timeMin: minDate.toISOString(),
        timeMax: maxDate.toISOString(),
        singleEvents: 'true',
        orderBy: 'startTime',
        maxResults: '5'
    });

    if (pageToken) {
        params.set('pageToken', pageToken);
    }

    const url = `https://www.googleapis.com/calendar/v3/calendars/${encodeURIComponent(SITE_CONFIG.CalendarId)}/events?${params}`;

    const response = await fetch(url);

    if (!response.ok) {
        throw new Error(`Google Calendar API error: ${response.status}`);
    }

    const data = await response.json();
    
    if (showPastEvents) {
        data.items = data.items.reverse();
    }

    return {
        events: data.items ?? [],
        next: data.nextPageToken ?? null
    };
}

async function fetchEventById(eventId) {
    const url =
        `https://www.googleapis.com/calendar/v3/calendars/${encodeURIComponent(SITE_CONFIG.CalendarId)}/events/` +
        `${encodeURIComponent(eventId)}` +
        `?key=${encodeURIComponent(SITE_CONFIG.GCloudApiKey)}`;

    return await fetch(url);
}
