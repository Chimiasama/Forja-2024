#!/usr/bin/env python3
"""Configura modo imersivo sticky, ponte nativa de PDF/arquivos (Downloads, Abrir, Compartilhar)
e interceptação do botão Voltar do Android no APK gerado pelo Capacitor."""
from pathlib import Path
import re

MAIN_ACTIVITY_JAVA = """package com.chimiasama.forja2024;

import android.content.ActivityNotFoundException;
import android.content.ContentResolver;
import android.content.ContentValues;
import android.content.Intent;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.os.Environment;
import android.provider.MediaStore;
import android.util.Base64;
import android.view.View;
import android.view.Window;
import android.view.WindowManager;
import android.webkit.JavascriptInterface;
import android.webkit.WebView;
import android.widget.Toast;
import androidx.activity.OnBackPressedCallback;
import androidx.core.content.FileProvider;
import androidx.core.view.WindowCompat;
import androidx.core.view.WindowInsetsCompat;
import androidx.core.view.WindowInsetsControllerCompat;
import com.getcapacitor.BridgeActivity;
import java.io.File;
import java.io.FileOutputStream;
import java.io.OutputStream;

public class MainActivity extends BridgeActivity {
    private boolean bridgeAttached = false;

    @Override
    public void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        enableImmersiveFullscreen();
        attachForjaBridge();
        registerBackHandler();
    }

    @Override
    public void onStart() {
        super.onStart();
        attachForjaBridge();
    }

    @Override
    public void onResume() {
        super.onResume();
        enableImmersiveFullscreen();
        attachForjaBridge();
    }

    @Override
    public void onWindowFocusChanged(boolean hasFocus) {
        super.onWindowFocusChanged(hasFocus);
        if (hasFocus) {
            enableImmersiveFullscreen();
        }
    }

    private void attachForjaBridge() {
        if (bridgeAttached) return;
        try {
            if (getBridge() != null && getBridge().getWebView() != null) {
                WebView webView = getBridge().getWebView();
                webView.addJavascriptInterface(new ForjaNativeInterface(), "ForjaNative");
                bridgeAttached = true;
            }
        } catch (Throwable ignored) {
            // Tenta novamente em onStart/onResume caso a bridge ainda esteja subindo
        }
    }

    private void registerBackHandler() {
        getOnBackPressedDispatcher().addCallback(this, new OnBackPressedCallback(true) {
            @Override
            public void handleOnBackPressed() {
                try {
                    if (getBridge() != null && getBridge().getWebView() != null) {
                        getBridge().getWebView().evaluateJavascript(
                                "(function(){ return Boolean(window.__forjaHandleBack && window.__forjaHandleBack()); })()",
                                value -> {
                                    if (!"true".equals(value)) {
                                        runOnUiThread(() -> {
                                            setEnabled(false);
                                            getOnBackPressedDispatcher().onBackPressed();
                                            setEnabled(true);
                                        });
                                    }
                                }
                        );
                        return;
                    }
                } catch (Throwable ignored) {
                    // Fallback abaixo
                }
                setEnabled(false);
                getOnBackPressedDispatcher().onBackPressed();
                setEnabled(true);
            }
        });
    }

    private String sanitizeFilename(String raw) {
        if (raw == null || raw.trim().isEmpty()) {
            return "forja-2024-arquivo.pdf";
        }
        String name = raw.replaceAll("[^a-zA-Z0-9._-]", "-");
        while (name.contains("..")) {
            name = name.replace("..", ".");
        }
        return name.isEmpty() ? "forja-2024-arquivo.pdf" : name;
    }

    private File writeTempSharedFile(byte[] bytes, String filename) throws Exception {
        File dir = new File(getCacheDir(), "shared");
        if (!dir.exists() && !dir.mkdirs()) {
            throw new IllegalStateException("Não foi possível criar pasta temporária.");
        }
        File outFile = new File(dir, filename);
        try (FileOutputStream fos = new FileOutputStream(outFile)) {
            fos.write(bytes);
            fos.flush();
        }
        return outFile;
    }

    private void showToast(final String message) {
        runOnUiThread(() -> Toast.makeText(MainActivity.this, message, Toast.LENGTH_LONG).show());
    }

    public class ForjaNativeInterface {
        @JavascriptInterface
        public boolean isAndroidApp() {
            return true;
        }

        @JavascriptInterface
        public String saveFile(String base64Data, String filename, String mimeType) {
            try {
                String safeName = sanitizeFilename(filename);
                String safeMime = (mimeType == null || mimeType.trim().isEmpty())
                        ? "application/octet-stream"
                        : mimeType.trim();
                byte[] bytes = Base64.decode(base64Data, Base64.DEFAULT);

                if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.Q) {
                    ContentResolver resolver = getContentResolver();
                    ContentValues values = new ContentValues();
                    values.put(MediaStore.MediaColumns.DISPLAY_NAME, safeName);
                    values.put(MediaStore.MediaColumns.MIME_TYPE, safeMime);
                    values.put(MediaStore.MediaColumns.RELATIVE_PATH, Environment.DIRECTORY_DOWNLOADS);
                    values.put(MediaStore.MediaColumns.IS_PENDING, 1);

                    Uri uri = resolver.insert(MediaStore.Downloads.EXTERNAL_CONTENT_URI, values);
                    if (uri == null) {
                        return "ERROR:Falha ao criar arquivo em Downloads.";
                    }
                    try (OutputStream os = resolver.openOutputStream(uri)) {
                        if (os == null) {
                            return "ERROR:Falha ao abrir fluxo de gravação.";
                        }
                        os.write(bytes);
                        os.flush();
                    }
                    values.clear();
                    values.put(MediaStore.MediaColumns.IS_PENDING, 0);
                    resolver.update(uri, values, null, null);
                    showToast("Salvo em Downloads: " + safeName);
                    return uri.toString();
                } else {
                    File downloads = getExternalFilesDir(Environment.DIRECTORY_DOWNLOADS);
                    if (downloads == null) {
                        downloads = getFilesDir();
                    }
                    if (!downloads.exists()) {
                        downloads.mkdirs();
                    }
                    File outFile = new File(downloads, safeName);
                    try (FileOutputStream fos = new FileOutputStream(outFile)) {
                        fos.write(bytes);
                        fos.flush();
                    }
                    showToast("Salvo em: " + outFile.getName());
                    return Uri.fromFile(outFile).toString();
                }
            } catch (Throwable t) {
                return "ERROR:" + (t.getMessage() != null ? t.getMessage() : "Falha ao salvar arquivo.");
            }
        }

        @JavascriptInterface
        public String openFile(String base64Data, String filename, String mimeType) {
            try {
                String safeName = sanitizeFilename(filename);
                String safeMime = (mimeType == null || mimeType.trim().isEmpty())
                        ? "application/pdf"
                        : mimeType.trim();
                byte[] bytes = Base64.decode(base64Data, Base64.DEFAULT);
                File outFile = writeTempSharedFile(bytes, safeName);

                Uri contentUri = FileProvider.getUriForFile(
                        MainActivity.this,
                        getPackageName() + ".fileprovider",
                        outFile
                );
                Intent intent = new Intent(Intent.ACTION_VIEW);
                intent.setDataAndType(contentUri, safeMime);
                intent.addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION | Intent.FLAG_ACTIVITY_NEW_TASK);

                try {
                    startActivity(intent);
                    return "OK";
                } catch (ActivityNotFoundException e) {
                    // Sem leitor dedicado? Abre o seletor de apps / compartilhar
                    Intent chooser = Intent.createChooser(intent, "Abrir " + safeName);
                    chooser.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
                    startActivity(chooser);
                    return "OK";
                }
            } catch (Throwable t) {
                return "ERROR:" + (t.getMessage() != null ? t.getMessage() : "Nenhum leitor encontrado para abrir este arquivo.");
            }
        }

        @JavascriptInterface
        public String shareFile(String base64Data, String filename, String mimeType) {
            try {
                String safeName = sanitizeFilename(filename);
                String safeMime = (mimeType == null || mimeType.trim().isEmpty())
                        ? "application/pdf"
                        : mimeType.trim();
                byte[] bytes = Base64.decode(base64Data, Base64.DEFAULT);
                File outFile = writeTempSharedFile(bytes, safeName);

                Uri contentUri = FileProvider.getUriForFile(
                        MainActivity.this,
                        getPackageName() + ".fileprovider",
                        outFile
                );
                Intent shareIntent = new Intent(Intent.ACTION_SEND);
                shareIntent.setType(safeMime);
                shareIntent.putExtra(Intent.EXTRA_STREAM, contentUri);
                shareIntent.putExtra(Intent.EXTRA_SUBJECT, safeName);
                shareIntent.addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION);

                Intent chooser = Intent.createChooser(shareIntent, "Salvar ou compartilhar " + safeName);
                chooser.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
                startActivity(chooser);
                return "OK";
            } catch (Throwable t) {
                return "ERROR:" + (t.getMessage() != null ? t.getMessage() : "Falha ao abrir compartilhamento.");
            }
        }

        @JavascriptInterface
        public void exitApp() {
            runOnUiThread(() -> {
                if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.LOLLIPOP) {
                    finishAndRemoveTask();
                } else {
                    finish();
                }
            });
        }
    }

    private void enableImmersiveFullscreen() {
        Window window = getWindow();
        if (window == null) return;

        WindowCompat.setDecorFitsSystemWindows(window, false);

        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.P) {
            WindowManager.LayoutParams lp = window.getAttributes();
            lp.layoutInDisplayCutoutMode =
                    WindowManager.LayoutParams.LAYOUT_IN_DISPLAY_CUTOUT_MODE_SHORT_EDGES;
            window.setAttributes(lp);
        }

        View decorView = window.getDecorView();
        WindowInsetsControllerCompat controller =
                WindowCompat.getInsetsController(window, decorView);
        if (controller != null) {
            controller.setSystemBarsBehavior(
                    WindowInsetsControllerCompat.BEHAVIOR_SHOW_TRANSIENT_BARS_BY_SWIPE
            );
            controller.hide(WindowInsetsCompat.Type.systemBars());
        }

        // Fallback para Android < 11
        if (Build.VERSION.SDK_INT < Build.VERSION_CODES.R) {
            decorView.setSystemUiVisibility(
                    View.SYSTEM_UI_FLAG_IMMERSIVE_STICKY
                            | View.SYSTEM_UI_FLAG_LAYOUT_STABLE
                            | View.SYSTEM_UI_FLAG_LAYOUT_HIDE_NAVIGATION
                            | View.SYSTEM_UI_FLAG_LAYOUT_FULLSCREEN
                            | View.SYSTEM_UI_FLAG_HIDE_NAVIGATION
                            | View.SYSTEM_UI_FLAG_FULLSCREEN
            );
        }
    }
}
"""


def ensure_file_paths_xml(root: Path) -> None:
    xml_dir = root / "android" / "app" / "src" / "main" / "res" / "xml"
    xml_dir.mkdir(parents=True, exist_ok=True)
    file_paths = xml_dir / "file_paths.xml"
    if file_paths.exists():
        content = file_paths.read_text(encoding="utf-8")
        if 'path="shared/"' not in content and "<paths" in content:
            updated = re.sub(
                r"</paths>",
                '    <cache-path name="forja_shared" path="shared/" />\n</paths>',
                content,
                count=1,
            )
            file_paths.write_text(updated, encoding="utf-8")
            print("file_paths.xml atualizado com cache-path shared/.")
    else:
        file_paths.write_text(
            '<?xml version="1.0" encoding="utf-8"?>\n'
            '<paths xmlns:android="http://schemas.android.com/apk/res/android">\n'
            '    <external-path name="my_images" path="." />\n'
            '    <cache-path name="my_cache_images" path="." />\n'
            '    <cache-path name="forja_shared" path="shared/" />\n'
            '</paths>\n',
            encoding="utf-8",
        )
        print("file_paths.xml criado com suporte a shared/.")


def main() -> None:
    root = Path(__file__).resolve().parent.parent
    main_activity = (
        root
        / "android"
        / "app"
        / "src"
        / "main"
        / "java"
        / "com"
        / "chimiasama"
        / "forja2024"
        / "MainActivity.java"
    )
    if not main_activity.parent.exists():
        raise SystemExit(f"Pasta MainActivity não encontrada: {main_activity.parent}")

    main_activity.write_text(MAIN_ACTIVITY_JAVA, encoding="utf-8")
    print("MainActivity.java configurado com modo imersivo, ForjaNative (PDF/arquivos) e botão Voltar:", main_activity)

    ensure_file_paths_xml(root)

    styles_path = root / "android" / "app" / "src" / "main" / "res" / "values" / "styles.xml"
    if styles_path.exists():
        xml = styles_path.read_text(encoding="utf-8")
        if "android:windowFullscreen" not in xml:
            injection = (
                '        <item name="android:windowFullscreen">true</item>\n'
                '        <item name="android:windowContentOverlay">@null</item>\n'
                '        <item name="android:windowLayoutInDisplayCutoutMode">shortEdges</item>\n'
                '        <item name="android:navigationBarColor">@android:color/transparent</item>\n'
                '        <item name="android:statusBarColor">@android:color/transparent</item>\n'
            )
            xml_new, count = re.subn(
                r'(<style[^>]*name="AppTheme\.NoActionBar"[^>]*>)',
                r"\1\n" + injection,
                xml,
                count=1,
            )
            if count > 0:
                styles_path.write_text(xml_new, encoding="utf-8")
                print("styles.xml atualizado com windowFullscreen=true e cutout=shortEdges.")
            else:
                print("Aviso: AppTheme.NoActionBar não encontrado em styles.xml; MainActivity ainda aplica imersivo em runtime.")


if __name__ == "__main__":
    main()
