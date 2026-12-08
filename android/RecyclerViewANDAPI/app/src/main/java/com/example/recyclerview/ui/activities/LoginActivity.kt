package com.example.recyclerview.ui.activities

import android.content.Intent
import android.os.Bundle
import android.widget.Toast
import androidx.activity.viewModels
import androidx.appcompat.app.AlertDialog
import androidx.appcompat.app.AppCompatActivity
import com.example.recyclerview.R
import com.example.recyclerview.databinding.ActivityLoginBinding
import com.example.recyclerview.logic.users.LoginUserUseCase
import com.example.recyclerview.logic.users.RegisterUserUseCase
import com.example.recyclerview.ui.viewmodels.LoginData
import com.example.recyclerview.ui.viewmodels.LoginViewModel
import com.google.android.material.dialog.MaterialAlertDialogBuilder
import com.google.android.material.snackbar.Snackbar
import com.google.firebase.auth.FirebaseAuth
import com.google.firebase.auth.FirebaseAuthException
import kotlinx.coroutines.CoroutineScope
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.SupervisorJob
import kotlinx.coroutines.cancel
import kotlinx.coroutines.launch

class LoginActivity : AppCompatActivity() {
        private  val loginViewModel: LoginViewModel by viewModels()
    private lateinit var binding: ActivityLoginBinding
    private val scope = CoroutineScope(SupervisorJob() + Dispatchers.Main.immediate)
    private val auth = FirebaseAuth.getInstance()
    private val loginUserCase by lazy { LoginUserUseCase(auth) }
    private val registerUserCase by lazy { RegisterUserUseCase(auth) }
    private fun initObservers(){
        loginViewModel.message.observe(this){ valor ->
            Snackbar.make(binding.root, valor, Snackbar.LENGTH_LONG).show()
        }

        loginViewModel.isAuth.observe(this){ value ->
            when (value) {
                true -> openMainActivity()
                false -> MaterialAlertDialogBuilder(this)
                    .setTitle("uwuwuw")
                    .setPositiveButton("OK"){ dialog, _ ->
                        dialog.dismiss() // lo esconde
                    }
                    .setNegativeButton("CancelXD"){ dialog, _ ->
                        dialog.cancel() // lo elimina

                    }
                    .show()
                null -> Unit
            }
        }
    }
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)

        binding = ActivityLoginBinding.inflate(layoutInflater)
        setContentView(binding.root)

        // Si ya hay una sesión activa, entra directamente a la pantalla principal.
        if (auth.currentUser != null) {
            openMainActivity()
            return
        }

        binding.loginButton.setOnClickListener {
            //authenticate(register = false)
            loginViewModel.singInWithEmailAndPassword(auth, LoginData(
                binding.emailEditText.text.toString(),
                binding.passwordEditText.text.toString()))


        }
        binding.createUserButton.setOnClickListener { authenticate(register = true) }
        initObservers()
    }

    override fun onDestroy() {
        scope.cancel()
        super.onDestroy()
    }

    private fun authenticate(register: Boolean) {
        val email = binding.emailEditText.text?.toString()?.trim().orEmpty()
        val password = binding.passwordEditText.text?.toString().orEmpty()

        binding.emailInput.error = null
        binding.passwordInput.error = null

        when {
            email.isEmpty() -> {
                binding.emailInput.error = getString(R.string.login_error_email)
                return
            }
            password.length < MIN_PASSWORD_LENGTH -> {
                binding.passwordInput.error = getString(R.string.login_error_password)
                return
            }
        }

        setLoading(true)
        scope.launch {
            val result = if (register) {
                registerUserCase.invoke(email, password)
            } else {
                loginUserCase.invoke(email, password)
            }

            setLoading(false)
            result.fold(
                onSuccess = { openMainActivity() },
                onFailure = { error ->
                    val message = when {
                        error is FirebaseAuthException &&
                            error.errorCode == "auth/configuration-not-found" ->
                            getString(R.string.login_error_configuration)
                        else -> error.localizedMessage ?: getString(R.string.login_error_generic)
                    }
                    Toast.makeText(this@LoginActivity, message, Toast.LENGTH_LONG).show()
                }
            )
        }
    }

    private fun setLoading(loading: Boolean) {
        binding.loginButton.isEnabled = !loading
        binding.createUserButton.isEnabled = !loading
        binding.loginProgressBar.visibility = if (loading) android.view.View.VISIBLE else android.view.View.GONE
    }

    private fun openMainActivity() {
        startActivity(Intent(this, MainActivity::class.java))
        finish()
    }

    private companion object {
        const val MIN_PASSWORD_LENGTH = 6
    }
}
