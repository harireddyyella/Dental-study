package org.dentalstudy.app;

import android.app.Activity;
import android.os.Bundle;
import android.webkit.WebResourceRequest;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.view.View;
import android.view.WindowInsets;
import android.os.Build;

public final class MainActivity extends Activity {
    private WebView studyView;
    @Override public void onCreate(Bundle state) {
        super.onCreate(state);
        studyView = new WebView(this);
        studyView.getSettings().setJavaScriptEnabled(true);
        studyView.getSettings().setDomStorageEnabled(true);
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
