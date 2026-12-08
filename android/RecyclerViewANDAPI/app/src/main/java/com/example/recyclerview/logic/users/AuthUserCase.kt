package com.example.recyclerview.logic.users

import com.google.firebase.auth.FirebaseAuth
import com.google.firebase.auth.FirebaseUser
import kotlinx.coroutines.tasks.await

class LoginUserUseCase(val auth: FirebaseAuth) {

    suspend operator fun invoke(email: String, password: String): Result<FirebaseUser> {
        return try {
            val user = auth.signInWithEmailAndPassword(email, password).await().user
            if (user != null) {
                Result.success(user)
            } else {
                Result.failure(RuntimeException("No user found"))
            }
        } catch (e: Exception) {
            Result.failure(e)
        }
    }
}


class RegisterUserUseCase(val auth: FirebaseAuth) {

    suspend fun invoke(email: String, password: String): Result<FirebaseUser> {
        return try {
            val user = auth.createUserWithEmailAndPassword(email, password).await().user
            if (user != null) {
                Result.success(user)
            } else {
                Result.failure(RuntimeException("No user found"))
            }
        } catch (e: Exception) {
            Result.failure(e)
        }
    }
}

class Logout(val auth: FirebaseAuth)
{
    suspend fun invoke(){
        auth.signOut()
    }
}