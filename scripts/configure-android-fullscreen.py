#!/usr/bin/env python3
"""Configura modo imersivo sticky (sempre tela cheia, ocultando relógio, bateria e barra de navegação) no APK Android gerado pelo Capacitor."""
from pathlib import Path
import re

MAIN_ACTIVITY_JAVA = """package com.chimiasama.forja2024;

import android.os.Build;
import android.os.Bundle;
import android.view.View;
import android.view.Window;
import android.view.WindowManager;
import androidx.core.view.WindowCompat;
import androidx.core.view.WindowInsetsCompat;
import androidx.core.view.WindowInsetsControllerCompat;
import com.getcapacitor.BridgeActivity;

public class MainActivity extends BridgeActivity {
    @Override
    public void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        enableImmersiveFullscreen();
    }

    @Override
    public void onResume() {
        super.onResume();
        enableImmersiveFullscreen();
    }

    @Override
    public void onWindowFocusChanged(boolean hasFocus) {
        super.onWindowFocusChanged(hasFocus);
        if (hasFocus) {
            enableImmersiveFullscreen();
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
    print("MainActivity.java configurado em modo imersivo sticky:", main_activity)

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
