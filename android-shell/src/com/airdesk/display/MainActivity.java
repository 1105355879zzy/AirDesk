package com.airdesk.display;

import android.annotation.SuppressLint;
import android.app.Activity;
import android.content.Intent;
import android.content.SharedPreferences;
import android.content.pm.ActivityInfo;
import android.content.res.Configuration;
import android.graphics.Color;
import android.graphics.Typeface;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.os.Handler;
import android.os.Looper;
import android.util.TypedValue;
import android.view.Gravity;
import android.view.View;
import android.view.ViewGroup;
import android.view.WindowInsets;
import android.view.WindowInsetsController;
import android.view.WindowManager;
import android.webkit.JavascriptInterface;
import android.webkit.WebChromeClient;
import android.webkit.WebResourceError;
import android.webkit.WebResourceRequest;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.FrameLayout;
import android.widget.LinearLayout;
import android.widget.TextView;
import android.widget.Toast;

public class MainActivity extends Activity {
    private static final String DEFAULT_URL = "http://127.0.0.1:18720";
    private static final String PREFS_NAME = "airdesk_prefs";
    private static final String KEY_ORIENTATION = "orientation";
    private static final long RETRY_DELAY_MS = 2000L;
    private static final long DOUBLE_BACK_MS = 1800L;

    private WebView webView;
    private View overlay;
    private TextView statusText;
    private final Handler handler = new Handler(Looper.getMainLooper());
    private String targetUrl = DEFAULT_URL;
    private String orientationMode = "auto";
    private boolean pageHadError = false;
    private long lastBackAt = 0L;

    private final Runnable retryRunnable = new Runnable() {
        @Override
        public void run() {
            if (webView != null) {
                pageHadError = false;
                webView.loadUrl(targetUrl);
            }
        }
    };

    @SuppressLint("SetJavaScriptEnabled")
    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        getWindow().addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.P) {
            WindowManager.LayoutParams lp = getWindow().getAttributes();
            lp.layoutInDisplayCutoutMode = WindowManager.LayoutParams.LAYOUT_IN_DISPLAY_CUTOUT_MODE_SHORT_EDGES;
            getWindow().setAttributes(lp);
        }

        targetUrl = resolveUrl(getIntent(), DEFAULT_URL);
        SharedPreferences prefs = getSharedPreferences(PREFS_NAME, MODE_PRIVATE);
        orientationMode = normalizeOrientation(prefs.getString(KEY_ORIENTATION, "auto"));
        String intentOrient = getIntent() != null ? getIntent().getStringExtra("orientation") : null;
        if (intentOrient != null && !intentOrient.isEmpty()) {
            orientationMode = normalizeOrientation(intentOrient);
            prefs.edit().putString(KEY_ORIENTATION, orientationMode).apply();
        }
        applyOrientation(orientationMode);

        FrameLayout root = new FrameLayout(this);
        root.setBackgroundColor(Color.parseColor("#07080B"));

        webView = new WebView(this);
        webView.setBackgroundColor(Color.parseColor("#07080B"));
        webView.setOverScrollMode(View.OVER_SCROLL_NEVER);
        webView.setVerticalScrollBarEnabled(false);
        webView.setHorizontalScrollBarEnabled(false);

        WebSettings settings = webView.getSettings();
        settings.setJavaScriptEnabled(true);
        settings.setDomStorageEnabled(true);
        settings.setDatabaseEnabled(true);
        settings.setMediaPlaybackRequiresUserGesture(false);
        settings.setUseWideViewPort(true);
        settings.setLoadWithOverviewMode(true);
        settings.setCacheMode(WebSettings.LOAD_DEFAULT);
        settings.setSupportZoom(false);
        settings.setBuiltInZoomControls(false);
        settings.setDisplayZoomControls(false);

        webView.addJavascriptInterface(new NativeBridge(), "AirDeskNative");
        webView.setWebChromeClient(new WebChromeClient());
        webView.setWebViewClient(new WebViewClient() {
            @Override
            public boolean shouldOverrideUrlLoading(WebView view, WebResourceRequest request) {
                return false;
            }

            @Override
            public void onReceivedError(WebView view, WebResourceRequest request, WebResourceError error) {
                if (request != null && request.isForMainFrame()) {
                    handleLoadFailure();
                }
            }

            @Override
            public void onPageFinished(WebView view, String url) {
                if (!pageHadError && url != null && !url.startsWith("about:")) {
                    hideOverlay();
                }
            }
        });

        root.addView(webView, new FrameLayout.LayoutParams(
                ViewGroup.LayoutParams.MATCH_PARENT,
                ViewGroup.LayoutParams.MATCH_PARENT));

        overlay = buildConnectingOverlay();
        root.addView(overlay, new FrameLayout.LayoutParams(
                ViewGroup.LayoutParams.MATCH_PARENT,
                ViewGroup.LayoutParams.MATCH_PARENT));

        setContentView(root);
        enterImmersive();
        webView.loadUrl(targetUrl);
    }

    private View buildConnectingOverlay() {
        LinearLayout box = new LinearLayout(this);
        box.setOrientation(LinearLayout.VERTICAL);
        box.setGravity(Gravity.CENTER);
        box.setBackgroundColor(Color.parseColor("#07080B"));

        TextView title = new TextView(this);
        title.setText("AirDesk");
        title.setTextColor(Color.parseColor("#E6ECF5"));
        title.setTextSize(TypedValue.COMPLEX_UNIT_SP, 28);
        title.setTypeface(Typeface.create("sans-serif-light", Typeface.NORMAL));
        title.setLetterSpacing(0.08f);
        title.setGravity(Gravity.CENTER);
        box.addView(title);

        statusText = new TextView(this);
        statusText.setText("正在连接电脑端服务…");
        statusText.setTextColor(Color.parseColor("#7A869A"));
        statusText.setTextSize(TypedValue.COMPLEX_UNIT_SP, 13);
        statusText.setGravity(Gravity.CENTER);
        LinearLayout.LayoutParams lp = new LinearLayout.LayoutParams(
                ViewGroup.LayoutParams.WRAP_CONTENT,
                ViewGroup.LayoutParams.WRAP_CONTENT);
        lp.topMargin = dp(12);
        box.addView(statusText, lp);

        return box;
    }

    private void handleLoadFailure() {
        pageHadError = true;
        showOverlay("等待电脑端 AirDesk 服务就绪，自动重连中…");
        handler.removeCallbacks(retryRunnable);
        handler.postDelayed(retryRunnable, RETRY_DELAY_MS);
    }

    private void showOverlay(String message) {
        if (statusText != null) {
            statusText.setText(message);
        }
        if (overlay != null) {
            overlay.animate().cancel();
            overlay.setAlpha(1f);
            overlay.setVisibility(View.VISIBLE);
        }
    }

    private void hideOverlay() {
        if (overlay != null && overlay.getVisibility() == View.VISIBLE) {
            overlay.animate()
                    .alpha(0f)
                    .setDuration(320L)
                    .withEndAction(() -> overlay.setVisibility(View.GONE))
                    .start();
        }
    }

    private String resolveUrl(Intent intent, String fallback) {
        if (intent == null) {
            return fallback;
        }
        String extra = intent.getStringExtra("url");
        if (extra != null && (extra.startsWith("http://") || extra.startsWith("https://"))) {
            return extra;
        }
        Uri data = intent.getData();
        if (data != null && ("http".equals(data.getScheme()) || "https".equals(data.getScheme()))) {
            return data.toString();
        }
        return fallback;
    }

    @Override
    protected void onNewIntent(Intent intent) {
        super.onNewIntent(intent);
        setIntent(intent);
        String nextUrl = resolveUrl(intent, targetUrl);
        boolean forceReload = intent != null && intent.getBooleanExtra("reload", false);
        if (!nextUrl.equals(targetUrl)) {
            targetUrl = nextUrl;
            pageHadError = false;
            showOverlay("正在切换到新地址…");
            handler.removeCallbacks(retryRunnable);
            webView.loadUrl(targetUrl);
        } else if (forceReload || pageHadError) {
            pageHadError = false;
            handler.removeCallbacks(retryRunnable);
            webView.loadUrl(targetUrl);
        }
        String intentOrient = intent != null ? intent.getStringExtra("orientation") : null;
        if (intentOrient != null && !intentOrient.isEmpty()) {
            setOrientationMode(intentOrient);
        }
        enterImmersive();
    }

    @Override
    public void onConfigurationChanged(Configuration newConfig) {
        super.onConfigurationChanged(newConfig);
        enterImmersive();
    }

    private String normalizeOrientation(String mode) {
        if ("landscape".equalsIgnoreCase(mode)) {
            return "landscape";
        }
        if ("portrait".equalsIgnoreCase(mode)) {
            return "portrait";
        }
        return "auto";
    }

    private void applyOrientation(String mode) {
        String normalized = normalizeOrientation(mode);
        if ("landscape".equals(normalized)) {
            setRequestedOrientation(ActivityInfo.SCREEN_ORIENTATION_SENSOR_LANDSCAPE);
        } else if ("portrait".equals(normalized)) {
            setRequestedOrientation(ActivityInfo.SCREEN_ORIENTATION_SENSOR_PORTRAIT);
        } else {
            setRequestedOrientation(ActivityInfo.SCREEN_ORIENTATION_FULL_SENSOR);
        }
    }

    private void setOrientationMode(String mode) {
        String normalized = normalizeOrientation(mode);
        orientationMode = normalized;
        getSharedPreferences(PREFS_NAME, MODE_PRIVATE)
                .edit()
                .putString(KEY_ORIENTATION, normalized)
                .apply();
        runOnUiThread(() -> {
            applyOrientation(normalized);
            enterImmersive();
        });
    }

    private final class NativeBridge {
        @JavascriptInterface
        public boolean isNativeApp() {
            return true;
        }

        @JavascriptInterface
        public String getOrientation() {
            return orientationMode;
        }

        @JavascriptInterface
        public void setOrientation(String mode) {
            setOrientationMode(mode);
        }
    }

    @Override
    protected void onResume() {
        super.onResume();
        if (webView != null) {
            webView.onResume();
        }
        enterImmersive();
    }

    @Override
    protected void onPause() {
        if (webView != null) {
            webView.onPause();
        }
        super.onPause();
    }

    @Override
    public void onWindowFocusChanged(boolean hasFocus) {
        super.onWindowFocusChanged(hasFocus);
        if (hasFocus) {
            enterImmersive();
        }
    }

    @Override
    @SuppressWarnings("deprecation")
    public void onBackPressed() {
        long now = System.currentTimeMillis();
        if (now - lastBackAt <= DOUBLE_BACK_MS) {
            super.onBackPressed();
        } else {
            lastBackAt = now;
            Toast.makeText(this, "再滑一次退出 AirDesk", Toast.LENGTH_SHORT).show();
        }
    }

    @Override
    protected void onDestroy() {
        handler.removeCallbacks(retryRunnable);
        if (webView != null) {
            webView.destroy();
            webView = null;
        }
        super.onDestroy();
    }

    private void enterImmersive() {
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.R) {
            getWindow().setDecorFitsSystemWindows(false);
            WindowInsetsController controller = getWindow().getInsetsController();
            if (controller != null) {
                controller.hide(WindowInsets.Type.statusBars() | WindowInsets.Type.navigationBars());
                controller.setSystemBarsBehavior(
                        WindowInsetsController.BEHAVIOR_SHOW_TRANSIENT_BARS_BY_SWIPE);
            }
        } else {
            @SuppressWarnings("deprecation")
            int flags = View.SYSTEM_UI_FLAG_IMMERSIVE_STICKY
                    | View.SYSTEM_UI_FLAG_FULLSCREEN
                    | View.SYSTEM_UI_FLAG_HIDE_NAVIGATION
                    | View.SYSTEM_UI_FLAG_LAYOUT_STABLE
                    | View.SYSTEM_UI_FLAG_LAYOUT_HIDE_NAVIGATION
                    | View.SYSTEM_UI_FLAG_LAYOUT_FULLSCREEN;
            getWindow().getDecorView().setSystemUiVisibility(flags);
        }
    }

    private int dp(int value) {
        return Math.round(TypedValue.applyDimension(
                TypedValue.COMPLEX_UNIT_DIP, value, getResources().getDisplayMetrics()));
    }
}
