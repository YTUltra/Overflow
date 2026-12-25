<script setup lang="ts">
import { useRouter } from 'vue-router';

import SideBar from '@/components/SideBar.vue';

const router = useRouter();
</script>

<template>
  <div class="layout">
    <SideBar option="home" />
    <main style="padding: 0; height: 100vh;">
      <div class="banner">
        <h1>OVERFLOW</h1>
      </div>

      <section>
        <div>
          <h2>Sobre nós</h2>
          <p>
            Somos uma equipe amadora de Counter Strike 2.
            Buscamos montar um time forte e sincronizado, com o objetivo de competir profissionalmente.
            Com isso em mente, nossos jogadores precisam estar com foco e dedicação para aprimorar as habilidades
            individuais e coletivas.
          </p>
        </div>
        <div>
          <h2>Quer se juntar à nós?</h2>
          <p>Você pode fazer parte do time também. Preencha o formulário com seus dados e então aguarde o retorno de
            nossos
            administradores.</p>
          <button class="nav-btn" @click="router.push('/form')">Envie seu formulário</button>
        </div>
        <div>
          <h2>Quer aprender dicas de otimização e gameplay?</h2>
          <p>Aqui também podemos te ajudar a deixar o seu jogo o mais liso possível. E também ensinar estratégias de
            jogo ótimas para suas partidas.</p>
          <button class="nav-btn" @click="router.push('/tips')">Acesse as dicas aqui</button>
        </div>
        <div>
          <h2>Se tiver alguma dúvida</h2>
          <p>Entre em contato com a gente pelo <a href="https://discord.gg/fFU6m3Ugwb" target="_blank">Discord</a> ou
            pelo nosso e-mail: overflowbroficial@gmail.com</p>
        </div>
      </section>
    </main>
  </div>
</template>

<style src="./src/styles/home.scss"></style>