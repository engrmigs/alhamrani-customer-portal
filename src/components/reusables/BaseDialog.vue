<template>
  <BaseModal
    v-model="modal.show"
    max-width="600"
    :is-actions="true"
    :title="modal.title">
    <template #content>
      <div class="px-2">
        <div
          v-html="modal.content"
          class="content" />
      </div>
    </template>
    <template #actions>
      <div class="spacer text-right mt-1">
        <template v-if="modal.loading">
          <v-skeleton-loader
            width="200px"
            class="float-right"
            type="list-item-two-line" />
        </template>
        <template
          v-else
          v-for="(item, index) in modal.actions"
          :key="index">
          <BaseButton
            :variant="item.variant"
            :class="item.class"
            :color="item.type"
            @click="setActions(item)">
            <div class="btn-label">{{ item.label }}</div>
          </BaseButton>
        </template>
      </div>
    </template>
  </BaseModal>
</template>
<script setup>
import BaseModal from '@/components/reusables/BaseModal.vue'
import BaseButton from '@/components/reusables/BaseButton.vue'
import { DialogStore } from '@/stores/dialog.js'
const { modal, setActions } = DialogStore()
</script>

<style scoped>
.container {
  overflow: auto !important;
  max-height: 80vh;
  padding: 5px 30px;
}
.spacer {
  width: 100% !important;
}
</style>
