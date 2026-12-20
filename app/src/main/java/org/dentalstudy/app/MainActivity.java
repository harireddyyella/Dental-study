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
import android.os.Build;
import android.Manifest;
import android.content.pm.PackageManager;
import android.webkit.WebChromeClient;
import android.widget.FrameLayout;
import android.widget.Toast;

public final class MainActivity extends Activity {
    private WebView studyView;
    private StudyTools tools;
    @Override public void onCreate(Bundle state) {
        super.onCreate(state);
        studyView = new WebView(this);
        // Some emulator GPU drivers can corrupt CSS/SVG layers in WebView. Software
        // compositing keeps the tooth illustration and splash animation stable.
        studyView.setLayerType(View.LAYER_TYPE_SOFTWARE, null);
        studyView.getSettings().setJavaScriptEnabled(true);
        studyView.getSettings().setDomStorageEnabled(true);
        studyView.addJavascriptInterface(new ReminderBridge(), "DentalReminders");
        studyView.getSettings().setAllowFileAccess(false);
        studyView.getSettings().setAllowContentAccess(false);
        studyView.getSettings().setBlockNetworkLoads(true);
        studyView.setWebChromeClient(new WebChromeClient());
        tools = new StudyTools(this, studyView);
        studyView.addJavascriptInterface(tools, "Study");
        studyView.setWebViewClient(new WebViewClient() {
            @Override public boolean shouldOverrideUrlLoading(WebView view, WebResourceRequest request) {
                return !"file:///android_asset/index.html".equals(request.getUrl().toString());
            }
        });
        studyView.setBackgroundColor(0xfff5f3ec);
        FrameLayout frame = new FrameLayout(this);
        frame.addView(studyView);
        if (Build.VERSION.SDK_INT >= 30) {
            getWindow().setDecorFitsSystemWindows(false);
            frame.setOnApplyWindowInsetsListener((v, insets) -> {
                android.graphics.Insets bars = insets.getInsets(WindowInsets.Type.systemBars() | WindowInsets.Type.displayCutout() | WindowInsets.Type.ime());
                v.setPadding(bars.left, bars.top, bars.right, bars.bottom);
                return WindowInsets.CONSUMED;
            });
        }
        setContentView(frame);
        getWindow().setStatusBarColor(0xfff5f3ec);
        getWindow().setNavigationBarColor(0xfff5f3ec);
        getWindow().getDecorView().setSystemUiVisibility(View.SYSTEM_UI_FLAG_LIGHT_STATUS_BAR | (Build.VERSION.SDK_INT >= 26 ? View.SYSTEM_UI_FLAG_LIGHT_NAVIGATION_BAR : 0));
        studyView.loadUrl("file:///android_asset/index.html");
    }
    @Override protected void onActivityResult(int code, int result, Intent data) {
        super.onActivityResult(code, result, data);
        tools.handleResult(code, result, data);
    }
    private final class ReminderBridge {
        @JavascriptInterface public void schedule(String title, long when, int hour) {
            RestoreReminders.save(MainActivity.this, title, when, hour);
            if (Build.VERSION.SDK_INT >= 33 && checkSelfPermission(Manifest.permission.POST_NOTIFICATIONS)
                    != PackageManager.PERMISSION_GRANTED) {
                runOnUiThread(() -> requestPermissions(new String[]{Manifest.permission.POST_NOTIFICATIONS}, 420));
            }
        }
        @JavascriptInterface public void cancel(String title, long when, int hour) {
            RestoreReminders.cancel(MainActivity.this, title, when, hour);
        }
    }
    @Override public void onRequestPermissionsResult(int code, String[] permissions, int[] results) {
        super.onRequestPermissionsResult(code, permissions, results);
        if (code == 420 && (results.length == 0 || results[0] != PackageManager.PERMISSION_GRANTED))
            Toast.makeText(this, "Enable notifications in Settings to hear reminders.", Toast.LENGTH_LONG).show();
    }
    @Override public void onBackPressed() {
        studyView.evaluateJavascript("backToHome()", result -> {
            if (!"true".equals(result)) finish();
        });
    }
    @Override protected void onDestroy() {
        if (tools != null) tools.close();
        if (studyView != null) studyView.destroy();
        super.onDestroy();
    }
}
