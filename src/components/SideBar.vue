<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { GoogleAuthProvider, onAuthStateChanged, signInWithPopup, signOut } from 'firebase/auth'
import { useRouter } from 'vue-router'

import { auth } from '@/firebase'

defineProps<{ option: string }>();

const router = useRouter();
const userName = ref('');
const userPhoto = ref('');
const isAuthenticated = ref(false);
const isLoading = ref(false);
const currentUserId = ref('');
const allowedAdminUid = 'uhZBUFSt1kOgblDbcoEvdlRdeAW2';

onMounted(() => {
  onAuthStateChanged(auth, (user) => {
    if (user) {
      userName.value = user.displayName || 'Usuário';
      userPhoto.value = user.photoURL || '';
      currentUserId.value = user.uid;
      isAuthenticated.value = true;
    } else {
      userName.value = '';
      userPhoto.value = '';
      currentUserId.value = '';
      isAuthenticated.value = false;
    }
  });
});

async function loginWithGoogle() {
  isLoading.value = true;

  try {
    const provider = new GoogleAuthProvider();
    await signInWithPopup(auth, provider);
  } finally {
    isLoading.value = false;
  }
}

async function logout() {
  await signOut(auth);
}
</script>

<template>
  <aside class="sidebar">
    <div class="sidebar_content">
      <img src="@/assets/logo.svg" alt="Logo" class="logo" width="125" height="125" />

      <nav class="sidebar_nav">
        <a class="sidebar_link" :class="option == 'home' && 'sidebar_link_active'" href="#"
          @click.prevent="router.push('/home')">Home</a>
        <a class="sidebar_link" :class="option == 'team' && 'sidebar_link_active'" href="#"
          @click.prevent="router.push('/team')">Time</a>
        <a class="sidebar_link" :class="option == 'form' && 'sidebar_link_active'" href="#"
          @click.prevent="router.push('/form')">Candidatar-se</a>
        <a class="sidebar_link" :class="option == 'tips' && 'sidebar_link_active'" href="#"
          @click.prevent="router.push('/tips')">Dicas</a>
        <a v-if="currentUserId === allowedAdminUid" class="sidebar_link"
          :class="option == 'admin' && 'sidebar_link_active'" href="#" @click.prevent="router.push('/admin')">Admin</a>
      </nav>
    </div>

    <div class="sidebar_auth">
      <button v-if="!isAuthenticated" class="auth_button" type="button" :disabled="isLoading" @click="loginWithGoogle">
        <img src="https://cdn-icons-png.flaticon.com/512/2991/2991148.png" width="30" height="30" alt="Google Logo" />
        <p>Entrar com o Google</p>
      </button>

      <div v-else class="user_card">
        <img v-if="userPhoto" :src="userPhoto" :alt="userName" />
        <span>{{ userName }}</span>
        <button type="button" class="auth_button auth_button_secondary" @click="logout">Sair</button>
      </div>
    </div>
  </aside>
</template>

<style src="./src/styles/sidebar.scss"></style>