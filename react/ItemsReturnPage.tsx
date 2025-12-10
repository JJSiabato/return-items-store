import * as React from 'react'
import { Route } from 'vtex.my-account-commons/Router'
import ItemsReturn from './ItemsReturn'



const ItemsReturnPage = () => (
  <>
    <Route
      path="/return-items"
      key={'return-items'}
      exact
      component={ItemsReturn}
    />
  </>
)

export default ItemsReturnPage
