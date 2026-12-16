package com.uce.sistemabiometrico.dominio.usecases

import android.graphics.Bitmap
import androidx.core.graphics.createBitmap
import com.google.zxing.BarcodeFormat
import com.journeyapps.barcodescanner.BarcodeEncoder
import kotlinx.coroutines.currentCoroutineContext
import kotlinx.coroutines.delay
import kotlinx.coroutines.flow.Flow
import kotlinx.coroutines.flow.flow
import kotlinx.coroutines.isActive
import java.util.UUID
import kotlin.time.Duration.Companion.milliseconds

class GenerateDinamicCode {
    operator fun invoke(size: Int = 8): Flow<Bitmap> = flow {
        val barcodeEncoder = BarcodeEncoder()
        while (currentCoroutineContext().isActive)
        {
            try {
                delay(1000.milliseconds)
                val bitmap = barcodeEncoder.encodeBitmap(UUID.randomUUID().toString().take(size), BarcodeFormat.QR_CODE, 400, 400)
                emit(bitmap)
            }catch (e: Exception)
            {
                val bitmap = createBitmap(400, 400)

                emit(bitmap)
            }
        }
    }
}
