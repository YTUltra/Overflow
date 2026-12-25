<script setup lang="ts">
import { onMounted, ref } from 'vue';
import { addDoc, collection } from 'firebase/firestore';
import { GoogleAuthProvider, onAuthStateChanged, signInWithPopup } from 'firebase/auth';

import SideBar from '@/components/SideBar.vue';
import { auth, db } from '@/firebase';

const isAuthenticated = ref(false);
const isLoading = ref(false);
const isSubmitting = ref(false);
const feedbackMessage = ref('');

const name = ref('');
const steamId = ref('');
const funcao = ref('Entry Fragger');
const nivelCS = ref(0);
const nivelGC = ref(0);
const nivelFI = ref(0);

onMounted(() => {
    onAuthStateChanged(auth, (user) => {
        isAuthenticated.value = !!user;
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

async function submitForm() {
    const user = auth.currentUser;

    if (!user) {
        feedbackMessage.value = 'Você precisa estar logado para enviar o formulário.';
        return;
    }

    isSubmitting.value = true;
    feedbackMessage.value = '';

    try {
        await addDoc(collection(db, 'Submitions'), {
            name: name.value.trim(),
            steamId: steamId.value.trim(),
            funcao: funcao.value,
            nivelCS: Number(nivelCS.value),
            nivelGC: Number(nivelGC.value),
            nivelFI: Number(nivelFI.value),
            submittedAt: new Date().toISOString(),
            userId: user.uid,
            userEmail: user.email,
        });

        feedbackMessage.value = 'Formulário enviado com sucesso!';
        name.value = '';
        steamId.value = '';
        funcao.value = 'Entry Fragger';
        nivelCS.value = 0;
        nivelGC.value = 0;
        nivelFI.value = 0;
    } catch (error) {
        feedbackMessage.value = error instanceof Error ? error.message : 'Erro ao enviar formulário.';
    } finally {
        isSubmitting.value = false;
    }
}
</script>

<template>
    <div class="layout">
        <SideBar option="form" />

        <main style="padding: 0; height: 100vh;">
            <section v-if="!isAuthenticated" class="auth-required-card">
                <h2>Para evitar spam de formulários, por favor entre com o Google.</h2>
            </section>

            <form v-else @submit.prevent="submitForm">
                <label for="name">Nome:</label>
                <input v-model="name" type="text" id="name" name="name" required />
                <label for="steamId">SteamID64 ou URL do perfil:</label>
                <input v-model="steamId" type="text" id="steamId" name="steamId" required />
                <label for="funcao">Função desejada:</label>
                <select v-model="funcao" name="funcao">
                    <option value="Entry Fragger">Entry Fragger</option>
                    <option value="AWPer">AWPer</option>
                    <option value="Suporte">Suporte</option>
                    <option value="In-Game Leader">In-Game Leader</option>
                    <option value="Lurker">Lurker</option>
                    <option value="Coach">Coach</option>
                </select>
                <label for="nivelCS">Nível no CS2:</label>
                <input type="number" v-model.number="nivelCS" id="nivelCS" name="nivelCS" min="0" max="30000" />
                <label for="nivelGC">Nível na GC: (deixe 0 se não possuir)</label>
                <input v-model.number="nivelGC" type="range" min="0" max="20" id="nivelGC" name="nivelGC" />
                <p id="nivelGCValue">{{ nivelGC }}</p>
                <label for="nivelFI">Nível na FaceIT: (deixe 0 se não possuir)</label>
                <input v-model.number="nivelFI" type="range" min="0" max="10" id="nivelFI" name="nivelFI" />
                <p id="nivelFIValue">{{ nivelFI }}</p>
                <button type="submit" :disabled="isSubmitting">
                    {{ isSubmitting ? 'Enviando...' : 'Enviar' }}
                </button>
                <p v-if="feedbackMessage" class="feedback">{{ feedbackMessage }}</p>
            </form>
        </main>
    </div>
</template>

<style src="./src/styles/form.scss"></style>