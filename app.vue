<template>
    <v-app>
      <v-app-bar :elevation="2" class="mb-10">
        <v-app-bar-title class="text-h6 ms-3">
          <v-icon icon="mdi-apps" @click="drawer = !drawer" />

          <span class="ms-1">SQL-List-Editor</span>
        </v-app-bar-title>
      </v-app-bar>

      <!-- Navigation drawer for menu actions -->
      <v-navigation-drawer v-model="drawer">
        <v-list>
          <!-- Menu items in the drawer with icons -->
          <v-list-item
            title="Home"
            prepend-icon="mdi-home"
            @click="navigateTo('/')"
          />

          <v-list-item
            title="SQL-Server"
            prepend-icon="mdi-cube-outline"
            @click="navigateTo('/sql/server')"
          />

          <v-list-item
            title="Reporting List"
            prepend-icon="mdi-cube-scan"
            @click="navigateTo('/sql/report')"
          />
        </v-list>
      </v-navigation-drawer>

      <v-main>
        <NuxtPage />
      </v-main>
      <v-footer color="secondary" height="30">
        <v-container class="text-center text-caption">
          © {{ new Date().getFullYear() }} SQL-List-Editor - All Rights Reserved
        </v-container>
      </v-footer>
    </v-app>
</template>

<script setup lang="ts">
  const drawer = ref(false)
</script>
