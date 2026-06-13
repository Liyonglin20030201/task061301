<script setup lang="ts">
import styles from './conflict-resolver.module.css'

export interface ConflictResolverProps {
  localLabel?: string
  remoteLabel?: string
  title?: string
}

withDefaults(defineProps<ConflictResolverProps>(), {
  localLabel: '保留我的',
  remoteLabel: '保留对方的',
  title: '内容冲突',
})

const emit = defineEmits<{
  resolve: [choice: 'local' | 'remote']
}>()
</script>

<template>
  <div :class="styles.overlay">
    <div :class="styles.panel">
      <h3 :class="styles.title">{{ title }}</h3>
      <div :class="styles.columns">
        <div :class="styles.column">
          <div :class="styles.columnLabel">我的版本</div>
          <slot name="local" />
        </div>
        <div :class="styles.column">
          <div :class="styles.columnLabel">对方的版本</div>
          <slot name="remote" />
        </div>
      </div>
      <div :class="styles.actions">
        <button :class="[styles.btn, styles.btnMine]" @click="emit('resolve', 'local')">
          {{ localLabel }}
        </button>
        <button :class="[styles.btn, styles.btnTheirs]" @click="emit('resolve', 'remote')">
          {{ remoteLabel }}
        </button>
      </div>
    </div>
  </div>
</template>
