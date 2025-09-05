import React, {useState, useEffect} from 'react'
import axios from 'axios'

export default function ListaCategorias() {
const [brands , setBrands] = useState([])


useEffect(() => {

//definir funcion para traer marcas desde del backend
        async function traerMarcas(){
            //traer response desde backend
            const response = await axios.get("http://localhost:3010/marcas") 

            //almacenar los datos en el estado 
            setBrands(response.data)
            console.log(brands)
        }
        traerMarcas()
      
},[])
//llamar a la funcion 


  return (
    <>
      <h1>ListaCategorias</h1>
      <table>
<thead>
   <tr>
       <th>id</th>
       <th>nombre</th>
   </tr>
</thead>
        <tbody>
            { brands.map((b) => (
                <tr>
                    <td>{b.id}</td>
                    <td>{b.nombre}</td>
                </tr>
            )) }
        </tbody> 
      </table>
    </>
  )
}
