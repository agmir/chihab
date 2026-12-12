import {useEffect, useState} from 'react';
import type {Habit} from '../types/habipal';
import {getLocalDateKey, isHabitScheduledForDate} from '../utils/date';

export type NotificationStatus = 'unsupported' | 'default' | 'granted' | 'denied';

export function getBrowserNotificationStatus(): NotificationStatus {
  if (typeof window === 'undefined' || typeof Notification === 'undefined') {
    return 'unsupported';
  }
  return Notification.permission;
}

export function useHabitReminders(
  habits: Habit[],
  completedTodayIds: string[],
  enabled: boolean,
  companionName: string,
) {
  const [permission, setPermission] = useState<NotificationStatus>(() => getBrowserNotificationStatus());

  const requestPermission = async (): Promise<NotificationStatus> => {
    if (typeof Notification === 'undefined') {
      setPermission('unsupported');
      return 'unsupported';
    }
    try {
      const result = await Notification.requestPermission();
      setPermission(result);
      return result;
    } catch {
      return permission;
    }
  };

  useEffect(() => {
    if (!enabled || permission !== 'granted') return;

    const sentToday = new Set<string>();

    const checkReminders = () => {
      const now = new Date();
      const todayKey = getLocalDateKey(now);
      const hhmm = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;

      for (const habit of habits) {
        if (!habit.reminderTime) continue;
        if (!isHabitScheduledForDate(habit, todayKey)) continue;
        if (completedTodayIds.includes(habit.id)) continue;
        const key = `${todayKey}_${habit.id}_${habit.reminderTime}`;
        if (habit.reminderTime === hhmm && !sentToday.has(key)) {
          sentToday.add(key);
          try {
            new Notification(`${habit.emoji} ${habit.title}`, {
              body: companionName,
              icon: '/pwa-192x192.png',
            });
          } catch {
            // Gracefully ignore notification dispatch restrictions
          }
        }
      }
    };

    const timer = window.setInterval(checkReminders, 30000);
    checkReminders();
    return () => window.clearInterval(timer);
  }, [habits, completedTodayIds, enabled, permission, companionName]);

  return {permission, requestPermission};
}
