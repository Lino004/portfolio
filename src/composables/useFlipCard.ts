import { computed, ref, watch, type Ref } from 'vue'

/** Rotation, en degrés, quand le glissement traverse toute la largeur de la carte. */
const FULL_DRAG = 220
/** Au-delà de cet angle, la carte se retourne au lâcher. */
const FLIP_ANGLE = 60
/** En dessous de cette distance, le geste est un clic : il retourne la carte. */
const CLICK_DISTANCE = 6

/** Retourne la carte au clic ou au glissement, et l'incline sous la souris. */
const useFlipCard = (flipped: Ref<boolean>) => {
  /** Demi-tours cumulés : la carte continue dans le sens du geste. */
  const halfTurns = ref(0)
  const drag = ref<{ pointer: number; startX: number; distance: number; angle: number }>()
  const tilt = ref({ x: 0, y: 0 })
  /** Reflet, en pour cent de la carte. */
  const light = ref<{ x: number; y: number }>()
  /** Suit le pointeur : transition courte. */
  const following = ref(false)

  const style = computed(() => ({
    transform: `rotateX(${tilt.value.x.toFixed(2)}deg) rotateY(${(halfTurns.value * 180 + (drag.value?.angle ?? 0) + tilt.value.y).toFixed(2)}deg)`,
    '--gx': light.value && `${light.value.x.toFixed(1)}%`,
    '--gbx': light.value && `${(100 - light.value.x).toFixed(1)}%`,
    '--gy': light.value && `${light.value.y.toFixed(1)}%`,
  }))

  const settle = () => {
    drag.value = undefined
    tilt.value = { x: 0, y: 0 }
    following.value = false
  }

  const turn = (direction: number) => {
    halfTurns.value += direction
    flipped.value = halfTurns.value % 2 !== 0
  }

  // Retournée de l'extérieur, par le bouton de la page.
  watch(flipped, (value) => {
    if (value === (halfTurns.value % 2 !== 0)) return
    settle()
    turn(1)
  })

  const onPointerdown = (event: PointerEvent) => {
    if (event.button !== 0 || drag.value) return
    if (event.target instanceof Element && event.target.closest('a')) return
    drag.value = { pointer: event.pointerId, startX: event.clientX, distance: 0, angle: 0 }
    ;(event.currentTarget as HTMLElement).setPointerCapture(event.pointerId)
  }

  const onPointermove = (event: PointerEvent) => {
    const { left, top, width, height } = (
      event.currentTarget as HTMLElement
    ).getBoundingClientRect()
    const x = (event.clientX - left) / width
    const y = (event.clientY - top) / height

    if (drag.value) {
      if (event.pointerId !== drag.value.pointer) return
      const offset = event.clientX - drag.value.startX
      drag.value.distance = Math.max(drag.value.distance, Math.abs(offset))
      drag.value.angle = (offset / width) * FULL_DRAG
      tilt.value = { x: (0.5 - y) * 6, y: 0 }
    } else {
      if (event.pointerType !== 'mouse') return
      if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
      tilt.value = { x: (0.5 - y) * 14, y: (x - 0.5) * 20 }
    }
    light.value = { x: x * 100, y: y * 100 }
    following.value = true
  }

  const onPointerup = (event: PointerEvent) => {
    if (event.pointerId !== drag.value?.pointer) return
    const { angle, distance } = drag.value
    settle()
    if (Math.abs(angle) > FLIP_ANGLE) turn(Math.sign(angle))
    else if (distance < CLICK_DISTANCE) turn(1)
  }

  // Le navigateur a repris le geste, pour faire défiler la page : la carte revient en place.
  const onPointercancel = settle

  const onPointerleave = () => {
    if (!drag.value) settle()
  }

  return {
    style,
    dragging: computed(() => drag.value !== undefined),
    following,
    listeners: {
      pointerdown: onPointerdown,
      pointermove: onPointermove,
      pointerup: onPointerup,
      pointercancel: onPointercancel,
      pointerleave: onPointerleave,
    },
  }
}

export default useFlipCard
