package com.example.recyclerview.ui.viewmodels

import android.R
import androidx.lifecycle.LiveData
import androidx.lifecycle.MutableLiveData
import androidx.lifecycle.ViewModel
import androidx.lifecycle.liveData
import androidx.lifecycle.viewModelScope
import com.example.recyclerview.logic.users.LoginUserUseCase
import com.google.firebase.auth.FirebaseAuth
import kotlinx.coroutines.launch
data class LoginData(
    val email: String, val password: String
)
class LoginViewModel : ViewModel(){
    var message : MutableLiveData<String> = MutableLiveData("")
    var isAuth : MutableLiveData<Boolean?> = MutableLiveData()
    public fun singInWithEmailAndPassword(auth: FirebaseAuth, loginData: LoginData)
    {
        val singIn = LoginUserUseCase(auth)
        viewModelScope.launch {

                singIn(loginData.email, loginData.password).onSuccess {
                        us -> isAuth.postValue(true)
                }.onFailure {
                        er -> isAuth.postValue(false)
                        message.postValue(er.localizedMessage)
                }
            }


    }


}
