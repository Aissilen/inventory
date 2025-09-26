<template>
  <div class="ui-card">
    <slot />
  </div>
</template>

<style scoped>
  .ui-card {
    background: var(--color-surface-alt);
    border: 1px solid var(--color-border);
    border-radius: var(--radius-md);
    padding: var(--spacing-sm);
    display: flex;
    flex-direction: column;
    gap: var(--spacing-xs);
    box-shadow: var(--shadow-sm);
  }
</style>
