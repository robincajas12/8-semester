package com.example.recyclerview.data.repositories

import com.google.firebase.firestore.FirebaseFirestore

class FireStoreRepository(private val db : FirebaseFirestore) {
    fun saveData(){
        db.document()
    }
}