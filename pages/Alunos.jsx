import './Alunos.css'
import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { supabase } from '../supabase'
import reactLogo from '../assets/react.svg'
import Botao from '../components/Botao'
import CampoTexto from '../components/CampoTexto'
import CartaoIndicador from '../components/CartaoIndicador'
import PaginaLayout from '../components/PaginaLayout'
import NovoAluno from './NovoAluno'
import EditarAluno from './EditarAluno'


function Alunos() {

    const navegar = useNavigate()
      async function NovoAlunoPage() {         
         navegar('/NovoAluno')    
      }

      async function ExcluirAluno(id) {    
        const confirmar = window.confirm('Deseja mesmo excluir o aluno?')
        const { error } = await supabase            
                    .from('alunos')            
                    .delete()            
                    .eq('id', id)

                if (!confirmar) {        
               // Selecionou não            
               alert(confirmar)            
               return
        }
      
        if (error) {            
            alert('Erro ao excluir aluno: ' + error.message)        
        } else {            
            alert('Aluno excluído com sucesso!')            
            // Atualiza a lista de alunos            
            setAlunos(alunos.filter(aluno => aluno.id !== id))        
            }
    
    }
    
    const [alunos, setAlunos] = useState([])
    const [carregando, setCarregando] = useState(true)

    useEffect(() => {


        async function buscarAlunos() {
            const { data, error } = await supabase
            .from('alunos')
            .select('*')
            .order('nome')

            if (error) {
                alert('Erro ao consultar alunos: ' + error.message)
            } else {
                setAlunos(data)
            }

            setCarregando(false)
        }
        buscarAlunos()
    }, [])

    function EditarAlunoPage( id) { 
        navegar( `/EditarAluno/ ${id}`)    
    }

    return (
    <>
        <PaginaLayout>


            <div className="pagina-alunos">
                    <div className="cabecalho-alunos">
                            <h1>Alunos cadastrados</h1>

                            <button className="botao-novo-aluno" onClick={NovoAlunoPage}>
                                Novo aluno
                            </button>

                            

                    </div>

                    <table className="tabela-alunos">
                            <thead>
                                <tr>
                                    <th>Nome</th>
                                    <th>E-mail</th>
                                    <th>Ações</th>
                                </tr>
                            </thead>

                                <tbody>

                                    {carregando? (
                                        <tr>
                                            <td colspan="3">
                                                Carregando alunos...
                                            </td>
                                        </tr>
                                    ): alunos.length === 0? (
                                        <tr>
                                            <td colspan="3">
                                                Nenhum aluno cadastrado
                                            </td>
                                        </tr>
                                    ) : (
                                        alunos.map((aluno) => (
                                            <tr key={aluno.id}>
                                                <td>{aluno.nome}</td>
                                                <td>{aluno.email}</td>
                                                <td>
                                                <button className="botao-acao"
                                                onClick={ () => EditarAlunoPage( aluno .id)}>
                                                Editar
                                                </button>
                                                <button className="botao-acao botao-excluir"
                                                onClick={() => ExcluirAluno(aluno.id)}>
                                                Excluir
                                                </button>

                                                </td>
                                            </tr>
                                      ))    
                                    )}
                                </tbody>
                    </table>
            </div>

            
        </PaginaLayout>


    </>
 )
}
export default Alunos

/*
*/