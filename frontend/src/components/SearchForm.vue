<script setup lang='ts'>

import LimitSelect from './LimitSelect.vue';

import { useCardSearch } from '../composables/useCardSearch.ts';
import { useCardMeta } from '../composables/useCardMeta.ts';
import { usePayloadStore } from '../stores/payloadStore.ts';
import type { Card } from '../utilities/interfaces.ts';
import { loading } from '../utilities/constants.ts';


const {fetchQuery} = useCardSearch()
const {allRarities, allSets, allIllustrators} = useCardMeta()

const emits = defineEmits(['submit'])

const store = usePayloadStore()

//------------------------------
// Functions to handle submits
//------------------------------

const changeLimit = async(limit: number) => {
    store.payload.limit = limit
    loading.value = true
    emits('submit', await fetchQuery() as [Card[], number])
    loading.value = false
}

const handleSubmit = async() => {
    loading.value = true
    emits('submit', await fetchQuery() as [Card[], number])
    loading.value = false

}

</script>

<style lang="css" scoped src="../styles/SearchForm.css"/>

<template>
    <form class="submit-form" @submit.prevent="handleSubmit">

        <label for="card_name">Name: </label>
        <input placeholder = "Name..." id="card_name" v-model="store.payload.name">

        <div class="illustrator-rarity-set">
            <div class="labeled-input">
                <label for="illustrator">Illustrator: </label>
                <select id="illustrator" v-model="store.payload.illustrator">
                    <option @select="store.payload.illustrator = ''"> </option>
                    <option v-for="illustrator in allIllustrators" :value=illustrator>{{illustrator}}</option>
                </select>
            </div>

            <div class="labeled-input">
                <label for="rarity">Rarity: </label>
                <select id="rarity" v-model="store.payload.rarity">
                    <option @select="store.payload.rarity = ''"> </option>
                    <option v-for="rarity in allRarities" :value=rarity>{{rarity}}</option>
                </select>
            </div>

            <div class="labeled-input">
                <label for="set">Set: </label>
                <select id="set" v-model="store.payload.card_set">
                    <option @select="store.payload.card_set = ''"> </option>
                    <option v-for="set in allSets" :value=set>{{set}}</option>
                </select>
            </div>
        </div>


        <label for="card_id">Card id: </label>
        <input placeholder = "Card id..." id="card_id" type="text" v-model="store.payload.card_id">


        <label id="release_date">Release date: </label>

        <div class="release-date">
            <input placeholder = "Release date..." aria-labelledby="release_date" id="release_date_from" type="date" v-model="store.payload.release_date_from" :max="(store.payload.release_date_to as string)">
            <span> - </span>
            <input placeholder = "Release date..." aria-labelledby="release_date" id="release_date_to" type="date" v-model="store.payload.release_date_to" :min="(store.payload.release_date_from as string)">
        </div>

        <label for="sort">Sort:</label>
        <select id="sort" v-model="store.payload.sort_order">
            <option value="DESC">Date DESC</option>
            <option value="ASC">Date ASC</option>
        </select>


        <LimitSelect @change="changeLimit"/>
        <button type="submit">Submit</button>
    </form>
</template>