<template>
    <!-- Lista dos contatos -->
    <div class="w-full px-2">

        <!-- Item contato -->
        <ListaItens v-for="contato in contatos" :key="contato.id">
            {{ contato.name }}
            <template #action>
                <button @click="editContato(contato.id)">Editar</button>
                <button @click="removerContato(contato.id)">Excluir</button>
            </template>
        </ListaItens>
    </div>

    <UIButton @click="addContato">Adicionar Contato</UIButton>
</template>

<script setup>

import useContatos from '~/composables/useContatos';

const router = useRouter();

const { contatoLista, deletarContato } = useContatos()
const contatos = contatoLista()

useHead({
    title: 'CRUD Contatos',
    meta:[
        {nome: "description", content: "Aplicativo de lista de contatos"},
        {name: 'twitter:title', content: 'CRUD Contatos'},
        {property: 'og:title', content: 'CRUD Contatos'},
    ]
})

const addContato = () => {
    router.push('/form');
}

const editContato = (id) => {
    router.push({ path: '/form', query: { id }})
}

const removerContato = (id) => {
    deletarContato(id)
}
</script>