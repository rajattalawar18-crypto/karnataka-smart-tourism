const SAVED_TRIPS_KEY = 'karnataka_smart_tourism_saved_trips';
const FAVORITES_KEY = 'karnataka_smart_tourism_favorites';

export function getSavedTripsLocal() {
  try {
    const data = localStorage.getItem(SAVED_TRIPS_KEY);
    return data ? JSON.parse(data) : [];
  } catch (e) {
    console.error('Error reading saved trips from localStorage', e);
    return [];
  }
}

export function saveTripLocal(trip) {
  try {
    const trips = getSavedTripsLocal();
    const existingIndex = trips.findIndex(t => t.id === trip.id);
    if (existingIndex >= 0) {
      trips[existingIndex] = trip;
    } else {
      trips.unshift({ ...trip, id: trip.id || Date.now() });
    }
    localStorage.setItem(SAVED_TRIPS_KEY, JSON.stringify(trips));
    return trips;
  } catch (e) {
    console.error('Error saving trip to localStorage', e);
    return [];
  }
}

export function deleteTripLocal(tripId) {
  try {
    const trips = getSavedTripsLocal().filter(t => t.id !== tripId);
    localStorage.setItem(SAVED_TRIPS_KEY, JSON.stringify(trips));
    return trips;
  } catch (e) {
    console.error('Error deleting trip from localStorage', e);
    return [];
  }
}

export function getFavorites() {
  try {
    const data = localStorage.getItem(FAVORITES_KEY);
    return data ? JSON.parse(data) : [];
  } catch (e) {
    return [];
  }
}

export function toggleFavorite(destinationSlug) {
  try {
    const favs = getFavorites();
    let updated;
    if (favs.includes(destinationSlug)) {
      updated = favs.filter(s => s !== destinationSlug);
    } else {
      updated = [...favs, destinationSlug];
    }
    localStorage.setItem(FAVORITES_KEY, JSON.stringify(updated));
    return updated;
  } catch (e) {
    return [];
  }
}
