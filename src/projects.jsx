import React from 'react'

function projects() {
    const projects =[
        {titre :"Projet1", description :"..."},
        {titre :"Projet2", description :"..."},
        {titre :"Projet3", description :"..."},
    ]
  return (
    <div>
        <h2>Mes Projets</h2>
        <ul>
            {projects.map((p, i) => (
                <li key={i}>
                    <h3>{p.titre}</h3>
                    <p>{p.description}</p>
                </li>
            ))}
        </ul>
    </div>
  )
}

export default projects