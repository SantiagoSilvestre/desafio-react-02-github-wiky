import React from 'react'
import { IntemContainer } from './styles';

function ItemRepo({repo, onRemove}) {
  return (
    <IntemContainer>
        <h3>{repo.name}</h3>
        <p>{repo.full_name}</p>
        <a href={repo.html_url} target='_blank' rel="noreferrer" >Ver Repositório</a><br/>
        <button type="button" onClick={() => onRemove(repo.id)} 
        className='remove' >Remover</button>
        <hr/>
    </IntemContainer>
  )
}

export default ItemRepo;
