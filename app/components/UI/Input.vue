<template>
    <fieldset class="w-full p-1 flex flex-col gap-2 my-2">
        <label for="Nome" class="text-lg">{{props.label}}</label>
        <input class="w-full py-2 px-4 border b-gary-100 rounded" 
            :type = "props.type"
            :id = "props.label"
            :value = "props.modelValvue">
    </fieldset>
</template>

<script setup>
const props = defineProps({
    label: {
    type: String,
    required: true},
    type: {
        type: String,
        default: 'text'
    },
    modelValvue: {
        type: String,
        required: true
    }
});
</script>