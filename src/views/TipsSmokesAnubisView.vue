<script setup lang="ts">
import { useRouter } from 'vue-router';

import { useImageToggle } from '@/scripts/scripts_d2';
import bLeft from '@/assets/smokes_anubis/bLeft.png';
import bLeftExample from '@/assets/smokes_anubis/bLeftExample.png';
import bRight from '@/assets/smokes_anubis/bRight.png';
import bRightExample from '@/assets/smokes_anubis/bRightExample.png';
import connector from '@/assets/smokes_anubis/connector.png';
import connectorExample from '@/assets/smokes_anubis/connectorExample.png';
import connectorA from '@/assets/smokes_anubis/connectorA.png';
import connectorAExample from '@/assets/smokes_anubis/connectorAExample.png';
import heaven from '@/assets/smokes_anubis/heaven.png';
import heavenExample from '@/assets/smokes_anubis/heavenExample.png';
import mid from '@/assets/smokes_anubis/mid.png';
import midExample from '@/assets/smokes_anubis/midExample.png';
import midDoors from '@/assets/smokes_anubis/midDoors.png';
import midDoorsExample from '@/assets/smokes_anubis/midDoorsExample.png';

const lineupsA = [
    { name: 'Ligação', image: useImageToggle(connectorA, connectorAExample), desc: 'Esquerdo' },
    { name: 'Céu', image: useImageToggle(heaven, heavenExample), desc: 'Jump Throw' },
];

const lineupsMid = [
    { name: 'Rato', image: useImageToggle(connector, connectorExample), desc: 'Jump Throw' },
    { name: 'Porta do Meio', image: useImageToggle(midDoors, midDoorsExample), desc: 'Jump Throw' },
    { name: 'Meio', image: useImageToggle(mid, midExample), desc: 'Jump Throw' },
];

const lineupsB = [
    { name: 'B Esquerda', image: useImageToggle(bLeft, bLeftExample), desc: 'Jump Throw' },
    { name: 'B Direita', image: useImageToggle(bRight, bRightExample), desc: 'Esquerdo' },
];

const router = useRouter();
</script>

<template>
    <div class="tips-smokes-layout">
                <button class="tips-btn-back" @click="router.push('/tips/smokes/')">Voltar</button>
                <h1>Smokes Anubis</h1>
                <details>
                    <summary>Bomb A</summary>
                    <div class="smokes-canva">
                        <div v-for="lineup in lineupsA" :key="lineup.name" class="smokes-lineup">
                            <div class="smoke-title">
                                <h3>{{ lineup.name }}</h3>
                                <p>{{ lineup.desc }}</p>
                            </div>
                            <img :src="lineup.image.currentImage" :alt="`Smoke ${lineup.name}`"
                                @click="lineup.image.toggleImage" style="cursor: pointer;">
                        </div>
                    </div>
                </details>
                <details>
                    <summary>Bomb B</summary>
                    <div class="smokes-canva">
                        <div v-for="lineup in lineupsB" :key="lineup.name" class="smokes-lineup">
                            <div class="smoke-title">
                                <h3>{{ lineup.name }}</h3>
                                <p>{{ lineup.desc }}</p>
                            </div>
                            <img :src="lineup.image.currentImage" :alt="`Smoke ${lineup.name}`"
                                @click="lineup.image.toggleImage" style="cursor: pointer;">
                        </div>
                    </div>
                </details>
                <details>
                    <summary>Meio</summary>
                    <div class="smokes-canva">
                        <div v-for="lineup in lineupsMid" :key="lineup.name" class="smokes-lineup">
                            <div class="smoke-title">
                                <h3>{{ lineup.name }}</h3>
                                <p>{{ lineup.desc }}</p>
                            </div>
                            <img :src="lineup.image.currentImage" :alt="`Smoke ${lineup.name}`"
                                @click="lineup.image.toggleImage" style="cursor: pointer;">
                        </div>
                    </div>
                </details>
            </div>
</template>

<style src="./src/styles/tips.scss"></style>