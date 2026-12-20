package org.dentalstudy.app;

import android.app.NotificationChannel;
import android.app.NotificationManager;
import android.app.PendingIntent;
import android.content.BroadcastReceiver;
import android.content.Context;
import android.content.Intent;
import android.os.Build;
import android.speech.tts.TextToSpeech;
import android.media.AudioAttributes;
import android.media.RingtoneManager;
import java.util.Locale;
import androidx.core.app.NotificationCompat;

public final class ReminderReceiver extends BroadcastReceiver {
    private static final String CHANNEL = "study_reminders";
    @Override public void onReceive(Context context, Intent intent) {
        String incomingTitle = intent.getStringExtra("title");
        final String title = (incomingTitle == null || incomingTitle.trim().isEmpty()) ? "Dental Study reminder" : incomingTitle;
        NotificationManager manager = (NotificationManager) context.getSystemService(Context.NOTIFICATION_SERVICE);
        if (Build.VERSION.SDK_INT >= 26) {
            NotificationChannel channel = new NotificationChannel(CHANNEL, "Study reminders", NotificationManager.IMPORTANCE_HIGH);
            channel.setSound(RingtoneManager.getDefaultUri(RingtoneManager.TYPE_NOTIFICATION), new AudioAttributes.Builder().setUsage(AudioAttributes.USAGE_NOTIFICATION).build());
            manager.createNotificationChannel(channel);
        }
        Intent open = new Intent(context, MainActivity.class);
        PendingIntent pending = PendingIntent.getActivity(context, 0, open, PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE);
        NotificationCompat.Builder notification = new NotificationCompat.Builder(context, CHANNEL)
                .setSmallIcon(org.dentalstudy.app.R.drawable.tooth)
                .setContentTitle("Dental Study")
                .setContentText(title)
                .setStyle(new NotificationCompat.BigTextStyle().bigText(title))
                .setSound(RingtoneManager.getDefaultUri(RingtoneManager.TYPE_NOTIFICATION)).setContentIntent(pending).setAutoCancel(true).setPriority(NotificationCompat.PRIORITY_HIGH);
        manager.notify((int) (System.currentTimeMillis() & 0x7fffffff), notification.build());
        final TextToSpeech[] voice = new TextToSpeech[1];
        voice[0] = new TextToSpeech(context.getApplicationContext(), status -> {
            if (status == TextToSpeech.SUCCESS) {
                voice[0].setLanguage(Locale.getDefault());
                voice[0].speak(title, TextToSpeech.QUEUE_FLUSH, null, "dental-study-reminder");
            }
        });
    }
}
