/* Event configuration */

export const EVENT_CONFIG = {
  eventTypes: ['CREATED', 'UPDATED', 'DELETED'],
  defaultNotificationChannel: 'email',
  retryAttempts: 3,
  retryDelay: 5000
};

export function handleEvent(eventType: string, payload: any) {
  // Logic to handle events based on the above configuration
}
