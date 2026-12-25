<script setup lang="ts">
import { onMounted, ref } from 'vue';
import { collection, getDocs, orderBy, query } from 'firebase/firestore';

import SideBar from '@/components/SideBar.vue';
import { db } from '@/firebase';
import defaultProfilePicture from '@/assets/DefaultPFP.jpg';

type TeamMember = {
    id: string;
    steamId: string;
    avatarUrl?: string;
    steamName?: string;
    funcao?: string;
};

const teamMembers = ref<TeamMember[]>([]);
const isLoadingMembers = ref(false);
const membersError = ref('');
const profileInput = ref('');
const profileName = ref('');
const avatarUrl = ref('');
const isLoading = ref(false);
const errorMessage = ref('');

function normalizeProfileInput(value: string) {
    const trimmed = value.trim();

    if (!trimmed) {
        return '';
    }

    return trimmed;
}

function resolveSteamProfilePath(value: string) {
    const trimmed = value.trim();

    if (/^https?:\/\//i.test(trimmed)) {
        try {
            const url = new URL(trimmed);
            const numericProfileMatch = url.pathname.match(/\/profiles\/(\d{17})/i);

            if (numericProfileMatch?.[1]) {
                return `profiles/${numericProfileMatch[1]}`;
            }

            const vanityMatch = url.pathname.match(/\/id\/([^/?#]+)/i);

            if (vanityMatch?.[1]) {
                return `id/${vanityMatch[1]}`;
            }
        } catch {
            return '';
        }
    }

    if (/^\d{17}$/.test(trimmed)) {
        return `profiles/${trimmed}`;
    }

    return `id/${encodeURIComponent(trimmed)}`;
}

async function fetchSteamProfileData(steamId: string) {
    const profilePath = resolveSteamProfilePath(steamId);

    if (!profilePath) {
        throw new Error('SteamID inválido.');
    }

    const configuredProxy = import.meta.env.VITE_STEAM_PROFILE_PROXY_URL?.replace(/\/$/, '');
    const profileUrl = configuredProxy
        ? `${configuredProxy}?path=${encodeURIComponent(profilePath)}`
        : `/steam-api/${profilePath}?xml=1`;
    const response = await fetch(profileUrl, {
        headers: {
            Accept: 'application/xml, text/xml',
        },
    });

    if (!response.ok) {
        throw new Error('Não foi possível consultar o perfil Steam.');
    }

    const xmlText = await response.text();
    const parser = new DOMParser();
    const xmlDoc = parser.parseFromString(xmlText, 'application/xml');
    const parserError = xmlDoc.querySelector('parsererror');

    if (parserError) {
        throw new Error('A resposta do perfil Steam não pôde ser lida.');
    }

    const profileNode = xmlDoc.querySelector('profile');
    const avatarFull = profileNode?.querySelector('avatarFull')?.textContent?.trim();
    const steamName = profileNode?.querySelector('steamID')?.textContent?.trim();

    return {
        avatarUrl: avatarFull,
        steamName: steamName || 'N/A',
    };
}

async function loadTeamMembers() {
    isLoadingMembers.value = true;
    membersError.value = '';

    try {
        const membersCollection = collection(db, 'teamMembers');
        const membersQuery = query(membersCollection, orderBy('order', 'asc'));
        const snapshot = await getDocs(membersQuery);

        const members = await Promise.all(
            snapshot.docs
                .slice(0, 5)
                .map(async (doc) => {
                    const data = doc.data();
                    const steamId = String(data.steamId || '').trim();

                    const profileData = steamId ? await fetchSteamProfileData(steamId) : null;

                    return {
                        id: doc.id,
                        steamId,
                        avatarUrl: profileData?.avatarUrl,
                        steamName: profileData?.steamName,
                        funcao: String(data.funcao || '').trim(),
                    } as TeamMember;
                }),
        );

        teamMembers.value = members;
    } catch (error) {
        membersError.value = error instanceof Error ? error.message : 'Erro ao carregar os integrantes.';
    } finally {
        isLoadingMembers.value = false;
    }
}

async function loadSteamProfile() {
    const normalizedValue = normalizeProfileInput(profileInput.value);

    if (!normalizedValue) {
        errorMessage.value = 'Informe um SteamID64 ou uma URL de perfil Steam.';
        avatarUrl.value = '';
        profileName.value = '';
        return;
    }

    isLoading.value = true;
    errorMessage.value = '';
    avatarUrl.value = '';
    profileName.value = '';

    try {
        const profileData = await fetchSteamProfileData(normalizedValue);
        profileName.value = profileData.steamName;
        avatarUrl.value = profileData.avatarUrl || '';
    } catch (error) {
        errorMessage.value = error instanceof Error ? error.message : 'Ocorreu um erro inesperado.';
    } finally {
        isLoading.value = false;
    }
}

onMounted(() => {
    void loadTeamMembers();
});
</script>

<template>
    <div class="layout">
        <SideBar option="team" />

        <main style="padding: 0; height: 100vh;">
            <h1 class="team-title">Elenco atual</h1>

            <section v-if="isLoadingMembers" class="steam-profile-card">
                <p>Carregando integrantes...</p>
            </section>

            <section v-else-if="membersError" class="steam-profile-card">
                <p class="error-message">{{ membersError }}</p>
            </section>

            <div v-else class="team-grid">
                <article v-for="member in teamMembers" :key="member.id" class="team-card">
                    <img :src="member.avatarUrl || defaultProfilePicture" :alt="member.steamName" />
                    <h3><b>{{ member.steamName || 'N/A' }}</b></h3>
                    <p>{{ member.funcao || 'N/A' }}</p>
                </article>
            </div>
        </main>
    </div>
</template>

<style src="./src/styles/team.scss"></style>
