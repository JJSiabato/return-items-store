import * as React from "react"
import { useQuery, useMutation } from "react-apollo"
import GetCategories from "./graphql/getCategories.graphql"
import CreateDocument from "./graphql/createDocument.graphql"


const ItemsReturn = () => {
  const { data } = useQuery(GetCategories, {
    variables: { term: "", page: 1, pageSize: 10 }
  })

  const [createDocument] = useMutation(CreateDocument)

  const handleCreateDocument = async () => {
    const response = await createDocument({
      variables: {
        acronym: "BS",
        document: {
          fields: [
            { key: "cupo", value: "15" },
            { key: "email", value: "test2@test.com" }
          ]
        }
      }
    })
    console.log(response)
  }

  return (
    <div> 
      <p>{data && JSON.stringify(data)}</p>    
      <button onClick={handleCreateDocument}>Create Document</button>
    </div>

  )
}

export default ItemsReturn