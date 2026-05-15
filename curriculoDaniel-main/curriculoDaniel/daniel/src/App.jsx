
import './App.css'

function App() {
  const experiencias = [
    {
      cargo: 'Auxiliar de Estoque',
      empresa: 'Bradispel',
      periodo: 'Jan/2025 – Fev/2025',
      descricao:
        'Descarregamento, etiquetagem, armazenamento e conferência de produtos.',
    },
    {
      cargo: 'Atendente de Caixa',
      empresa: 'Festvall',
      periodo: '2023 – 2025',
      descricao:
        'Atendimento ao cliente, organização de documentos fiscais e reposição de produtos.',
    },
    {
      cargo: 'Garçom/Barman',
      empresa: 'Festvall',
      periodo: '2022 – 2025',
      descricao:
        'Atendimento ao público, organização de pedidos e suporte em eventos.',
    },
  ]

  const habilidades = [
    'React',
    'JavaScript',
    'Vite',
    'Java',
    'Excel',
    'Canva',
    'Atendimento ao Cliente',
    'Controle de Estoque',
  ]

  return (
    <div className="container">
      <div className="curriculo">
        <header className="header">
          <h1>Daniel Sacchetti Claret</h1>

          <div className="info">
            <p><strong>Telefone:</strong> (11) 97658-9149</p>
            <p><strong>Email:</strong> dsacchettic@gmail.com</p>
            <p><strong>Nascimento:</strong> 07/02/2007</p>
            <p><strong>Cidade:</strong> São Paulo/SP</p>
          </div>
        </header>

        <section>
          <h2>Resumo Profissional</h2>

          <p>
            Profissional proativo, cursando Análise e Desenvolvimento de Sistemas
            no IFSP, com experiência em atendimento ao público, controle de
            estoque e organização administrativa.
          </p>
        </section>

        <section>
          <h2>Formação Acadêmica</h2>

          <div className="card">
            <h3>IFSP – Instituto Federal de São Paulo</h3>
            <p>Análise e Desenvolvimento de Sistemas – 1º semestre</p>
          </div>

          <div className="card">
            <h3>Ensino Médio Completo</h3>
            <p>Escola Estadual Professora Maria José Moraes Salles – 2024</p>
          </div>
        </section>

        <section>
          <h2>Experiência Profissional</h2>

          {experiencias.map((item, index) => (
            <div className="card" key={index}>
              <div className="top-card">
                <div>
                  <h3>{item.cargo}</h3>
                  <span>{item.empresa}</span>
                </div>

                <small>{item.periodo}</small>
              </div>

              <p>{item.descricao}</p>
            </div>
          ))}
        </section>

        <section>
          <h2>Habilidades</h2>

          <div className="skills">
            {habilidades.map((skill, index) => (
              <span key={index}>{skill}</span>
            ))}
          </div>
        </section>

        <section>
          <h2>Objetivo</h2>

          <p>
            Atuar na área administrativa ou tecnologia, buscando crescimento
            profissional e desenvolvimento contínuo.
          </p>
        </section>
      </div>
    </div>
  )
}

export default App
