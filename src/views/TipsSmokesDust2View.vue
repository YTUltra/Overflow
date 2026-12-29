<script setup lang="ts">
import { useRouter } from 'vue-router';

import { useImageScale, useImageToggle } from '@/scripts/scripts_tips';
import midDoors from '@/assets/smokes_d2/midDoors.png';
import midDoorsExample from '@/assets/smokes_d2/midDoorsExample.png';
import bExec from '@/assets/smokes_d2/bExec.png';
import bExecExample from '@/assets/smokes_d2/bExecExample.png';
import midCt from '@/assets/smokes_d2/midCt.png';
import midCtExample from '@/assets/smokes_d2/midCtExample.png';


const lineupsB = [
    { name: 'Exec B', image: useImageToggle(bExec, bExecExample), scale: useImageScale(), desc: 'Jump Throw e W + Jump Throw' },
];

const lineupsMid = [
    { name: 'Porta do Meio', image: useImageToggle(midDoors, midDoorsExample), scale: useImageScale(), desc: 'Jump Throw' },
    { name: 'CT Meio', image: useImageToggle(midCt, midCtExample), scale: useImageScale(), desc: 'Ctrl + Jump Throw' },
];

const router = useRouter();
</script>

<template>
    <div class="tips-smokes-layout">
        <button class="tips-btn-back" @click="router.push('/tips/smokes/')">Voltar</button>
        <h1>Smokes Dust2</h1>
        <p class="smokes-hint">Botão esquerdo aplica zoom e botão direito mostra o exemplo.</p>
        <details>
            <summary>Bomb B</summary>
            <div class="smokes-canva">
                <div v-for="lineup in lineupsB" :key="lineup.name">
                    <div class="smoke-title">
                        <h3>{{ lineup.name }}</h3>
                        <p>{{ lineup.desc }}</p>
                    </div>
                    <div class="smokes-lineup">
                        <img :src="lineup.image.currentImage" :alt="`Smoke ${lineup.name}`"
                            @contextmenu.prevent="lineup.image.toggleImage" @click="lineup.scale.scaleImage"
                            :style="{ cursor: 'pointer', transform: 'scale(' + lineup.scale.scale + ')', zIndex: lineup.scale.scale > 1 ? 2 : 1 }">
                    </div>
                </div>
            </div>
        </details>
        <details>
            <summary>Meio</summary>
            <div class="smokes-canva">
                <div v-for="lineup in lineupsMid" :key="lineup.name">
                    <div class="smoke-title">
                        <h3>{{ lineup.name }}</h3>
                        <p>{{ lineup.desc }}</p>
                    </div>
                    <div class="smokes-lineup">
                        <img :src="lineup.image.currentImage" :alt="`Smoke ${lineup.name}`"
                            @contextmenu.prevent="lineup.image.toggleImage" @click="lineup.scale.scaleImage"
                            :style="{ cursor: 'pointer', transform: 'scale(' + lineup.scale.scale + ')', zIndex: lineup.scale.scale > 1 ? 2 : 1 }">
                    </div>
                </div>
            </div>
        </details>
    </div>
</template>

<style src="./src/styles/tips.scss"></style>

