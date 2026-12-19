import { onMounted, ref } from 'vue';
import { fetchAllIllustrators, fetchAllRarities, fetchAllSetsInfo } from "../utilities/aplFetch";

export function useCardMeta() {
    const allSets = ref<String[]>([]);
    const allRarities = ref<String[]>([]);
    const allIllustrators = ref<String[]>([]);

    onMounted(async() => {
        allSets.value = await fetchAllSetsInfo()
        allRarities.value = await fetchAllRarities()
        allIllustrators.value = await fetchAllIllustrators()
    });
    return {allSets, allRarities, allIllustrators}
}