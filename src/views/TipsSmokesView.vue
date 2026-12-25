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
            <h1>Painel de smokes</h1>
            <div class="tips-smokes-canva">
                <div class="map-card_dust2" @click="router.push('/tips/smokes/dust2')">
                    <img src="https://raw.githubusercontent.com/MurkyYT/cs2-map-icons/main/images/de_dust2.png"
                        alt="Dust2" width="40%" height="auto" />
                    <h3>Dust2</h3>
                </div>
                <div class="map-card_mirage" @click="router.push('/tips/smokes/mirage')">
                    <img src="https://raw.githubusercontent.com/MurkyYT/cs2-map-icons/main/images/de_mirage.png"
                        alt="Mirage" width="40%" height="auto" />
                    <h3>Mirage</h3>
                </div>
                <div class="map-card_inferno" @click="router.push('/tips/smokes/inferno')">
                    <img src="https://raw.githubusercontent.com/MurkyYT/cs2-map-icons/main/images/de_inferno.png"
                        alt="Inferno" width="40%" height="auto" />
                    <h3>Inferno</h3>
                </div>
                <div class="map-card_anubis" @click="router.push('/tips/smokes/anubis')">
                    <img src="https://raw.githubusercontent.com/MurkyYT/cs2-map-icons/main/images/de_anubis.png"
                        alt="Dust2" width="40%" height="auto" />
                    <h3>Anubis</h3>
                </div>
                <div class="map-card_ancient" @click="router.push('/tips/smokes/ancient')">
                    <img src="https://raw.githubusercontent.com/MurkyYT/cs2-map-icons/main/images/de_ancient.png"
                        alt="Mirage" width="40%" height="auto" />
                    <h3>Ancient</h3>
                </div>
                <div class="map-card_nuke" @click="router.push('/tips/smokes/nuke')">
                    <img src="https://raw.githubusercontent.com/MurkyYT/cs2-map-icons/main/images/de_nuke.png"
                        alt="Inferno" width="40%" height="auto" />
                    <h3>Nuke</h3>
                </div>
                <div class="map-card_cache" @click="router.push('/tips/smokes/cache')">
                    <img src="https://raw.githubusercontent.com/MurkyYT/cs2-map-icons/main/images/de_cache.png"
                        alt="Inferno" width="40%" height="auto" />
                    <h3>Cache</h3>
                </div>
            </div>
            </div>

        </main>
    </div>
</template>

<style src="./src/styles/tips.scss"></style>