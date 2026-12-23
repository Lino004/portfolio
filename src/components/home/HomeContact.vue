<script setup lang="ts">
import BaseIcon from '@/components/base/BaseIcon.vue'
import SectionHeading from '@/components/base/SectionHeading.vue'
import ContactForm from '@/components/contact/ContactForm.vue'
import CardTeaser from '@/components/home/CardTeaser.vue'
import useCopy from '@/composables/useCopy'
import useMessages from '@/composables/useMessages'
import type { Identity } from '@/types/content'

interface IProps {
  index: number
  identity: Identity
}

const { index, identity } = defineProps<IProps>()

const t = useMessages()
const copy = useCopy()

const copyEmail = () =>
  copy(
    identity.email,
    `${t.value.contact.copied} ${identity.email}`,
    `${t.value.contact.address} ${identity.email}`,
  )
</script>

<template>
  <section class="pf-section ln-container pf-split pf-split--380" aria-labelledby="contact-title">
    <div class="pf-col pf-col--18">
      <SectionHeading
        inline
        :index="index"
        :label="t.nav.contact"
        :title="t.home.sections.contact"
        title-id="contact-title"
        >{{ t.contact.intro }}</SectionHeading
      >
      <ul class="ln-links" :aria-label="t.contact.links" style="margin-top: 8px">
        <li class="ln-needs-js">
          <button
            type="button"
            class="ln-contact-link"
            :aria-label="`${t.contact.copyEmail} ${identity.email}`"
            @click="copyEmail"
          >
            <BaseIcon name="mail" />
            <span class="ln-contact-link__label">{{ t.contact.copyEmail }}</span>
          </button>
        </li>
        <li v-for="{ id, label, handle, url } in identity.links" :key="id">
          <a
            class="ln-contact-link"
            :href="url"
            target="_blank"
            rel="noopener"
            :aria-label="`${label} - ${handle}`"
          >
            <BaseIcon :name="id" />
            <span class="ln-contact-link__label">{{ label }}</span>
          </a>
        </li>
      </ul>
      <CardTeaser :email="identity.email" style="margin-top: 8px" />
    </div>
    <ContactForm class="ln-needs-js" :email="identity.email" />
    <p class="ln-notice ln-notice--info ln-no-js">
      {{ t.contact.writeTo }} <a :href="`mailto:${identity.email}`">{{ identity.email }}</a>
    </p>
  </section>
</template>
