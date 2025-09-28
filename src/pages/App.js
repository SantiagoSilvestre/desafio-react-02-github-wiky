import { useState } from 'react';
import gitLogo from '../assets/github.png';
import Input from '../components/Input'
import ItemRepo from '../components/ItemRepo';
import Button from '../components/Button';
import {api} from '../services/api';

import { Container } from './styles';
function App() {

  const [currentRepo, setCurrentRepo] = useState('');
  const [repos, setRepos] = useState([]);

  const handleSearchRepo = async () => {
    const repoTrim = currentRepo.trim();
    if (!repoTrim) {
      alert('Digite o repositório no formato owner/repo');
      return;
    }

    if (!repoTrim.includes('/')) {
      alert('Formato inválido. Use owner/repo (ex: facebook/react)');
      return;
    }

    // evita adicionar duplicatas
    if (repos.some(r => `${r.owner?.login}/${r.name}` === repoTrim)) {
      alert('Repositório já adicionado.');
      setCurrentRepo('');
      return;
    }

    try {
      const { data } = await api.get(`repos/${repoTrim}`);
      if (data?.id) {
        setRepos(prev => [...prev, data]);
        setCurrentRepo('');
        return;
      }
      alert('Repositório não encontrado!');
    } catch (error) {
      if (error.response?.status === 404) {
        alert('Repositório não encontrado (404). Verifique owner/repo.');
      } else {
        alert('Erro ao buscar repositório.');
        console.error(error);
      }
    }
  }

  const handleRemoveRepo = (id) => {
    console.log('Remover o repo de id:', id);
    setRepos(prev => prev.filter(r => r.id !== id));
  }

  return (
    <Container>
      <img src={gitLogo} alt='github logo' width={72} height={72} />
      <Input value={currentRepo} onChange={(e) => setCurrentRepo(e.target.value)} />
      <Button onClick={handleSearchRepo} />
      {repos.map(repo => (<ItemRepo key={repo.id} repo={repo} onRemove={handleRemoveRepo} />))}
      
    </Container>
  );
}

export default App;
