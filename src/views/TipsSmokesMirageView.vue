<script setup lang="ts">
import { useRouter } from 'vue-router';

import { useImageToggle } from '@/scripts/scripts_d2';
import upperConnector from '@/assets/smokes_mirage/upperConnector.png';
import upperConnectorExample from '@/assets/smokes_mirage/upperConnectorExample.png';
import stairs from '@/assets/smokes_mirage/stairs.png';
import stairsExample from '@/assets/smokes_mirage/stairsExample.png';
import short from '@/assets/smokes_mirage/short.png';
import shortExample from '@/assets/smokes_mirage/shortExample.png';
import lowerStairs from '@/assets/smokes_mirage/lowerStairs.png';
import lowerStairsExample from '@/assets/smokes_mirage/lowerStairsExample.png';
import jungle from '@/assets/smokes_mirage/jungle.png';
import jungleExample from '@/assets/smokes_mirage/jungleExample.png';
import ct from '@/assets/smokes_mirage/ct.png';
import ctExample from '@/assets/smokes_mirage/ctExample.png';
import connector from '@/assets/smokes_mirage/connector.png';
import connectorExample from '@/assets/smokes_mirage/connectorExample.png';
import bWindow from '@/assets/smokes_mirage/bWindow.png';
import bWindowExample from '@/assets/smokes_mirage/bWindowExample.png';
import bShort from '@/assets/smokes_mirage/bShort.png';
import bShortExample from '@/assets/smokes_mirage/bShortExample.png';
import bRightArc from '@/assets/smokes_mirage/bRightArc.png';
import bRightArcExample from '@/assets/smokes_mirage/bRightArcExample.png';
import bLeftArc from '@/assets/smokes_mirage/bLeftArc.png';
import bLeftArcExample from '@/assets/smokes_mirage/bLeftArcExample.png';
import bDoor from '@/assets/smokes_mirage/bDoor.png';
import bDoorExample from '@/assets/smokes_mirage/bDoorExample.png';
import windowLineup from '@/assets/smokes_mirage/windowLineups.png';

const lineupsMid = [
    { name: 'Ligação', image: useImageToggle(connector, connectorExample), desc: 'Jump Throw' },
    { name: 'L', image: useImageToggle(short, shortExample), desc: 'Jump Throw' },
    { name: 'Janelão', image: useImageToggle(windowLineup, windowLineup), desc: 'W + Jump Throw' },
];

const lineupsA = [
    { name: 'CT', image: useImageToggle(ct, ctExample), desc: 'Jump Throw' },
    { name: 'Passagem', image: useImageToggle(lowerStairs, lowerStairsExample), desc: 'Jump Throw' },
    { name: 'Cabecinha', image: useImageToggle(stairs, stairsExample), desc: 'Jump Throw' },
    { name: 'Ligação Cima', image: useImageToggle(upperConnector, upperConnectorExample), desc: 'Jump Throw' },
    { name: 'Jungle', image: useImageToggle(jungle, jungleExample), desc: 'Jump Throw' },
];

const lineupsB = [
    { name: 'Porta B', image: useImageToggle(bDoor, bDoorExample), desc: 'Jump Throw' },
    { name: 'Janela B', image: useImageToggle(bWindow, bWindowExample), desc: 'Jump Throw' },
    { name: 'L do B', image: useImageToggle(bShort, bShortExample), desc: 'Esquerdo' },
    { name: 'Arco Direito B', image: useImageToggle(bRightArc, bRightArcExample), desc: 'Jump Throw' },
    { name: 'Arco Esquerdo B', image: useImageToggle(bLeftArc, bLeftArcExample), desc: 'Jump Throw' },
];

const router = useRouter();
</script>

<template>
            <div class="tips-smokes-layout">
                <button class="tips-btn-back" @click="router.push('/tips/smokes/')">Voltar</button>
                <h1>Smokes Mirage</h1>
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
