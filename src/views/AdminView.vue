<script setup lang="ts">
import { onMounted, ref } from 'vue';
import { addDoc, collection, deleteDoc, doc, getDocs, orderBy, query, updateDoc } from 'firebase/firestore';

import SideBar from '@/components/SideBar.vue';
import { db } from '@/firebase';

type TeamMember = {
    id: string;
    name: string;
    steamId: string;
    funcao: string;
    order: number;
};

const members = ref<TeamMember[]>([]);
const name = ref('');
const steamId = ref('');
const order = ref(1);
const funcao = ref('');
const isSaving = ref(false);
const isLoading = ref(false);
const feedbackMessage = ref('');

async function loadMembers() {
    isLoading.value = true;
    feedbackMessage.value = '';

    try {
        const membersCollection = collection(db, 'teamMembers');
        const membersQuery = query(membersCollection, orderBy('order', 'asc'));
        const snapshot = await getDocs(membersQuery);

        members.value = snapshot.docs.map((docSnapshot) => ({
            id: docSnapshot.id,
            name: String(docSnapshot.data().name || 'Integrante'),
            steamId: String(docSnapshot.data().steamId || ''),
            order: Number(docSnapshot.data().order || 0),
            funcao: String(docSnapshot.data().funcao || ''),
        }));
    } catch (error) {
        feedbackMessage.value = error instanceof Error ? error.message : 'Erro ao carregar membros.';
    } finally {
        isLoading.value = false;
    }
}

async function addMember() {
    if (!name.value.trim() || !steamId.value.trim()) {
        feedbackMessage.value = 'Preencha nome e SteamID.';
        return;
    }

    isSaving.value = true;
    feedbackMessage.value = '';

    try {
        await addDoc(collection(db, 'teamMembers'), {
            name: name.value.trim(),
            steamId: steamId.value.trim(),
            funcao: funcao.value.trim(),
            order: Number(order.value),
        });

        name.value = '';
        steamId.value = '';
        funcao.value = '';
        order.value = members.value.length + 1;
        feedbackMessage.value = 'Membro adicionado com sucesso.';
        await loadMembers();
    } catch (error) {
        feedbackMessage.value = error instanceof Error ? error.message : 'Erro ao salvar membro.';
    } finally {
        isSaving.value = false;
    }
}

async function removeMember(memberId: string) {
    try {
        await deleteDoc(doc(db, 'teamMembers', memberId));
        feedbackMessage.value = 'Membro removido com sucesso.';
        await loadMembers();
    } catch (error) {
        feedbackMessage.value = error instanceof Error ? error.message : 'Erro ao remover membro.';
    }
}

async function updateMemberOrder(memberId: string, newOrder: number) {
    try {
        await updateDoc(doc(db, 'teamMembers', memberId), {
            order: newOrder,
        });
        await loadMembers();
    } catch (error) {
        feedbackMessage.value = error instanceof Error ? error.message : 'Erro ao atualizar ordem.';
    }
}

onMounted(() => {
    void loadMembers();
});
</script>

<template>
    <div class="layout">
        <SideBar option="admin" />

        <main>
            <div class="admin-panel">
                <h1>Gerenciar Equipe</h1>

                <section class="admin-card">
                    <h2>Adicionar membro</h2>

                    <div class="admin-form">
                        <input v-model="name" type="text" placeholder="Nome do integrante" />
                        <input v-model="steamId" type="text" placeholder="SteamID64 ou URL do perfil" />
                        <select v-model="funcao">
                            <option value="">Função</option>
                            <option value="Entry Fragger">Entry Fragger</option>
                            <option value="AWPer">AWPer</option>
                            <option value="Suporte">Suporte</option>
                            <option value="In-Game Leader">In-Game Leader</option>
                            <option value="Lurker">Lurker</option>
                            <option value="Coach">Coach</option>
                        </select>
                        <input v-model.number="order" type="number" min="1" placeholder="Ordem" />
                        <button type="button" :disabled="isSaving" @click="addMember">
                            {{ isSaving ? 'Salvando...' : 'Adicionar' }}
                        </button>
                    </div>

                    <p v-if="feedbackMessage" class="feedback">{{ feedbackMessage }}</p>
                </section>

                <section class="admin-card">
                    <h2>Membros cadastrados</h2>

                    <p v-if="isLoading">Carregando...</p>
                    <ul v-else class="member-list">
                        <li v-for="member in members" :key="member.id" class="member-item">
                            <div>
                                <strong>{{ member.name }}</strong>
                                <p>{{ member.steamId }}</p>
                                <p>{{ member.funcao }}</p>
                            </div>

                            <div class="member-actions">
                                <input :value="member.order" type="number" min="1"
                                    @change="(event) => updateMemberOrder(member.id, Number((event.target as HTMLInputElement).value))" />
                                <button type="button" @click="removeMember(member.id)">Remover</button>
                            </div>
                        </li>
                    </ul>
                </section>
            </div>
        </main>
    </div>
</template>

<style src="./src/styles/admin.scss"></style>
