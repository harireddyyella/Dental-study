package org.dentalstudy.app;

import android.content.Context;
import android.content.SharedPreferences;
import android.util.Base64;
import java.io.*;
import java.net.URI;
import java.nio.charset.StandardCharsets;
import javax.net.ssl.HttpsURLConnection;
import org.json.*;

// A student access code is scoped to a tutor server. Provider credentials stay there.
final class TutorClient {
    static final class Problem extends Exception { Problem(String message) { super(message); } }
    private final SharedPreferences config;
    TutorClient(Context context) { config = context.getSharedPreferences("tutor", Context.MODE_PRIVATE); }
    String host() { return config.getString("host", ""); }

    synchronized boolean configure(String url, String code) {
        if (url.isEmpty() && code.isEmpty()) { config.edit().clear().apply(); return true; }
        try {
            URI uri = URI.create(url);
            if (!"https".equals(uri.getScheme()) || uri.getHost() == null ||
                uri.getRawUserInfo() != null || uri.getQuery() != null || uri.getFragment() != null ||
                !uri.getPath().matches("/?") || !code.matches("[A-Za-z0-9_-]{24,128}") ||
                code.startsWith("sk-")) return false;
            config.edit().putString("host", "https://" + uri.getRawAuthority()).putString("code", code).apply();
            return true;
        } catch (IllegalArgumentException ex) { return false; }
    }

    String ask(String history, int year, byte[] image) throws Exception {
        String url, code;
        synchronized (this) {
            url = host();
            code = config.getString("code", "");
        }
        if (url.isEmpty() || code.isEmpty()) throw new Problem("Connect a study server first.");
        JSONObject payload = new JSONObject().put("year", year).put("messages", new JSONArray(history));
        if (image != null) payload.put("photo", Base64.encodeToString(image, Base64.NO_WRAP));
        HttpsURLConnection client = (HttpsURLConnection) URI.create(url + "/tutor").toURL().openConnection();
        try {
            client.setConnectTimeout(9000);
            client.setReadTimeout(48000);
            client.setInstanceFollowRedirects(false);
            client.setUseCaches(false);
            client.setRequestMethod("POST");
            client.setRequestProperty("Content-Type", "application/json");
            client.setRequestProperty("Authorization", "Bearer " + code);
            client.setDoOutput(true);
            try (OutputStream out = client.getOutputStream()) {
                out.write(payload.toString().getBytes(StandardCharsets.UTF_8));
            }
            int status = client.getResponseCode();
            if (status == 401 || status == 403) throw new Problem("Access code rejected. Check the server settings.");
            if (status == 429) throw new Problem("The tutor has reached its limit. Use offline revision for now.");
            if (status != 200) throw new Problem("Study server unavailable. Use offline revision or try again.");
            ByteArrayOutputStream result = new ByteArrayOutputStream();
            try (InputStream in = client.getInputStream()) {
                byte[] buffer = new byte[4096];
                for (int n; (n = in.read(buffer)) != -1;) {
                    if (result.size() + n > 65536) throw new IOException();
                    result.write(buffer, 0, n);
                }
            }
            return new JSONObject(result.toString("UTF-8")).getString("answer");
        } finally { client.disconnect(); }
    }
}
