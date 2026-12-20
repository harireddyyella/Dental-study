package org.dentalstudy.app;

import android.app.Activity;
import android.os.Bundle;
import android.webkit.WebResourceRequest;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.view.View;
import android.view.WindowInsets;
import android.webkit.JavascriptInterface;
import android.content.Intent;
import android.app.AlarmManager;
import android.app.PendingIntent;
import android.os.Build;
import android.provider.Settings;
import android.net.Uri;
import android.Manifest;
import android.content.pm.PackageManager;
import android.os.Build;

public final class MainActivity extends Activity {
    private WebView studyView;
    @Override public void onCreate(Bundle state) {
        super.onCreate(state);
        studyView = new WebView(this);
        // Some emulator GPU drivers can corrupt CSS/SVG layers in WebView. Software
        // compositing keeps the tooth illustration and splash animation stable.
        studyView.setLayerType(View.LAYER_TYPE_SOFTWARE, null);
        studyView.getSettings().setJavaScriptEnabled(true);
        studyView.getSettings().setDomStorageEnabled(true);
        studyView.addJavascriptInterface(new ReminderBridge(), "DentalReminders");
        if (Build.VERSION.SDK_INT >= 33 && checkSelfPermission(Manifest.permission.POST_NOTIFICATIONS) != PackageManager.PERMISSION_GRANTED) requestPermissions(new String[]{Manifest.permission.POST_NOTIFICATIONS}, 420);
        studyView.setWebViewClient(new WebViewClient() {
            @Override public boolean shouldOverrideUrlLoading(WebView view, WebResourceRequest request) {
                return !"file:///android_asset/index.html".equals(request.getUrl().toString());
            }
        });
        studyView.setBackgroundColor(0xfff5f3ec);
        if (Build.VERSION.SDK_INT >= 30) {
            getWindow().setDecorFitsSystemWindows(false);
            studyView.setOnApplyWindowInsetsListener((v, insets) -> {
                android.graphics.Insets bars = insets.getInsets(WindowInsets.Type.systemBars() | WindowInsets.Type.displayCutout());
                v.setPadding(bars.left, bars.top, bars.right, bars.bottom);
                return WindowInsets.CONSUMED;
            });
        }
        setContentView(studyView);
        getWindow().setStatusBarColor(0xfff5f3ec);
        getWindow().setNavigationBarColor(0xfff5f3ec);
        getWindow().getDecorView().setSystemUiVisibility(View.SYSTEM_UI_FLAG_LIGHT_STATUS_BAR | (Build.VERSION.SDK_INT >= 26 ? View.SYSTEM_UI_FLAG_LIGHT_NAVIGATION_BAR : 0));
        studyView.loadUrl("file:///android_asset/index.html");
    }
    private final class ReminderBridge {
        @JavascriptInterface public void schedule(String title, long whenMillis) {
            AlarmManager alarm = (AlarmManager) getSystemService(ALARM_SERVICE);
            Intent intent = new Intent(MainActivity.this, ReminderReceiver.class).putExtra("title", title);
            int id = (int)(whenMillis ^ title.hashCode());
            PendingIntent pending = PendingIntent.getBroadcast(MainActivity.this, id, intent, PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE);
            if (Build.VERSION.SDK_INT >= 31 && !alarm.canScheduleExactAlarms()) {
                startActivity(new Intent(Settings.ACTION_REQUEST_SCHEDULE_EXACT_ALARM, Uri.parse("package:" + getPackageName())));
                alarm.set(AlarmManager.RTC_WAKEUP, whenMillis, pending);
            } else if (Build.VERSION.SDK_INT >= 23) alarm.setExactAndAllowWhileIdle(AlarmManager.RTC_WAKEUP, whenMillis, pending);
            else alarm.setExact(AlarmManager.RTC_WAKEUP, whenMillis, pending);
        }
    }
    @Override public void onBackPressed() {
        studyView.evaluateJavascript("backToHome()", result -> {
            if (!"true".equals(result)) finish();
        });
    }
    @Override protected void onDestroy() {
        if (studyView != null) studyView.destroy();
        super.onDestroy();
    }
}
