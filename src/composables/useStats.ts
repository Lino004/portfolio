import { inject } from 'vue'
import { STATS_KEY, type Stats } from '@/types/stats'

const NO_STATS: Stats = { page: () => {}, event: () => {} }

const useStats = () => inject(STATS_KEY, NO_STATS)

export default useStats
