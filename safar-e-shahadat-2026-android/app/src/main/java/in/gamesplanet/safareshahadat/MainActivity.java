package in.gamesplanet.safareshahadat;

import android.app.Activity;
import android.os.Bundle;
import android.content.Intent;
import android.Manifest;
import android.content.pm.PackageManager;
import java.util.Arrays;
import android.net.Uri;
import android.graphics.Color;
import android.view.View;
import android.view.ViewGroup;
import android.widget.LinearLayout;
import android.widget.TextView;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.webkit.WebChromeClient;
import android.webkit.WebResourceRequest;
import android.webkit.CookieManager;
import android.webkit.WebSettings;
import android.webkit.PermissionRequest;

public final class MainActivity extends Activity {
  private static final String HOME = "https://gamesplanet13.github.io/Gamesplanet_in/poh-samagam/";
  private static final String HARJAS = HOME + "harjas/";
  private static final String DASVANDH = HOME + "dasvandh/";
  private static final String SANGAT = "https://gamesplanet13.github.io/gurbanisearch/sangat.html";
  private static final String CONTROL = HOME + "?control=1";
  private static final int REQUEST_MIC = 819;
  private WebView web;
  private PermissionRequest microphoneRequest;
  private TextView homeTab, harjasTab, sangatTab;
  private boolean inSangat = false;
  private boolean inHarjas = false;
  private Updater updater;

  @Override public void onCreate(Bundle state) {
    super.onCreate(state);
    getWindow().setStatusBarColor(Color.rgb(15,45,54));
    getWindow().setNavigationBarColor(Color.rgb(14,39,47));

    LinearLayout root = new LinearLayout(this);
    root.setOrientation(LinearLayout.VERTICAL);
    root.setBackgroundColor(Color.rgb(249,246,238));
    LinearLayout top = new LinearLayout(this);
    top.setPadding(dp(12),dp(10),dp(12),dp(10));
    top.setBackgroundColor(Color.rgb(17,52,61));
    TextView title = new TextView(this);
    title.setText(BuildConfig.IS_CONTROL ? "ਪੋਹ ਸਮਾਗਮ ਕੰਟਰੋਲ" : "ੴ  Akal Ji Sahai");
    title.setTextColor(Color.WHITE);
    title.setTextSize(20);
    title.setTypeface(null,1);
    top.addView(title,new LinearLayout.LayoutParams(0,-2,1));
    TextView updateButton = new TextView(this);
    updateButton.setText("↻ Update");
    updateButton.setTextColor(Color.rgb(244,214,162));
    updateButton.setTextSize(14);
    updateButton.setPadding(dp(12),dp(8),dp(4),dp(8));
    top.addView(updateButton);
    if (BuildConfig.IS_CONTROL) {
      updateButton.setVisibility(View.GONE);
    } else {
      updater = new Updater(this);
      updateButton.setOnClickListener(v -> updater.check(true));
    }
    root.addView(top);

    web = new WebView(this);
    WebSettings settings = web.getSettings();
    settings.setJavaScriptEnabled(true);
    settings.setDomStorageEnabled(true);
    settings.setLoadsImagesAutomatically(true);
    settings.setMediaPlaybackRequiresUserGesture(true);
    settings.setMixedContentMode(WebSettings.MIXED_CONTENT_NEVER_ALLOW);
    settings.setSupportMultipleWindows(false);
    CookieManager.getInstance().setAcceptCookie(true);
    CookieManager.getInstance().setAcceptThirdPartyCookies(web,true);
    web.setWebChromeClient(new WebChromeClient(){
      @Override public void onPermissionRequest(PermissionRequest req) {
        runOnUiThread(() -> {
          Uri origin = req.getOrigin();
          if (!trustedMicrophonePage()
              || !"https".equals(origin.getScheme()) || !"gamesplanet13.github.io".equals(origin.getHost())
              || origin.getPort() != -1
              || !Arrays.asList(req.getResources()).contains(PermissionRequest.RESOURCE_AUDIO_CAPTURE)) {
            req.deny();
          } else if (checkSelfPermission(Manifest.permission.RECORD_AUDIO) == PackageManager.PERMISSION_GRANTED) {
            req.grant(new String[]{PermissionRequest.RESOURCE_AUDIO_CAPTURE});
          } else if (microphoneRequest == null) {
            microphoneRequest = req;
            requestPermissions(new String[]{Manifest.permission.RECORD_AUDIO}, REQUEST_MIC);
          } else {
            req.deny();
          }
        });
      }
      @Override public void onPermissionRequestCanceled(PermissionRequest req) {
        if (microphoneRequest == req) microphoneRequest = null;
      }
    });
    web.setWebViewClient(new WebViewClient(){
      @Override public boolean shouldOverrideUrlLoading(WebView v, WebResourceRequest req) {
        return navigate(req.getUrl());
      }
      @Override public void onPageFinished(WebView v,String url) {
        inSangat = url.startsWith(SANGAT);
        inHarjas = url.startsWith(HARJAS);
        updateTabs();
      }
    });
    root.addView(web,new LinearLayout.LayoutParams(-1,0,1));

    LinearLayout bottom=new LinearLayout(this);
    bottom.setPadding(dp(7),dp(7),dp(7),dp(7));
    bottom.setBackgroundColor(Color.rgb(15,48,58));
    homeTab=tab("ਪੋਹ ਸਮਾਗਮ");
    harjasTab=tab("ਪ੍ਰਭਾਤ ਫੇਰੀ");
    sangatTab=tab("ਸੰਗਤ View");
    bottom.addView(homeTab,new LinearLayout.LayoutParams(0,dp(49),1));
    bottom.addView(harjasTab,new LinearLayout.LayoutParams(0,dp(49),1));
    bottom.addView(sangatTab,new LinearLayout.LayoutParams(0,dp(49),1));
    root.addView(bottom,new LinearLayout.LayoutParams(-1,-2));
    setContentView(root);
    homeTab.setOnClickListener(v->showPage(false));
    harjasTab.setOnClickListener(v->openSection("harjas"));
    sangatTab.setOnClickListener(v->showPage(true));
    if (BuildConfig.IS_CONTROL) {
      bottom.setVisibility(View.GONE);
      web.loadUrl(CONTROL);
    } else {
      openSection(getIntent().getStringExtra("section"));
      SamagamNotifications.start(this);
    }
  }

  @Override public void onRequestPermissionsResult(int requestCode,String[] permissions,int[] results){
    super.onRequestPermissionsResult(requestCode,permissions,results);
    if (requestCode == REQUEST_MIC && microphoneRequest != null) {
      PermissionRequest request = microphoneRequest;
      microphoneRequest = null;
      if (results.length > 0 && results[0] == PackageManager.PERMISSION_GRANTED && trustedMicrophonePage()) {
        request.grant(new String[]{PermissionRequest.RESOURCE_AUDIO_CAPTURE});
      } else {
        request.deny();
      }
    }
    if(requestCode==2026&&results.length>0&&results[0]==android.content.pm.PackageManager.PERMISSION_GRANTED){
      new Thread(()->SamagamNotifications.refresh(getApplicationContext()),"samagam-permission-granted").start();
    }
  }
  @Override protected void onResume(){super.onResume();if(updater!=null)updater.resume();}
  @Override protected void onPause(){if(updater!=null)updater.pause();super.onPause();}

  private TextView tab(String label){
    TextView t=new TextView(this);
    t.setText(label);
    t.setGravity(android.view.Gravity.CENTER);
    t.setTextSize(15);
    t.setTypeface(null,1);
    t.setTextColor(Color.WHITE);
    return t;
  }
  private int dp(int n){return Math.round(n*getResources().getDisplayMetrics().density);}
  private void updateTabs(){
    homeTab.setBackgroundColor(inSangat||inHarjas?Color.TRANSPARENT:Color.rgb(177,131,67));
    harjasTab.setBackgroundColor(inHarjas?Color.rgb(177,131,67):Color.TRANSPARENT);
    sangatTab.setBackgroundColor(inSangat?Color.rgb(177,131,67):Color.TRANSPARENT);
  }
  private void showPage(boolean sangat) {
    if(sangat && inSangat && web.getUrl()!=null) return;
    inSangat=sangat; inHarjas=false;
    updateTabs();
    web.loadUrl(sangat?SANGAT:HOME);
  }
  private void openSection(String section) {
    if ("harjas".equals(section)) {inHarjas=true;inSangat=false;updateTabs();web.loadUrl(HARJAS);}
    else if ("dasvandh".equals(section)) {inHarjas=false;inSangat=false;updateTabs();web.loadUrl(DASVANDH);}
    else showPage(false);
  }
  @Override protected void onNewIntent(Intent intent) {
    super.onNewIntent(intent);setIntent(intent);
    if(!BuildConfig.IS_CONTROL && intent.hasExtra("section"))openSection(intent.getStringExtra("section"));
  }
  private boolean trustedMicrophonePage() {
    return BuildConfig.IS_CONTROL && web != null && CONTROL.equals(web.getUrl());
  }
  private boolean navigate(Uri uri){
    if(uri==null)return true;
    String url=uri.toString();
    if (BuildConfig.IS_CONTROL && !CONTROL.equals(url)) {
      openExternal(uri);
      return true;
    }
    if(url.startsWith(SANGAT)){showPage(true);return true;}
    if(url.startsWith(HOME)){inSangat=false;inHarjas=url.startsWith(HARJAS);updateTabs();return false;}
    if("https".equals(uri.getScheme()) && "gamesplanet13.github.io".equals(uri.getHost())) return false;
    openExternal(uri);
    return true;
  }
  private void openExternal(Uri uri) {
    try {
      Intent intent=new Intent(Intent.ACTION_VIEW,uri);
      startActivity(intent);
    }catch(Exception ignored){}
  }
  @Override public void onBackPressed(){
    if(inSangat||inHarjas){showPage(false);return;}
    if(web.canGoBack()){web.goBack();return;}
    super.onBackPressed();
  }
  @Override protected void onDestroy(){ if(updater!=null)updater.close();if(web!=null){((ViewGroup)web.getParent()).removeView(web);web.destroy();}super.onDestroy(); }
}
