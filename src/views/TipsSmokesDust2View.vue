<script setup lang="ts">
import { useRouter } from 'vue-router';

import { useImageToggle } from '@/scripts/scripts_d2';
import midDoors from '@/assets/smokes_d2/midDoors.png';
import midDoorsExample from '@/assets/smokes_d2/midDoorsExample.png';
import bExec from '@/assets/smokes_d2/bExec.png';
import bExecExample from '@/assets/smokes_d2/bExecExample.png';
import midCt from '@/assets/smokes_d2/midCt.png';
import midCtExample from '@/assets/smokes_d2/midCtExample.png';


const lineups = [
    { name: 'Porta do Meio', image: useImageToggle(midDoors, midDoorsExample), desc: 'Jump Throw' },
    { name: 'Exec B', image: useImageToggle(bExec, bExecExample), desc: 'Jump Throw e W + Jump Throw' },
    { name: 'CT Meio', image: useImageToggle(midCt, midCtExample), desc: 'Ctrl + Jump Throw' },
];

const router = useRouter();
</script>

<template>
    <div class="tips-smokes-layout">
        <button class="tips-btn-back" @click="router.push('/tips/smokes/')">Voltar</button>
        <h1>Smokes Dust2</h1>
            <div class="smokes-canva">
                <div v-for="lineup in lineups" :key="lineup.name" class="smokes-lineup">
                    <div class="smoke-title">
                        <h3>{{ lineup.name }}</h3>
                        <p>{{ lineup.desc }}</p>
                    </div>
                    <img :src="lineup.image.currentImage" :alt="`Smoke ${lineup.name}`"
                        @click="lineup.image.toggleImage" style="cursor: pointer;">
                </div>
            </div>
    </div>
</template>

<style src="./src/styles/tips.scss"></style>