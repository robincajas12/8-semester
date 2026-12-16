package com.uce.sistemabiometrico.presentacion.viewmodels

import android.R
import android.graphics.Bitmap
import android.widget.ImageView
import androidx.core.graphics.createBitmap
import androidx.lifecycle.MutableLiveData
import androidx.lifecycle.ViewModel
import androidx.lifecycle.viewModelScope
import com.google.zxing.BarcodeFormat
import com.journeyapps.barcodescanner.BarcodeEncoder
import com.uce.sistemabiometrico.dominio.usecases.GenerateDinamicCode
import kotlinx.coroutines.flow.SharingStarted
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.flow.stateIn
import kotlinx.coroutines.launch


class MainViewModel : ViewModel() {
    val token get() = _token
    private var _token = MutableLiveData<Bitmap>()
    val text get() = _text
    private var _text = MutableLiveData<String>()

    init {
       // getDinamicCode(GenerateDinamicCode())
    }
    private val generateDinamicCode = (GenerateDinamicCode())
    val qr : StateFlow<Bitmap> = generateDinamicCode().stateIn(viewModelScope, SharingStarted.WhileSubscribed(3000),
        createBitmap(200,200)
    )

    fun getDinamicCode(generateDinamicCode: GenerateDinamicCode) { // esto va en el caso de uso
        viewModelScope.launch {
            qr.collect {  _token.postValue(it) }
        }

    }
}
