<template>
  <v-btn-toggle
    v-model="tab"
    color="primary"
    density="compact"
    variant="outlined"
    rounded="pill"
    style="height: 25px"
    mandatory
  >
    <v-btn
      :prepend-icon="mdiCodeJson"
      value="json"
      size="small"
    >
      JSON
    </v-btn>
    <v-btn
      :prepend-icon="mdiFileTree"
      value="yaml"
      size="small"
    >
      YAML
    </v-btn>
  </v-btn-toggle>
  <v-tabs-window
    v-model="tab"
  >
    <v-tabs-window-item value="json">
      <prism
        language="json"
        max-height="800px"
        copy
      >
        {{ JSON.stringify(jsonSchema, null, 2) }}
      </prism>
    </v-tabs-window-item>
    <v-tabs-window-item value="yaml">
      <prism
        language="yaml"
        max-height="800px"
        copy
      >
        {{ YAML.dump(jsonSchema) }}
      </prism>
    </v-tabs-window-item>
  </v-tabs-window>
</template>

<script setup lang="ts">
import * as YAML from 'js-yaml'

const { jsonSchema } = defineProps<{ jsonSchema: any }>()
const tab = ref('json')
</script>

<style scoped>
</style>
