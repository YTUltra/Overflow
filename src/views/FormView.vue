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

        <main class="form-page">
            <section v-if="!isAuthenticated" class="auth-required-card">
                <span class="form-kicker">Overflow · Recrutamento</span>
                <h1>Vamos jogar juntos?</h1>
                <p>Entre com o Google pelo menu lateral para preencher sua candidatura.</p>
            </section>

            <form v-else class="application-form" @submit.prevent="submitForm">
                <header class="application-form__header">
                    <span class="form-kicker">Overflow · Recrutamento</span>
                    <h1>Faça parte do time</h1>
                </header>

                <div class="application-form__fields">
                    <div class="form-field">
                        <label for="name">Nome</label>
                        <input v-model="name" type="text" id="name" name="name" placeholder="Como podemos chamar você?" required />
                    </div>

                    <div class="form-field">
                        <label for="steamId">SteamID64 ou URL do perfil</label>
                        <input v-model="steamId" type="text" id="steamId" name="steamId" placeholder="Cole o link do seu perfil Steam" required />
                    </div>

                    <div class="form-field">
                        <label for="funcao">Função desejada</label>
                        <select v-model="funcao" id="funcao" name="funcao">
                            <option value="Entry Fragger">Entry Fragger</option>
                            <option value="AWPer">AWPer</option>
                            <option value="Suporte">Suporte</option>
                            <option value="In-Game Leader">In-Game Leader</option>
                            <option value="Lurker">Lurker</option>
                            <option value="Coach">Coach</option>
                        </select>
                    </div>

                    <div class="form-field">
                        <label for="nivelCS">Nível no CS2</label>
                        <input type="number" v-model.number="nivelCS" id="nivelCS" name="nivelCS" min="0" max="30000" placeholder="Ex.: 15000" />
                    </div>

                    <div class="form-field form-field--range">
                        <label for="nivelGC">Nível na GC <span>0 se não possuir</span></label>
                        <div class="form-range-control">
                            <input v-model.number="nivelGC" type="range" min="0" max="20" id="nivelGC" name="nivelGC" />
                            <output id="nivelGCValue">{{ nivelGC }}</output>
                        </div>
                    </div>

                    <div class="form-field form-field--range">
                        <label for="nivelFI">Nível na FaceIT <span>0 se não possuir</span></label>
                        <div class="form-range-control">
                            <input v-model.number="nivelFI" type="range" min="0" max="10" id="nivelFI" name="nivelFI" />
                            <output id="nivelFIValue">{{ nivelFI }}</output>
                        </div>
                    </div>
                </div>

                <button class="application-form__submit" type="submit" :disabled="isSubmitting">
                    {{ isSubmitting ? 'Enviando...' : 'Enviar candidatura' }}
                </button>
                <p v-if="feedbackMessage" class="feedback">{{ feedbackMessage }}</p>
            </form>
        </main>
    </div>
</template>

<style src="./src/styles/form.scss"></style>
