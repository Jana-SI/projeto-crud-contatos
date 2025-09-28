import { v4 as uuid} from 'uuid';

export default() => {
    const contatoLista = () => useState('contato_lista', () => [])

    const criarContato = ({ nome, email, phone}) => {
        const id = uuid()

        contatoLista().value.push({ nome, email, phone})
    }

    const atualizarContato = (id, { nome, email, phone}) => {
        contatoLista().value = contatoLista().value.map(contato => {
            if(contato.id === id){
                return{ ...contato, name, email, phone}
            }
        })
    }

    const deletarContato = (id) => {
        contatoLista().value = contatoLista().value.filter(contato => contato.id === id)
    }

    const buscarContato = () => {
        return contatoLista().value.find(contato => contato.id === id)
    }

    return{
        contatoLista,
        criarContato,
        atualizarContato,
        deletarContato,
        buscarContato
    }
}