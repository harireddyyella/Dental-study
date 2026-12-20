package org.dentalstudy.app;

import android.app.*;
import android.content.*;
import java.util.*;

public final class RestoreReminders extends BroadcastReceiver {
    private static SharedPreferences prefs(Context c) {
        return c.getSharedPreferences("alerts", Context.MODE_PRIVATE);
    }
    private static String key(long time, int hour) {
        return hour < 0 ? "at:" + time : "daily:" + hour;
    }
    private static PendingIntent alarm(Context c, String id, String title) {
        Intent intent = new Intent(c, ReminderReceiver.class).setAction(id).putExtra("title", title);
        return PendingIntent.getBroadcast(c, id.hashCode(), intent,
            PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE);
    }
    static void save(Context c, String title, long time, int hour) {
        String id = key(time, hour);
        prefs(c).edit().putString(id, title).apply();
        schedule(c, id, title);
    }
    static void cancel(Context c, String title, long time, int hour) {
        String id = key(time, hour);
        prefs(c).edit().remove(id).apply();
        AlarmManager manager = c.getSystemService(AlarmManager.class);
        manager.cancel(alarm(c, id, title));
        // Include any one-off alarm from the first app version.
        manager.cancel(PendingIntent.getBroadcast(c, (int)(time ^ title.hashCode()),
            new Intent(c, ReminderReceiver.class), PendingIntent.FLAG_IMMUTABLE));
    }
    static boolean delivered(Context c, String id) {
        if (id == null) return true;
        String title = prefs(c).getString(id, null);
        if (title == null) return false;
        if (id.startsWith("daily:")) schedule(c, id, title);
        else prefs(c).edit().remove(id).apply();
        return true;
    }
    private static void schedule(Context c, String id, String title) {
        long time = Long.parseLong(id.substring(id.indexOf(':') + 1));
        if (id.startsWith("daily:")) {
            Calendar next = Calendar.getInstance();
            next.set(Calendar.HOUR_OF_DAY, (int) time);
            next.set(Calendar.MINUTE, 0);
            next.set(Calendar.SECOND, 0);
            next.set(Calendar.MILLISECOND, 0);
            if (next.getTimeInMillis() <= System.currentTimeMillis()) next.add(Calendar.DATE, 1);
            time = next.getTimeInMillis();
        }
        if (time <= System.currentTimeMillis()) { prefs(c).edit().remove(id).apply(); return; }
        c.getSystemService(AlarmManager.class).setAndAllowWhileIdle(AlarmManager.RTC_WAKEUP,
            time, alarm(c, id, title));
    }
    @Override public void onReceive(Context context, Intent intent) {
        for (Map.Entry<String, ?> entry : prefs(context).getAll().entrySet())
            schedule(context, entry.getKey(), (String) entry.getValue());
    }
}
