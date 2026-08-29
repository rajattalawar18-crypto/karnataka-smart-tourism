const API_BASE = 'http://127.0.0.1:8000/api';

export const api = {
  // Destinations
  async getDestinations(params = {}) {
    const query = new URLSearchParams();
    if (params.q) query.append('q', params.q);
    if (params.category && params.category !== 'All') query.append('category', params.category);
    if (params.district && params.district !== 'All') query.append('district', params.district);
    if (params.max_budget) query.append('max_budget', params.max_budget);
    if (params.max_distance) query.append('max_distance', params.max_distance);
    if (params.sort_by) query.append('sort_by', params.sort_by);

    const res = await fetch(API_BASE + '/destinations?' + query.toString());
    if (!res.ok) throw new Error('Failed to fetch destinations');
    return res.json();
  },

  async getDestination(slugOrId) {
    const res = await fetch(API_BASE + '/destinations/' + slugOrId);
    if (!res.ok) throw new Error('Failed to fetch destination details');
    return res.json();
  },

  async getCategories() {
    const res = await fetch(API_BASE + '/destinations/categories');
    if (!res.ok) throw new Error('Failed to fetch categories');
    return res.json();
  },

  async getDistricts() {
    const res = await fetch(API_BASE + '/destinations/districts');
    if (!res.ok) throw new Error('Failed to fetch districts');
    return res.json();
  },

  async createDestination(data) {
    const res = await fetch(API_BASE + '/destinations', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    if (!res.ok) throw new Error('Failed to create destination');
    return res.json();
  },

  async updateDestination(id, data) {
    const res = await fetch(API_BASE + '/destinations/' + id, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    if (!res.ok) throw new Error('Failed to update destination');
    return res.json();
  },

  async deleteDestination(id) {
    const res = await fetch(API_BASE + '/destinations/' + id, {
      method: 'DELETE',
    });
    if (!res.ok) throw new Error('Failed to delete destination');
    return res.json();
  },

  // Smart Planner Engine
  async generatePlan(payload) {
    const res = await fetch(API_BASE + '/planner/generate', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    if (!res.ok) throw new Error('Failed to generate personalized itinerary');
    return res.json();
  },

  async getRecommendations(payload) {
    const res = await fetch(API_BASE + '/planner/recommendations', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    if (!res.ok) throw new Error('Failed to fetch recommendations');
    return res.json();
  },

  // Saved Trips
  async getTrips() {
    const res = await fetch(API_BASE + '/trips');
    if (!res.ok) throw new Error('Failed to fetch saved trips');
    return res.json();
  },

  async saveTrip(payload) {
    const res = await fetch(API_BASE + '/trips', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    if (!res.ok) throw new Error('Failed to save trip');
    return res.json();
  },

  async deleteTrip(id) {
    const res = await fetch(API_BASE + '/trips/' + id, {
      method: 'DELETE',
    });
    if (!res.ok) throw new Error('Failed to delete trip');
    return res.json();
  },

  // Surveys & Analytics
  async submitSurvey(payload) {
    const res = await fetch(API_BASE + '/surveys', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    if (!res.ok) throw new Error('Failed to submit survey');
    return res.json();
  },

  async getSurveys() {
    const res = await fetch(API_BASE + '/surveys');
    if (!res.ok) throw new Error('Failed to fetch survey responses');
    return res.json();
  },

  async getSurveyStats() {
    const res = await fetch(API_BASE + '/surveys/statistics');
    if (!res.ok) throw new Error('Failed to fetch survey statistics');
    return res.json();
  },

  // Admin
  async getAdminStats() {
    const res = await fetch(API_BASE + '/admin/stats');
    if (!res.ok) throw new Error('Failed to fetch admin stats');
    return res.json();
  },

  async resetDemoData() {
    const res = await fetch(API_BASE + '/admin/reset-demo-data', {
      method: 'POST',
    });
    if (!res.ok) throw new Error('Failed to reset demo data');
    return res.json();
  },
};
