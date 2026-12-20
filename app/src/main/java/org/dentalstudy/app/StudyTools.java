package org.dentalstudy.app;

import android.app.Activity;
import android.content.*;
import android.graphics.*;
import android.media.ExifInterface;
import android.net.Uri;
import android.provider.MediaStore;
import android.speech.RecognizerIntent;
import android.speech.tts.TextToSpeech;
import android.util.Base64;
import android.webkit.*;
import android.widget.Toast;
import androidx.core.content.FileProvider;
import java.io.*;
import java.util.*;
import java.util.concurrent.*;
import org.json.*;
import com.google.mlkit.vision.common.InputImage;
import com.google.mlkit.vision.text.TextRecognition;
import com.google.mlkit.vision.text.TextRecognizer;
import com.google.mlkit.vision.text.latin.TextRecognizerOptions;

public final class StudyTools {
    private static final int CAMERA = 201, GALLERY = 202, VOICE = 203;
    private final Activity activity;
    private final WebView view;
    private final ExecutorService worker = Executors.newSingleThreadExecutor();
    private final File folder;
    private final File capture;
    private volatile boolean closed;
    private TextToSpeech speaker;
    private boolean ready;
    private String pending;
    private volatile byte[] photo;
    private final TutorClient tutor;
    private final ChatPlan plan;
    private final ExecutorService auth = Executors.newSingleThreadExecutor();

    StudyTools(Activity activity, WebView view) {
        this.activity = activity;
        this.view = view;
        tutor = new TutorClient(activity);
        plan = new ChatPlan(activity);
        folder = new File(activity.getCacheDir(), "questions");
        capture = new File(folder, "capture.jpg");
        File[] previous = folder.listFiles();
        if (previous != null) for (File f : previous)
            if (System.currentTimeMillis() - f.lastModified() > 3600000) f.delete();
    }

    private void emit(String type, String value) {
        activity.runOnUiThread(() -> {
            if (!closed) view.evaluateJavascript("studyEvent(" + JSONObject.quote(type) + "," +
                JSONObject.quote(value) + ")", null);
        });
    }
    private void message(String value) {
        activity.runOnUiThread(() -> Toast.makeText(activity, value, Toast.LENGTH_LONG).show());
    }
    private Uri uri(File file) {
        return FileProvider.getUriForFile(activity, activity.getPackageName() + ".files", file);
    }
    @JavascriptInterface public void input(String kind) {
        activity.runOnUiThread(() -> {
            try {
                if ("camera".equals(kind)) {
                    folder.mkdirs();
                    capture.delete();
                    Uri output = uri(capture);
                    Intent intent = new Intent(MediaStore.ACTION_IMAGE_CAPTURE)
                        .putExtra(MediaStore.EXTRA_OUTPUT, output)
                        .addFlags(Intent.FLAG_GRANT_WRITE_URI_PERMISSION | Intent.FLAG_GRANT_READ_URI_PERMISSION);
                    intent.setClipData(ClipData.newRawUri("Study photo", output));
                    activity.startActivityForResult(intent, CAMERA);
                } else if ("gallery".equals(kind)) {
                    activity.startActivityForResult(new Intent(Intent.ACTION_OPEN_DOCUMENT)
                        .addCategory(Intent.CATEGORY_OPENABLE).setType("image/*"), GALLERY);
                } else if ("voice".equals(kind)) {
                    stopReading();
                    activity.startActivityForResult(new Intent(RecognizerIntent.ACTION_RECOGNIZE_SPEECH)
                        .putExtra(RecognizerIntent.EXTRA_LANGUAGE_MODEL, RecognizerIntent.LANGUAGE_MODEL_FREE_FORM)
                        .putExtra(RecognizerIntent.EXTRA_PROMPT, "Ask your BDS study question"), VOICE);
                }
            } catch (RuntimeException ex) {
                message("voice".equals(kind) ? "Speech input is unavailable. Try your keyboard microphone."
                    : "Could not open the camera or picker. Try another photo source.");
            }
        });
    }
    void handleResult(int code, int status, Intent data) {
        if (status != Activity.RESULT_OK) {
            if (code == CAMERA) capture.delete();
            return;
        }
        if (code == VOICE && data != null) {
            ArrayList<String> words = data.getStringArrayListExtra(RecognizerIntent.EXTRA_RESULTS);
            if (words != null && !words.isEmpty()) emit("voice", words.get(0));
        } else if (code == CAMERA || code == GALLERY) {
            Uri source = code == CAMERA ? uri(capture) : data == null ? null : data.getData();
            if (source == null || !"content".equals(source.getScheme())) return;
            worker.execute(() -> {
                try {
                    photo = resize(source);
                    emit("photo", Base64.encodeToString(photo, Base64.NO_WRAP));
                } catch (IOException | RuntimeException | OutOfMemoryError badPhoto) {
                    message("Could not read this photo. Try a smaller JPEG or PNG.");
                } finally {
                    if (code == CAMERA) capture.delete();
                }
            });
        }
    }
    private byte[] resize(Uri source) throws IOException {
        ContentResolver resolver = activity.getContentResolver();
        BitmapFactory.Options options = new BitmapFactory.Options();
        options.inJustDecodeBounds = true;
        try (InputStream stream = resolver.openInputStream(source)) {
            BitmapFactory.decodeStream(stream, null, options);
        }
        if (options.outWidth <= 0 || options.outHeight <= 0) throw new IOException();
        int size = Math.max(options.outWidth, options.outHeight);
        options.inJustDecodeBounds = false;
        options.inSampleSize = 1;
        while (size / options.inSampleSize > 1600) options.inSampleSize *= 2;
        Bitmap image;
        try (InputStream stream = resolver.openInputStream(source)) {
            image = BitmapFactory.decodeStream(stream, null, options);
        }
        if (image == null) throw new IOException();
        int angle = 0;
        try (InputStream stream = resolver.openInputStream(source)) {
            int orientation = new ExifInterface(stream).getAttributeInt(ExifInterface.TAG_ORIENTATION, 1);
            angle = orientation == 6 ? 90 : orientation == 8 ? 270 : orientation == 3 ? 180 : 0;
        } catch (IOException ignored) {}
        Matrix matrix = new Matrix();
        matrix.postRotate(angle);
        Bitmap copy = Bitmap.createBitmap(image, 0, 0, image.getWidth(), image.getHeight(), matrix, true);
        ByteArrayOutputStream bytes = new ByteArrayOutputStream();
        if (!copy.compress(Bitmap.CompressFormat.JPEG, 85, bytes)) throw new IOException();
        copy.recycle();
        if (image != copy) image.recycle();
        if (bytes.size() > 2000000) throw new IOException();
        return bytes.toByteArray();
    }
    @JavascriptInterface public void scan() {
        byte[] source = photo;
        if (source == null) { emit("scan", ""); return; }
        worker.execute(() -> {
            try {
                Bitmap bitmap = BitmapFactory.decodeByteArray(source, 0, source.length);
                TextRecognizer reader = TextRecognition.getClient(TextRecognizerOptions.DEFAULT_OPTIONS);
                reader.process(InputImage.fromBitmap(bitmap, 0))
                    .addOnSuccessListener(result -> { if (source == photo) emit("scan", result.getText()); })
                    .addOnFailureListener(error -> emit("scan", ""))
                    .addOnCompleteListener(task -> { reader.close(); bitmap.recycle(); });
            } catch (RuntimeException | OutOfMemoryError ex) { emit("scan", ""); }
        });
    }
    @JavascriptInterface public void clearPhoto() { photo = null; }
    @JavascriptInterface public void dial() {
        activity.runOnUiThread(() -> {
            try { activity.startActivity(new Intent(Intent.ACTION_DIAL, Uri.parse("tel:112"))); }
            catch (RuntimeException unavailable) { message("Use another phone to dial 112 in India."); }
        });
    }
    @JavascriptInterface public void read(String text) {
        activity.runOnUiThread(() -> {
            pending = text.substring(0, Math.min(text.length(), TextToSpeech.getMaxSpeechInputLength()));
            if (speaker == null) {
                speaker = new TextToSpeech(activity, status -> activity.runOnUiThread(() -> {
                    if (closed) return;
                    ready = status == TextToSpeech.SUCCESS;
                    if (!ready) { message("Speech output is unavailable on this phone."); return; }
                    if (speaker.setLanguage(Locale.forLanguageTag("en-IN")) < 0) speaker.setLanguage(Locale.ENGLISH);
                    speak();
                }));
            } else if (ready) speak();
            else message("Speech output is unavailable or starting up.");
        });
    }
    private void speak() {
        if (pending != null && speaker.speak(pending, TextToSpeech.QUEUE_FLUSH, null, "study") == TextToSpeech.ERROR)
            message("Check the phone’s text-to-speech settings.");
    }
    @JavascriptInterface public void stopReading() {
        activity.runOnUiThread(() -> { pending = null; if (speaker != null) speaker.stop(); });
    }

    @JavascriptInterface public void chatGPT(String prompt, boolean includePhoto) {
        activity.runOnUiThread(() -> {
            try {
                Intent share = new Intent(Intent.ACTION_SEND).setPackage("com.openai.chatgpt")
                        .putExtra(Intent.EXTRA_TEXT, prompt).setType("text/plain");
                if (includePhoto && photo != null) {
                    File file = File.createTempFile("question", ".jpg", folder);
                    try (FileOutputStream out = new FileOutputStream(file)) { out.write(photo); }
                    Uri image = uri(file);
                    share.setType("image/jpeg").putExtra(Intent.EXTRA_STREAM, image);
                    share.setClipData(ClipData.newRawUri("Study photo", image));
                    share.addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION);
                    view.postDelayed(file::delete, 300000);
                }
                activity.startActivity(share);
            } catch (ActivityNotFoundException missing) {
                ClipboardManager cb = (ClipboardManager) activity.getSystemService(Context.CLIPBOARD_SERVICE);
                cb.setPrimaryClip(ClipData.newPlainText("Study prompt", prompt));
                message(includePhoto ? "Text copied. Paste in ChatGPT and attach your photo manually." :
                        "Question copied. Paste it into ChatGPT.");
                try { activity.startActivity(new Intent(Intent.ACTION_VIEW, Uri.parse("https://chatgpt.com/"))); }
                catch (RuntimeException noBrowser) { message("Open ChatGPT and paste the copied question."); }
            } catch (IOException | RuntimeException failed) { message("Could not share the question."); }
        });
    }
    @JavascriptInterface public String account() { return plan.account(); }
    @JavascriptInterface public boolean returning() { return plan.returning(); }
    @JavascriptInterface public void usage() {
        activity.runOnUiThread(() -> {
            try { ChatPlan.browser(activity,"https://chatgpt.com/settings/usage"); }
            catch (RuntimeException e) { message("Open ChatGPT settings to manage usage."); }
        });
    }
    @JavascriptInterface public void signIn(boolean returning) {
        auth.execute(() -> {
            try { emit("account",plan.login(returning)); }
            catch(Exception e) {
                emit("account", e instanceof TutorClient.Problem ? e.getMessage() :
                   "Sign-in did not complete. Use Open in ChatGPT or try again.");
            }
        });
    }
    @JavascriptInterface public void cancelLogin() { plan.cancel(); }
    @JavascriptInterface public void signOut() { auth.execute(() -> emit("account",plan.logout())); }
    @JavascriptInterface public String host() { return tutor.host(); }
    @JavascriptInterface public boolean connect(String url, String code) { return tutor.configure(url, code); }
    @JavascriptInterface public void ask(int id, String history, int year, boolean attach, boolean personal) {
        byte[] image = attach ? photo : null;
        worker.execute(() -> {
            try {
                if (attach && image == null) throw new IOException();
                emit("reply" + id, personal ? plan.answer(history, year, image) : tutor.ask(history, year, image));
            } catch (Exception ex) {
                emit("error" + id, ex instanceof TutorClient.Problem ? ex.getMessage() :
                        "The tutor did not respond. Check your connection or use offline revision.");
            }
        });
    }
    void close() {
        closed = true;
        plan.close();
        auth.shutdownNow();
        worker.shutdownNow();
        photo = null;
        if (speaker != null) { speaker.stop(); speaker.shutdown(); }
    }
}
