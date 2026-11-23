<template>
  <section ref="root" class="game-panel stat-test">
    <header class="gp-head">
      <q-icon :name="STAT_ICONS[stat]" size="22px" />
      <h3>{{ t('test.title', { stat: t(`stats.${stat}`) }) }}</h3>
    </header>
    <p v-if="label" class="gp-question">{{ tr(label) }}</p>

    <div class="st-row">
      <div class="st-target">
        <span class="st-num">{{ shownTarget }}</span>
        <span class="st-cap">{{ t(`stats.${stat}`) }}<template v-if="shownBonus"> ({{ shownTarget - shownBonus }} + {{ shownBonus }})</template></span>
      </div>
      <DicePair :values="result ? result.dice : [3, 4]" :rolling="rolling" />
    </div>
    <p class="gp-rule">{{ t('test.rule', { target: shownTarget }) }}</p>

    <transition name="pop">
      <div v-if="result && !rolling" class="st-result" :class="result.success ? 'ok' : 'ko'" role="status">
        <q-icon :name="result.success ? 'check_circle' : 'cancel'" size="28px" />
        <div>
          <strong>{{ result.success ? t('test.success') : t('test.fail') }}</strong>
          <span class="st-sum">{{ result.dice[0] }} + {{ result.dice[1] }} = {{ result.sum }}</span>
          <small v-if="stat === 'luck'">{{ t('test.luckSpent') }}</small>
        </div>
      </div>
    </transition>

    <div class="gp-actions">
      <q-btn v-if="!result" unelevated rounded no-caps color="accent" text-color="dark" size="lg" class="full-width btn-strong"
        icon="casino" :label="t('test.roll')" :loading="rolling" @click="doRoll" />
      <q-btn v-else-if="!rolling" unelevated rounded no-caps color="white" text-color="dark" size="lg" class="full-width btn-strong"
        icon-right="arrow_forward" :label="t('play.continue')" @click="emit('done', result)" />
    </div>
  </section>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useGameStore } from '@/stores/game'
import { useTr } from '@/composables/useTr'
import DicePair from './DicePair.vue'
import { sound } from '@/composables/useSound'

const props = defineProps({
  stat: { type: String, required: true },
  label: { type: Object, default: null },
  mod: { type: Number, default: 0 }
})
const emit = defineEmits(['done'])
const game = useGameStore()
const { tr, t } = useTr()

const STAT_ICONS = { skill: 'pan_tool', patience: 'hourglass_bottom', luck: 'star', energy: 'bolt' }
const bonus = computed(() => game.testBonus(props.stat) + props.mod)
const target = computed(() => game.state.stats[props.stat] + bonus.value)
const rolling = ref(false)
const result = ref(null)
// freeze the numbers at roll time (a Luck test lowers Luck immediately)
const shownTarget = computed(() => result.value ? result.value.target : target.value)
const shownBonus = computed(() => result.value ? result.value.bonus : bonus.value)
const root = ref(null)

function doRoll () {
  rolling.value = true
  sound('dice')
  const r = game.rollTest(props.stat, props.mod)
  setTimeout(() => {
    result.value = r
    rolling.value = false
    sound(r.success ? 'success' : 'fail')
    setTimeout(() => root.value?.querySelector('.gp-actions')?.scrollIntoView({ behavior: 'smooth', block: 'end' }), 60)
  }, 900)
}
</script>

<style lang="scss" scoped>
.st-row { display: flex; align-items: center; justify-content: space-between; gap: 16px; margin: 8px 0 4px; }
.st-target { display: flex; flex-direction: column; }
.st-num { font: 800 40px/1 var(--font-ui); color: var(--gold); }
.st-cap { font: 700 12px var(--font-ui); opacity: .8; }
.st-result {
  display: flex; gap: 12px; align-items: center;
  border-radius: 14px; padding: 12px 14px; margin-top: 12px;
  strong { display: block; font: 800 18px var(--font-ui); }
  .st-sum { font: 600 13px var(--font-ui); opacity: .85; margin-right: 8px; }
  small { display: block; opacity: .8; }
  &.ok { background: rgba(46, 139, 87, .25); color: #b9f5cf; }
  &.ko { background: rgba(209, 73, 91, .25); color: #ffd0d6; }
}
</style>
