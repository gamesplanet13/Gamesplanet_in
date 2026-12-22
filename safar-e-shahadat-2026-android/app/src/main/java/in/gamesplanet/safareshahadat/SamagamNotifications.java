package in.gamesplanet.safareshahadat;

import android.Manifest;
import android.app.*;
import android.content.*;
import android.content.pm.PackageManager;
import android.os.Build;
import org.json.*;
import java.net.*;
import java.io.*;
import java.text.SimpleDateFormat;
import java.util.*;

public final class SamagamNotifications extends BroadcastReceiver {
 private static final String BASE="https://gamesplanet13.github.io/Gamesplanet_in/poh-samagam/";
 private static final String PREF="samagam_notice", NEXT="akal_next", ALERT="akal_program_reminders", DAS="akal_dasvandh";
 private static final String REFRESH="in.gamesplanet.safareshahadat.REFRESH_NOTIFICATION", DAILY="in.gamesplanet.safareshahadat.DASVANDH";
 private static final int NEXT_ID=2026, DAILY_ID=2027, REFRESH_ID=2028;
 private static final TimeZone TZ=TimeZone.getTimeZone("Asia/Kolkata");
 private static final long MIN=60000L;
 private static boolean allowed(Context c){return Build.VERSION.SDK_INT<33||c.checkSelfPermission(Manifest.permission.POST_NOTIFICATIONS)==PackageManager.PERMISSION_GRANTED;}
 private static android.content.SharedPreferences prefs(Context c){return c.getSharedPreferences(PREF,Context.MODE_PRIVATE);}
 public static void start(Activity a){
  if(BuildConfig.IS_CONTROL)return;
  channels(a); scheduleDaily(a);
  AlarmManager am=(AlarmManager)a.getSystemService(Context.ALARM_SERVICE);
  PendingIntent legacy=PendingIntent.getBroadcast(a,NEXT_ID,new Intent(a,SamagamNotifications.class).setAction(REFRESH),PendingIntent.FLAG_NO_CREATE|PendingIntent.FLAG_IMMUTABLE);
  if(am!=null&&legacy!=null){am.cancel(legacy);legacy.cancel();}
  if(!allowed(a))a.requestPermissions(new String[]{Manifest.permission.POST_NOTIFICATIONS},2026);
  new Thread(()->refresh(a.getApplicationContext()),"akal-refresh").start();
 }
 @Override public void onReceive(Context c,Intent i){
  if(BuildConfig.IS_CONTROL)return;
  String action=i==null?"":i.getAction();
  if(DAILY.equals(action)){daily(c);scheduleDaily(c);return;}
  if(Intent.ACTION_BOOT_COMPLETED.equals(action)||Intent.ACTION_MY_PACKAGE_REPLACED.equals(action))scheduleDaily(c);
  final PendingResult pending=goAsync();
  new Thread(()->{try{refresh(c.getApplicationContext());}finally{pending.finish();}},"akal-background").start();
 }
 private static void alarm(Context c,String action,int code,long time){
  AlarmManager am=(AlarmManager)c.getSystemService(Context.ALARM_SERVICE);
  if(am==null)return;
  PendingIntent pi=PendingIntent.getBroadcast(c,code,new Intent(c,SamagamNotifications.class).setAction(action),PendingIntent.FLAG_UPDATE_CURRENT|PendingIntent.FLAG_IMMUTABLE);
  am.setAndAllowWhileIdle(AlarmManager.RTC_WAKEUP,time,pi);
 }
 private static void scheduleDaily(Context c){
  Calendar cal=Calendar.getInstance(TZ);cal.set(Calendar.HOUR_OF_DAY,17);cal.set(Calendar.MINUTE,0);cal.set(Calendar.SECOND,0);cal.set(Calendar.MILLISECOND,0);
  if(cal.getTimeInMillis()<=System.currentTimeMillis())cal.add(Calendar.DATE,1);
  alarm(c,DAILY,DAILY_ID,cal.getTimeInMillis());
 }
 private static void channels(Context c){
  if(Build.VERSION.SDK_INT<26)return;
  NotificationManager nm=(NotificationManager)c.getSystemService(Context.NOTIFICATION_SERVICE);
  if(nm==null)return;
  nm.createNotificationChannel(new NotificationChannel(NEXT,"Akal Ji Sahai · Upcoming programs",NotificationManager.IMPORTANCE_LOW));
  nm.createNotificationChannel(new NotificationChannel(ALERT,"Samagam & Prabhat Feri reminders",NotificationManager.IMPORTANCE_HIGH));
  nm.createNotificationChannel(new NotificationChannel(DAS,"Daily Dasvandh reminder",NotificationManager.IMPORTANCE_DEFAULT));
 }
 private static Notification.Builder builder(Context c,String channel){
  return Build.VERSION.SDK_INT>=26?new Notification.Builder(c,channel):new Notification.Builder(c);
 }
 private static PendingIntent open(Context c,String section,int code){
  Intent in=new Intent(c,MainActivity.class).putExtra("section",section).setFlags(Intent.FLAG_ACTIVITY_NEW_TASK|Intent.FLAG_ACTIVITY_CLEAR_TOP|Intent.FLAG_ACTIVITY_SINGLE_TOP);
  return PendingIntent.getActivity(c,code,in,PendingIntent.FLAG_UPDATE_CURRENT|PendingIntent.FLAG_IMMUTABLE);
 }
 private static String today(){
  SimpleDateFormat f=new SimpleDateFormat("yyyy-MM-dd",Locale.US);f.setTimeZone(TZ);return f.format(new Date());
 }
 private static void daily(Context c){
  if(!allowed(c)||today().equals(prefs(c).getString("dasvandhDay","")))return;
  Calendar cal=Calendar.getInstance(TZ);if(cal.get(Calendar.HOUR_OF_DAY)<17)return;
  NotificationManager nm=(NotificationManager)c.getSystemService(Context.NOTIFICATION_SERVICE);if(nm==null)return;
  channels(c);
  nm.notify(DAILY_ID,builder(c,DAS).setSmallIcon(android.R.drawable.ic_popup_reminder)
   .setContentTitle("ਦਸਵੰਧ · Dasvandh").setContentText("ਅੱਜ ਦਾ ਦਸਵੰਧ ਯਾਦ ਰੱਖੋ ਜੀ।").setContentIntent(open(c,"dasvandh",DAILY_ID))
   .setAutoCancel(true).build());
  prefs(c).edit().putString("dasvandhDay",today()).apply();
 }
 private static JSONArray read(Context c,String path,String key){
  try{
   HttpURLConnection conn=(HttpURLConnection)new URL(BASE+path).openConnection();
   conn.setConnectTimeout(2200);conn.setReadTimeout(2200);conn.setUseCaches(false);
   try{
    if(conn.getResponseCode()!=200)throw new IOException("Schedule unavailable");
    ByteArrayOutputStream b=new ByteArrayOutputStream();
    try(InputStream in=conn.getInputStream()){byte[] buf=new byte[4096];int n;while((n=in.read(buf))!=-1){if(b.size()+n>300000)throw new IOException("Schedule too large");b.write(buf,0,n);}}
    String s=b.toString("UTF-8");int mark=s.indexOf("window.POH_INITIAL_PROGRAMS=");if(mark<0)throw new JSONException("Missing schedule");
    int start=s.indexOf('[',mark),end=s.indexOf("\n];",start);if(start<0||end<0)throw new JSONException("Invalid schedule");
    JSONArray a=new JSONArray(s.substring(start,end+2));prefs(c).edit().putString(key,a.toString()).apply();return a;
   }finally{conn.disconnect();}
  }catch(Exception e){try{return new JSONArray(prefs(c).getString(key,"[]"));}catch(Exception ignored){return new JSONArray();}}
 }
 private static long time(String date,String clock){
  try{SimpleDateFormat f=new SimpleDateFormat("yyyy-MM-dd HH:mm",Locale.US);f.setTimeZone(TZ);f.setLenient(false);return f.parse(date+" "+clock).getTime();}catch(Exception e){return 0;}
 }
 private static final class Event {
  JSONObject row;String section;long start;boolean timed;
  Event(JSONObject p,String s){row=p;section=s;String clock=p.optString("time","");timed=clock.matches("\\d{2}:\\d{2}");start=time(p.optString("date",""),timed?clock:"23:59");}
  String title(){return row.optString("titlePa",row.optString("titleEn","Program"));}
  String details(){String when=row.optString("date","");String note=row.optString("timeNote","");if(timed)when+=" · "+(note.isEmpty()?row.optString("time",""):note);String place=row.optString("addressPa",row.optString("address",""));return when+(place.isEmpty()?"":"\n"+place);}
  String key(){return section+"|"+row.optString("id",title())+"|"+start;}
 }
 private static void add(List<Event> events,JSONArray a,String section){
  for(int j=0;j<a.length();j++){JSONObject p=a.optJSONObject(j);if(p!=null){Event e=new Event(p,section);if(e.start>0)events.add(e);}}
 }
 static synchronized void refresh(Context c){
  if(BuildConfig.IS_CONTROL)return;
  // Keep polling even if a network request fails, and reschedule on every wake.
  long now=System.currentTimeMillis();long wake=now+15*MIN;
  alarm(c,REFRESH,REFRESH_ID,wake);
  List<Event> events=new ArrayList<>();
  add(events,read(c,"programs-2026.js","poh_v2"),"poh");
  add(events,read(c,"harjas/programs-2027.js","harjas_v2"),"harjas");
  Collections.sort(events,(a,b)->Long.compare(a.start,b.start));
  now=System.currentTimeMillis();
  for(Event e:events)if(e.timed&&e.start-30*MIN>now)wake=Math.min(wake,e.start-30*MIN);
  alarm(c,REFRESH,REFRESH_ID,Math.max(now+1000,wake));
  if(!allowed(c))return;
  NotificationManager nm=(NotificationManager)c.getSystemService(Context.NOTIFICATION_SERVICE);if(nm==null)return;
  channels(c);
  List<Event> upcoming=new ArrayList<>();
  for(Event e:events){
   if(e.start<=now)continue;
   upcoming.add(e);
   if(e.timed&&e.start-now<=30*MIN&&!prefs(c).getBoolean("sent_"+e.key(),false)){
    int id=10000+(e.key().hashCode()&0x3fffffff);
    String body=e.details();
    nm.notify(id,builder(c,ALERT).setSmallIcon(android.R.drawable.ic_popup_reminder)
      .setContentTitle(e.title()).setContentText(body.replace('\n',' ')).setStyle(new Notification.BigTextStyle().bigText(body))
      .setContentIntent(open(c,e.section,id)).setAutoCancel(true).build());
    prefs(c).edit().putBoolean("sent_"+e.key(),true).apply();
   }
  }
  if(upcoming.isEmpty()){nm.cancel(NEXT_ID);return;}
  Event first=upcoming.get(0);
  Notification.InboxStyle style=new Notification.InboxStyle().setBigContentTitle("ਅਗਲੇ ਪ੍ਰੋਗਰਾਮ · Upcoming programs");
  for(int j=0;j<Math.min(5,upcoming.size());j++){Event e=upcoming.get(j);style.addLine(e.row.optString("date","")+(e.timed?" "+e.row.optString("time",""):"")+" · "+e.title());}
  nm.notify(NEXT_ID,builder(c,NEXT).setSmallIcon(android.R.drawable.ic_popup_reminder)
    .setContentTitle("ਅਗਲਾ ਪ੍ਰੋਗਰਾਮ · Next program").setContentText(first.title()).setSubText(first.row.optString("date","")+(first.timed?" · "+first.row.optString("time",""):""))
    .setStyle(style).setContentIntent(open(c,first.section,NEXT_ID)).setOnlyAlertOnce(true).setOngoing(true).setShowWhen(false).build());
 }
}
