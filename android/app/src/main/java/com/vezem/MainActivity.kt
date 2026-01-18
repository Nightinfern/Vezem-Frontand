package com.vezem

import android.content.res.Configuration
import android.os.Bundle
import android.util.DisplayMetrics
import com.facebook.react.ReactActivity
import com.facebook.react.ReactActivityDelegate
import com.facebook.react.defaults.DefaultNewArchitectureEntryPoint.fabricEnabled
import com.facebook.react.defaults.DefaultReactActivityDelegate

class MainActivity : ReactActivity() {

  /**
   * Returns the name of the main component registered from JavaScript. This is used to schedule
   * rendering of the component.
   */
  override fun getMainComponentName(): String = "vezem"

  /**
   * Returns the instance of the [ReactActivityDelegate]. We use [DefaultReactActivityDelegate]
   * which allows you to enable New Architecture with a single boolean flags [fabricEnabled]
   */
  override fun createReactActivityDelegate(): ReactActivityDelegate =
      DefaultReactActivityDelegate(this, mainComponentName, fabricEnabled)

  override fun onCreate(savedInstanceState: Bundle?) {
    super.onCreate(savedInstanceState)
    // Блокируем системное масштабирование шрифтов и UI
    // Устанавливаем фиксированный density для единообразного отображения
    val displayMetrics = resources.displayMetrics
    val fixedDensity = 3.0f // Стандартный density для xxhdpi (можно изменить на 2.0f для xhdpi)
    displayMetrics.density = fixedDensity
    displayMetrics.scaledDensity = fixedDensity
    resources.updateConfiguration(resources.configuration, displayMetrics)
  }

  override fun onConfigurationChanged(newConfig: Configuration) {
    super.onConfigurationChanged(newConfig)
    // Сохраняем фиксированный density при изменении конфигурации
    val displayMetrics = resources.displayMetrics
    val fixedDensity = 3.0f
    displayMetrics.density = fixedDensity
    displayMetrics.scaledDensity = fixedDensity
    resources.updateConfiguration(resources.configuration, displayMetrics)
  }
}
