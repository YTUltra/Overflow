<script setup lang="ts">
import SideBar from '@/components/SideBar.vue';
</script>

<template>
    <div class="layout">
        <SideBar option="tips" />

        <main>
            <div class="tips-layout">
                <h1>Configurações</h1>
                <div class="tips-grid">
                    <div>
                        <h2>Gráficos</h2>
                        <p>Recomendamos utilizar o contraste de jogadores ativado, NVIDIA Reflex ativado e todos os
                            gráficos no mínimo exceto "Sombras dinâmicas". Caso tenha um computador mais potente,
                            ativar o antialiasing pode ser útil</p>
                        <img class="tips-img" src="@/assets/graphics.png" alt="Gráficos" />
                    </div>
                    <div>
                        <h2>Áudio</h2>
                        <p>Para o áudio, o ideal é utilizar o perfil de equalização no "Nítido", isolamento em 80% e
                            correção de perspectiva ativada.</p>
                        <img class="tips-img" src="@/assets/audio.png" alt="Áudio" />
                    </div>
                </div>
            </div>
        </main>
    </div>
</template>

<style src="./src/styles/tips.scss"></style>