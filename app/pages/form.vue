<template>
    <div>
        <Title>Editar dados do contato{{ contato.name }}</Title>
        <Meta name="description" :content="`Editar dados do contato{{ contato.name }}`" />
        <Meta property="description" :content="`Editar dados do contato{{ contato.name }}`" />
        <form action="">
            <UIInput label="Nome" type="text" v-model="contato.name" />
            <UIInput label="E-mail" type="email" v-model="contato.email" />
            <UIInput label="Telefone" type="text" v-model="contato.phone" />

            <UIButton type="submit" @click="savarContato">Salvar Contato</UIButton>
        </form>
    </div>
</template>

<script setup>
import useContatos from '~/composables/useContatos';

const { criarContato, buscarContato, atualizarContato } = useContatos()
const router = useRouter()
const route = useRoute()
const contato = reactive({
    id: '',
    name: '',
    email: '',
    phone: ''
})

onMounted(() => {
    const id = route.query.id

    if(id){
        const { name, email, phone} = buscarContato(id)

        contato.name = name
        contato.email = email
        contato.phone = phone
    }
})

const savarContato = () => {
    if(contato.id){
        atualizarContato(contato.id, contato)
    }else{
        criarContato(contato)
    }

    router.push("/")
}
</script>