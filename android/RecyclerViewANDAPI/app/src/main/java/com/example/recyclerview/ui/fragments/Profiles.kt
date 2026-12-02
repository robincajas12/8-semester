package com.example.recyclerview.ui.fragments

import android.os.Bundle
import android.view.LayoutInflater
import android.view.View
import android.view.ViewGroup
import android.widget.Toast
import androidx.fragment.app.Fragment
import androidx.lifecycle.lifecycleScope
import androidx.recyclerview.widget.LinearLayoutManager
import com.example.recyclerview.databinding.FragmentProfilesBinding
import com.example.recyclerview.ui.adapters.UserAdapter
import com.google.firebase.Firebase
import com.google.firebase.firestore.Filter
import com.google.firebase.firestore.FirebaseFirestore
import com.google.firebase.storage.storage
import kotlinx.coroutines.async
import kotlinx.coroutines.launch

class Profiles : Fragment() {
    val storage = FirebaseFirestore.getInstance()
    private var _binding: FragmentProfilesBinding? = null
    private val binding get() = _binding!!

    override fun onCreateView(
        inflater: LayoutInflater,
        container: ViewGroup?,
        savedInstanceState: Bundle?
    ): View {
        _binding = FragmentProfilesBinding.inflate(inflater, container, false)
        return binding.root
    }

    override fun onViewCreated(view: View, savedInstanceState: Bundle?) {
        super.onViewCreated(view, savedInstanceState)
        initRecyclerView()
    }

    private fun initRecyclerView() {

        val userAdapter = UserAdapter()

        binding.myRecyclerView.layoutManager = LinearLayoutManager(requireContext())
        binding.myRecyclerView.adapter = userAdapter
        userAdapter.loadUsers(viewLifecycleOwner.lifecycleScope)
        lifecycleScope.launch {
            storage()
        }


    }
    suspend fun storage()
    {
        var storageRef = storage.collection("users").add(hashMapOf<String, String>())

    }
    override fun onDestroyView() {
        super.onDestroyView()
        _binding = null
    }
}
