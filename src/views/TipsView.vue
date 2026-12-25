<script setup lang="ts">
import { useRouter } from 'vue-router';

import SideBar from '@/components/SideBar.vue';

const router = useRouter();
</script>

<template>
    <div class="layout">
        <SideBar option="tips" />

        <main style="padding: 0; height: 100vh;">
            <div class="tips-layout">
                <h1>Bem vindo ao painel de dicas da Overflow!</h1>
                <h2>Aqui iremos providenciar informações úteis sobre como configurar o seu jogo e também utilitárias
                    importantes para usar em suas partidas.</h2>
                <div class="tips-grid">
                    <button class="tips-btn" @click="router.push('/tips/settings')">
                        <img src="@/assets/settings-icon.svg" alt="Configurações" />
                        Configurações</button>
                    <button class="tips-btn" @click="router.push('/tips/smokes')">
                        <img src="@/assets/smokes.png" alt="Smokes" />
                        Smokes</button>
                </div>
            </div>
        </main>
    </div>
</template>

<style src="./src/styles/tips.scss"></style>
