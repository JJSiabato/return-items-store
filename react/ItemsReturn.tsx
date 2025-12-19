import * as React from "react"
import GetCategories from './graphql/getCategories.graphql'
import { useQuery, useMutation } from 'react-apollo'
import createDocument from './graphql/createDocument.graphql'


const ItemsReturn = () => {
  const [sendDocument, setSendDocument] = React.useState<string>("")
  const [createDocumentMutation] = useMutation(createDocument)
  const { data, loading, error } = useQuery(GetCategories,
    {
      variables: { term: "", page: 1, pageSize: 100, active: true },
    }
  )

  const handleCreateDocument = () => {
    createDocumentMutation({
      variables: {
        acronym: "BS",
        document: {
          fields: [
            { key: "cupo", value: "123" },
            { key: "email", value: "black.sip2@gmail.com" }
          ]
        }
      }
    }).then(() => {
      setSendDocument("Document sent")
    }).catch((error) => {
      setSendDocument("Error: " + error.message)
    })
  }

  if (loading) return <p>Loading...</p>
  if (error) return <p>Error: {error.message}</p>

  return (
    <div>
      <h1>{data.categories.items[0].name}</h1>
      <h2>{data.categories.items[0].id}</h2>
      <button onClick={handleCreateDocument}>Create Document</button>
      {sendDocument && <p>{sendDocument}</p>}
    </div>
  )
}

export default ItemsReturn